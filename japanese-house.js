// Asset: japanese_house | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Japanese Minka house with sweeping kawara flared roof, shoji lattice, engawa veranda, chochin lantern & garden accents.

export const meta = {
    id: 'japanese_house',
    name: 'Japanese Minka House',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'minka', 'japanese', 'feudal_japan', 'architecture', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hinoki_slate', options: ['hinoki_slate', 'vermilion_shrine', 'matcha_teahouse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        floors: { type: 'number', group: 'structure', default: 1, min: 1, max: 2, step: 1 },
        hasEngawaAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hinoki Slate Minka',
            values: { colorway: 'hinoki_slate', accentColor: '', footprintWidth: 4.6, floors: 1, hasEngawaAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Cozy Village Cottage',
            values: { colorway: 'hinoki_slate', accentColor: '', footprintWidth: 4.0, floors: 1, hasEngawaAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Vermilion Ryokan',
            values: { colorway: 'vermilion_shrine', accentColor: '', footprintWidth: 5.2, floors: 2, hasEngawaAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Teahouse',
            values: { colorway: 'matcha_teahouse', accentColor: '#FF9E2C', footprintWidth: 4.6, floors: 2, hasEngawaAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Two-Story Townhouse',
            values: { colorway: 'vermilion_shrine', accentColor: '#FF9E2C', footprintWidth: 4.9, floors: 2, hasEngawaAndLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['japanese_torii_gate', 'japanese_stone_lantern', 'japanese_tea_pavilion', 'japanese_bamboo_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hinoki_slate', 'vermilion_shrine', 'matcha_teahouse'], 'hinoki_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const floors = clampInt(options.floors, 1, 2, 1);
    const hasEngawaAndLantern = options.hasEngawaAndLantern !== undefined ? Boolean(options.hasEngawaAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, floors, hasEngawaAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hinoki_slate: {
            plaster: '#F2EAD9', timber: '#5B3A22', woodLight: '#A87B4F',
            stone: '#707782', roof: '#384654', cloth: '#2B4C7E',
            lantern: '#D94436', glow: '#FF9E2C'
        },
        vermilion_shrine: {
            plaster: '#F6EFE2', timber: '#4D2B1B', woodLight: '#B48352',
            stone: '#6B707A', roof: '#7D2C32', cloth: '#B8343E',
            lantern: '#E85A3A', glow: '#FFB03B'
        },
        matcha_teahouse: {
            plaster: '#ECE8DA', timber: '#523824', woodLight: '#9C7549',
            stone: '#6B746E', roof: '#2E5647', cloth: '#3B6E52',
            lantern: '#DF6438', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hinoki_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = roleProfile.wallTaper || 0.94;
    const L = strictLayout({
        S,
        floors,
        wallTaper,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.26 * S,
        plinthD: 5.1 * S,
        wallW: footprintWidth * S,
        wallH: 2.32 * S,
        wallD: 3.15 * S,
        upperW: footprintWidth * 0.78 * S,
        upperH: 1.72 * S,
        upperD: 2.42 * S,
        eaveOverhangX: 0.95 * S,
        eaveOverhangZ: 0.92 * S,
        pitchH: 1.62 * S,
        roofThick: 0.16 * S,
        roofSag: Math.max(roleProfile.roofSag || 0.14, 0.14) * S,
        engawaD: 0.86 * S,
        engawaH: 0.28 * S,
        entryX: -0.45 * S
    });

    const matPlaster = makeMat('mat_minka_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.02
    });
    const matTimber = makeMat('mat_minka_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.02
    });
    const matWoodLight = makeMat('mat_minka_wood_light', 'wood_natural', {
        color: pal.woodLight, roughness: 0.70, metalness: 0.02
    });
    const matStone = makeMat('mat_minka_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02
    });
    const matRoof = makeMat('mat_minka_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.42, metalness: 0.08, microKind: 'roof_tiles'
    });
    const matBrass = makeMat('mat_minka_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_minka_iron', 'metal_hardware', {
        color: '#343A42', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCloth = makeMat('mat_minka_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFoliage = makeMat('mat_minka_foliage', 'primary_surface', {
        color: '#4E9844', roughness: 0.82, metalness: 0.02
    });
    const matBamboo = makeMat('mat_minka_bamboo', 'wood_natural', {
        color: '#6CA048', roughness: 0.56, metalness: 0.02
    });
    const matShoji = makeMat('mat_minka_shoji', 'emissive_core', {
        color: '#FFF2D6', roughness: 0.24, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matLantern = makeMat('mat_minka_lantern', 'emissive_core', {
        color: pal.lantern, roughness: 0.26, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hinoki_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_minka_plaster) matByName.mat_minka_plaster.color.set(p.plaster);
        if (matByName.mat_minka_timber) matByName.mat_minka_timber.color.set(p.timber);
        if (matByName.mat_minka_wood_light) matByName.mat_minka_wood_light.color.set(p.woodLight);
        if (matByName.mat_minka_roof) matByName.mat_minka_roof.color.set(p.roof);
        if (matByName.mat_minka_cloth) matByName.mat_minka_cloth.color.set(p.cloth);
        if (matByName.mat_minka_shoji) {
            setDayEmissive(matByName.mat_minka_shoji, g, 0.18);
            setNightEmissive(matByName.mat_minka_shoji, g, 1.35);
        }
        if (matByName.mat_minka_lantern) {
            matByName.mat_minka_lantern.color.set(p.lantern);
            setDayEmissive(matByName.mat_minka_lantern, g, 0.24);
            setNightEmissive(matByName.mat_minka_lantern, g, 1.50);
        }
    });

    // Plinth & raised stone foundation
    const plinth = markNamedPart(makeMesh('minka_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH + 0.14 * S;
    const stoneBase = makeMesh('minka_stone_foundation', makeRoundedBox(L.wallW + 0.18 * S, 0.22 * S, L.wallD + 0.18 * S, 0.05 * S, 2, 2.45), matStone);
    stoneBase.position.set(0, L.plinthH + 0.08 * S, 0);
    animGroup.add(stoneBase);

    // Ground floor tapered shikkui walls + cedar dado
    const mainWall = markNamedPart(makeMesh('minka_ground_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    mainWall.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainWall);

    const dadoH = 0.64 * S;
    const dado = makeMesh('minka_cedar_dado', makeRoundedBox(L.wallW + 0.07 * S, dadoH, L.wallD + 0.07 * S, 0.04 * S, 2, 2.5, 0.98), matTimber);
    dado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(dado);

    // Ground floor corner posts, tie beams & rear/side pilasters
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`minka_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            post.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.16 * S, 0.14 * S, 0.18 * S, 0.025 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const beam = makeMesh(`minka_tie_beam_${sz > 0 ? 'f' : 'b'}`, tieBeamGeo, matTimber);
        beam.position.set(0, wallBaseY + L.wallH - 0.14 * S, sz * (L.wallD * 0.47));
        animGroup.add(beam);
    }
    tieBeamGeo.dispose();

    const pilasterGeo = makeRoundedBox(0.14 * S, L.wallH - 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    for (const px of [-L.wallW * 0.22, L.wallW * 0.22]) {
        const rearPil = makeMesh(`minka_rear_pilaster_${px > 0 ? 'l' : 'r'}`, pilasterGeo, matTimber);
        rearPil.position.set(px, wallBaseY + L.wallH * 0.5, -(L.wallD * 0.47));
        animGroup.add(rearPil);
    }
    pilasterGeo.dispose();

    // Recessed shoji sliding-door entryway + kumiko lattice + split noren curtain
    const doorW = 1.46 * S;
    const doorH = 1.78 * S;
    const doorZ = L.wallD * 0.5 + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('minka_front_entry', makeRecessedPanel(doorW, doorH, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.entryX, wallBaseY + doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const doorShoji = makeMesh('minka_entry_shoji', makeRoundedBox(doorW - 0.24 * S, doorH - 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.6), matShoji, false);
    doorShoji.position.set(L.entryX, wallBaseY + doorH * 0.5, doorZ - 0.015 * S);
    animGroup.add(doorShoji);

    const doorVBar = makeMesh('minka_entry_mullion_v', makeRoundedBox(0.06 * S, doorH - 0.20 * S, 0.04 * S, 0.008 * S, 1, 2.6), matTimber);
    doorVBar.position.set(L.entryX, wallBaseY + doorH * 0.5, doorZ + 0.022 * S);
    const doorHBar = makeMesh('minka_entry_mullion_h', makeRoundedBox(doorW - 0.20 * S, 0.06 * S, 0.04 * S, 0.008 * S, 1, 2.6), matTimber);
    doorHBar.position.set(L.entryX, wallBaseY + doorH * 0.52, doorZ + 0.036 * S);
    animGroup.add(doorVBar, doorHBar);

    const norenY = wallBaseY + doorH - 0.04 * S;
    const norenRod = makeMesh('minka_noren_rod', makeRoundedBox(doorW + 0.16 * S, 0.055 * S, 0.055 * S, 0.02 * S, 1, 2.6), matBamboo);
    norenRod.position.set(L.entryX, norenY, doorZ + 0.16 * S);
    animGroup.add(norenRod);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`noren_bracket_${sgn > 0 ? 'l' : 'r'}`, [L.entryX + sgn * (doorW * 0.48), norenY, doorZ + 0.02 * S], [L.entryX + sgn * (doorW * 0.48), norenY, doorZ + 0.16 * S], 0.02 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        const norenSheet = makeMesh(`minka_noren_${sgn > 0 ? 'l' : 'r'}`, makeSubdividedSheet(0.56 * S, 0.54 * S, 0.022 * S, { segX: 6, segY: 6, curveZ: 0.04 * S, pleatAmp: 0.012 * S, pleatCount: 2, centered: false }), matCloth);
        norenSheet.position.set(L.entryX + sgn * 0.31 * S, norenY - 0.01 * S, doorZ + 0.16 * S);
        animGroup.add(norenSheet);
    }

    // Ground floor shoji windows (front-right, back, left, right) matched to wall taper
    const winFrameGeo = makeRecessedPanel(0.92 * S, 0.90 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.016 * S);
    const winShojiGeo = makeRoundedBox(0.72 * S, 0.70 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winBarGeo = makeRoundedBox(0.045 * S, 0.70 * S, 0.03 * S, 0.006 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(1.04 * S, 0.085 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.26, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, 0, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0, -Math.PI * 0.5, -slopeX]
    ]) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`minka_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const ws = makeMesh(`minka_win_shoji_${wi}`, winShojiGeo, matShoji, false);
        ws.position.set(wx + nx * 0.01 * S, winY, wz + nz * 0.01 * S);
        ws.rotation.set(0, ry, 0);
        ws.rotateX(tilt);
        const wb = makeMesh(`minka_win_bar_${wi}`, winBarGeo, matTimber);
        wb.position.set(wx + nx * 0.042 * S, winY, wz + nz * 0.042 * S);
        wb.rotation.set(0, ry, 0);
        wb.rotateX(tilt);
        const sill = makeMesh(`minka_win_sill_${wi}`, winSillGeo, matTimber);
        sill.position.set(wx + nx * 0.04 * S, winY - 0.44 * S, wz + nz * 0.04 * S);
        sill.rotation.y = ry;
        animGroup.add(wf, ws, wb, sill);
    }
    winFrameGeo.dispose(); winShojiGeo.dispose(); winBarGeo.dispose(); winSillGeo.dispose();

    // Optional 2nd floor + intermediate hisashi eaves + timber balcony rail
    let topWallW = L.wallW;
    let topWallD = L.wallD;
    let topRoofBaseY = wallBaseY + L.wallH - 0.06 * S;

    if (floors === 2) {
        const lowerRoofW = L.wallW + L.eaveOverhangX * 1.15;
        const lowerRoofD = L.wallD + L.eaveOverhangZ * 1.15;
        const lowerRoof = markNamedPart(makeMesh('minka_hisashi_eaves', makeFlaredRoof(lowerRoofW, 0.72 * S, lowerRoofD, 0.14 * S, 0.10 * S, { ridgeAxis: 'x' }), matRoof));
        lowerRoof.position.set(0, wallBaseY + L.wallH - 0.06 * S, 0);
        animGroup.add(lowerRoof);

        const upperBaseY = wallBaseY + L.wallH + 0.34 * S;
        const upperWall = markNamedPart(makeMesh('minka_upper_walls', makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.055 * S, 2, 2.45, 0.93), matPlaster));
        upperWall.position.set(0, upperBaseY + L.upperH * 0.5, 0);
        animGroup.add(upperWall);

        const uPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, L.upperH + 0.04 * S, 0.17 * S, 0.025 * S, 1, 2.55));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const up = makeMesh(`minka_upper_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, uPostGeo, matTimber);
                up.position.set(sx * (L.upperW * 0.48), upperBaseY + L.upperH * 0.5, sz * (L.upperD * 0.48));
                animGroup.add(up);
            }
        }
        uPostGeo.dispose();

        const uWinFGeo = makeRecessedPanel(1.24 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
        const uWinSGeo = makeRoundedBox(1.04 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
        const uWinY = upperBaseY + L.upperH * 0.52;
        for (const [ui, uz, ry] of [[1, L.upperD * 0.48 + 0.02 * S, 0], [2, -(L.upperD * 0.48 + 0.02 * S), Math.PI]]) {
            const uf = makeMesh(`minka_upper_win_f_${ui}`, uWinFGeo, matTimber);
            uf.position.set(0, uWinY, uz);
            uf.rotation.y = ry;
            const us = makeMesh(`minka_upper_win_s_${ui}`, uWinSGeo, matShoji, false);
            us.position.set(0, uWinY, uz + (ry === 0 ? 0.01 * S : -0.01 * S));
            us.rotation.y = ry;
            animGroup.add(uf, us);
        }
        uWinFGeo.dispose(); uWinSGeo.dispose();

        // Upper front balcony rail with vertical balusters anchored to eaves deck
        const balZ = L.upperD * 0.5 + 0.24 * S;
        const balDeckY = upperBaseY + 0.06 * S;
        const balDeck = makeMesh('minka_balcony_deck', makeRoundedBox(L.upperW * 0.86, 0.10 * S, 0.44 * S, 0.02 * S, 1, 2.5), matWoodLight);
        balDeck.position.set(0, balDeckY, L.upperD * 0.5 + 0.12 * S);
        const balRail = makeMesh('minka_balcony_rail', makeRoundedBox(L.upperW * 0.86, 0.07 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
        balRail.position.set(0, balDeckY + 0.44 * S, balZ);
        animGroup.add(balDeck, balRail);
        const balSpan = L.upperW * 0.39;
        for (const bx of [-balSpan, -balSpan * 0.35, balSpan * 0.35, balSpan]) {
            makeStrutBetween(`minka_baluster_${bx.toFixed(2)}`, [bx, balDeckY + 0.04 * S, balZ], [bx, balDeckY + 0.44 * S, balZ], 0.028 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }

        topWallW = L.upperW;
        topWallD = L.upperD;
        topRoofBaseY = upperBaseY + L.upperH - 0.06 * S;
    }

    // Sweeping Japanese Kawara Flared Roof (ridgeAxis: 'x') + Matching Gables + Ridge Ornaments
    const topRoofW = topWallW + L.eaveOverhangX * 1.4;
    const topRoofD = topWallD + L.eaveOverhangZ * 1.45;
    const mainRoof = markNamedPart(makeMesh('minka_kawara_roof', makeFlaredRoof(topRoofW, L.pitchH, topRoofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    mainRoof.position.set(0, topRoofBaseY, 0);
    animGroup.add(mainRoof);

    const ridgeY = topRoofBaseY + L.pitchH + 0.06 * S;
    const ridgeBeam = markNamedPart(makeMesh('minka_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(topRoofW + 0.24 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matRoof));
    ridgeBeam.position.set(0, ridgeY, 0);
    animGroup.add(ridgeBeam);

    const ridgeCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.14 * S, -0.10 * S], [0.14 * S, -0.10 * S], [0.18 * S, 0.22 * S], [0, 0.36 * S], [-0.18 * S, 0.22 * S]], 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`minka_onigawara_${sgn > 0 ? 'l' : 'r'}`, ridgeCapGeo, matBrass);
        cap.position.set(sgn * (topRoofW * 0.5 + 0.08 * S), ridgeY + 0.08 * S, 0);
        animGroup.add(cap);
    }
    ridgeCapGeo.dispose();

    // Left & right gable walls conforming exactly to evalFlaredRoofY(..., 'x')
    const gHalfD = topWallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(topWallW * 0.47, gz, topRoofW, L.pitchH, topRoofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });

    // 512px East Asian Wadang circular eaves medallion decal
    const wadangMat = makeCanvasDecal('mat_minka_wadang', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.timber, primaryColor: '#E8B84E', accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });

    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`minka_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        gable.position.set(sgn * (topWallW * 0.45), topRoofBaseY, 0);
        animGroup.add(gable);
        mountSurfaceDecal(`minka_wadang_${sgn > 0 ? 'l' : 'r'}`, gable, wadangMat, [0.44 * S, 0.44 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle',
            offsetUV: [0, 0.18 * S], surfaceOffset: 0.008 * S, parent: animGroup
        });
    }
    gableGeo.dispose();

    // Decorative front & rear eaves rafters (taruki) for 4-view detail
    const rafterGeo = makeRoundedBox(0.10 * S, 0.10 * S, 0.56 * S, 0.02 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        for (const rx of [-topWallW * 0.36, 0, topWallW * 0.36]) {
            const rafter = makeMesh(`minka_rafter_${sz > 0 ? 'f' : 'b'}_${rx.toFixed(1)}`, rafterGeo, matBrass);
            rafter.position.set(rx, topRoofBaseY - 0.04 * S, sz * (topWallD * 0.5 + 0.18 * S));
            rafter.rotation.x = sz * 0.28;
            animGroup.add(rafter);
        }
    }
    rafterGeo.dispose();

    // Grounded garden stepping stone & moss bushes (always present, strictly clamped inside plinth)
    const maxPropX = L.plinthW * 0.5 - 0.45 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.45 * S;

    const entryStep = makeMesh('minka_entry_step', makeRoundedBox(1.18 * S, 0.14 * S, 0.54 * S, 0.05 * S, 2, 2.5), matStone);
    const stepZ = Math.min(L.wallD * 0.5 + (hasEngawaAndLantern ? L.engawaD + 0.34 * S : 0.44 * S), maxPropZ);
    entryStep.position.set(L.entryX, L.plinthH + 0.05 * S, stepZ);
    animGroup.add(entryStep);

    const bushGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.1 });
    for (const [bi, bx, bz, sc] of [
        [1, Math.min(L.wallW * 0.44, maxPropX), Math.min(L.wallD * 0.5 + 0.42 * S, maxPropZ), 1.0],
        [2, -Math.min(L.wallW * 0.46, maxPropX), -Math.min(L.wallD * 0.44, maxPropZ), 1.15]
    ]) {
        const bush = makeMesh(`minka_moss_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthH + 0.16 * S * sc, bz);
        bush.scale.setScalar(sc);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // Hero Asymmetric Engawa Veranda, Chochin Hanging Lantern, Stone Garden Lantern & Bamboo Cluster
    if (hasEngawaAndLantern) {
        const engawaZ = L.wallD * 0.5 + L.engawaD * 0.5 - 0.04 * S;
        const engawa = markNamedPart(makeMesh('minka_engawa_veranda', makeRoundedBox(L.wallW + 0.20 * S, 0.12 * S, L.engawaD, 0.03 * S, 2, 2.5), matWoodLight));
        engawa.position.set(0, L.plinthH + L.engawaH, engawaZ);
        animGroup.add(engawa);

        const padGeo = makeRoundedBox(0.20 * S, L.engawaH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.5);
        for (const px of [-L.wallW * 0.44, -L.wallW * 0.14, L.wallW * 0.16, L.wallW * 0.44]) {
            const pad = makeMesh(`minka_engawa_pad_${px.toFixed(1)}`, padGeo, matStone);
            pad.position.set(px, L.plinthH + L.engawaH * 0.5, engawaZ + L.engawaD * 0.28);
            animGroup.add(pad);
        }
        padGeo.dispose();

        // Right-side cantilevered iron arm + chain + glowing ribbed chochin paper lantern
        const lanX = L.wallW * 0.36;
        const lanTopY = wallBaseY + L.wallH - 0.18 * S;
        const lanZ = L.wallD * 0.5 + 0.58 * S;
        makeStrutBetween('chochin_bracket_arm', [lanX, lanTopY, L.wallD * 0.5 - 0.04 * S], [lanX, lanTopY, lanZ + 0.06 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('chochin_chain', [lanX, lanTopY, lanZ], [lanX, lanTopY - 0.24 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const rLantern = 0.19 * S;
        const lanBodyGeo = makeLatheProfile([
            [0, -0.24 * S], [rLantern * 0.58, -0.24 * S], [rLantern * 0.92, -0.14 * S],
            [rLantern, 0], [rLantern * 0.92, 0.14 * S], [rLantern * 0.58, 0.24 * S], [0, 0.24 * S]
        ], 14);
        const lanBody = markNamedPart(makeMesh('minka_chochin_lantern', lanBodyGeo, matLantern, false));
        lanBody.position.set(lanX, lanTopY - 0.46 * S, lanZ);
        animGroup.add(lanBody);

        const lanCapGeo = makeRoundedBox(rLantern * 1.24, 0.06 * S, rLantern * 1.24, 0.02 * S, 1, 2.5);
        for (const dy of [-0.24 * S, 0.24 * S]) {
            const cap = makeMesh(`minka_chochin_cap_${dy > 0 ? 'top' : 'bot'}`, lanCapGeo, matTimber);
            cap.position.set(lanX, lanTopY - 0.46 * S + dy, lanZ);
            animGroup.add(cap);
        }
        lanCapGeo.dispose();

        // Left-side traditional Ishidoro stone garden lantern (strictly inside plinth)
        const toroX = -Math.min(L.wallW * 0.48, L.plinthW * 0.5 - 0.48 * S);
        const toroZ = Math.min(L.wallD * 0.5 + 0.62 * S, L.plinthD * 0.5 - 0.48 * S);
        const toroBase = markNamedPart(makeMesh('minka_toro_base', makeRoundedBox(0.46 * S, 0.16 * S, 0.46 * S, 0.04 * S, 2, 2.5), matStone));
        toroBase.position.set(toroX, L.plinthH + 0.07 * S, toroZ);
        const toroPost = makeMesh('minka_toro_post', makeRoundedBox(0.20 * S, 0.58 * S, 0.20 * S, 0.03 * S, 1, 2.5, 0.88), matStone);
        toroPost.position.set(toroX, L.plinthH + 0.42 * S, toroZ);
        const toroCore = makeMesh('minka_toro_firebox', makeRoundedBox(0.28 * S, 0.28 * S, 0.28 * S, 0.03 * S, 1, 2.5), matShoji, false);
        toroCore.position.set(toroX, L.plinthH + 0.82 * S, toroZ);
        const toroCap = makeMesh('minka_toro_cap', makeFlaredRoof(0.56 * S, 0.24 * S, 0.56 * S, 0.06 * S, 0.04 * S, { ridgeAxis: 'x' }), matStone);
        toroCap.position.set(toroX, L.plinthH + 0.94 * S, toroZ);
        animGroup.add(toroBase, toroPost, toroCore, toroCap);

        // Rear-right bamboo stalk accent for back_34 & top_down silhouette
        const bamX = Math.min(L.wallW * 0.48, L.plinthW * 0.5 - 0.42 * S);
        const bamZ = -Math.min(L.wallD * 0.42, L.plinthD * 0.5 - 0.42 * S);
        const rBamboo = 0.055 * S;
        for (let b = 0; b < 3; b++) {
            const bH = (1.65 + b * 0.42) * S;
            const bGeo = makeLatheProfile([[0, 0], [rBamboo, 0], [rBamboo * 0.92, bH * 0.5], [rBamboo * 0.78, bH], [0, bH]], 8);
            const stalk = makeMesh(`minka_bamboo_stalk_${b + 1}`, bGeo, matBamboo);
            stalk.position.set(bamX + (b - 1) * 0.14 * S, L.plinthH - 0.02 * S, bamZ + (b % 2) * 0.12 * S);
            stalk.rotation.set((rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.08);
            animGroup.add(stalk);
        }
    }

    // Standard Building Bounded-Autonomy Sockets (canonical SocketTag enum)
    addSocket('front_entry', animGroup, [L.entryX, L.plinthH, stepZ + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.36, wallBaseY + 1.80 * S, L.wallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Analytical colliders (main structure + pitched roof OBBs)
    addAutoCollider(animGroup, { name: 'col_minka_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    const roofSlopeRad = Math.atan2(L.pitchH, topRoofD * 0.5);
    const roofSlopeLen = Math.hypot(topRoofD * 0.5, L.pitchH);
    for (const sz of [-1, 1]) {
        addCollider({
            name: `col_minka_roof_${sz > 0 ? 'f' : 'b'}`,
            type: 'box',
            parentNode: animGroup,
            center: [0, topRoofBaseY + L.pitchH * 0.5, sz * topRoofD * 0.25],
            rot: [sz * roofSlopeRad, 0, 0],
            halfExtents: [topRoofW * 0.5, L.roofThick * 0.6, roofSlopeLen * 0.5],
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