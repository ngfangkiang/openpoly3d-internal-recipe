// Asset: cracked_marble_mausoleum | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Tapered Carrara marble crypt with sculpted fractures, portico columns, wrought-iron gate, flared roof, and plinth-clamped braziers.

export const meta = {
    id: 'cracked_marble_mausoleum',
    name: 'Cracked Marble Mausoleum',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'mausoleum', 'crypt', 'marble', 'gothic', 'ruin', 'graveyard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_moss', options: ['carrara_moss', 'obsidian_gilded', 'weathered_alabaster'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasBraziersAndUrns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carrara Moss Crypt', values: { colorway: 'carrara_moss', accentColor: '', footprintWidth: 4.2, hasBraziersAndUrns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Family Vault', values: { colorway: 'carrara_moss', accentColor: '', footprintWidth: 3.6, hasBraziersAndUrns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Grand Tomb', values: { colorway: 'obsidian_gilded', accentColor: '', footprintWidth: 4.8, hasBraziersAndUrns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spectral Night Crypt', values: { colorway: 'weathered_alabaster', accentColor: '#00E5FF', footprintWidth: 4.2, hasBraziersAndUrns: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Ruined Shrine', values: { colorway: 'obsidian_gilded', accentColor: '#FF9E2C', footprintWidth: 4.5, hasBraziersAndUrns: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_wrought_iron_fence', 'weathered_marble_angel_statue', 'mossy_gravestone_cluster', 'victorian_cemetery_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_moss', 'obsidian_gilded', 'weathered_alabaster'], 'carrara_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const hasBraziersAndUrns = options.hasBraziersAndUrns !== undefined ? Boolean(options.hasBraziersAndUrns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasBraziersAndUrns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_moss: { marble: '#E6E4DE', marbleDark: '#9FA4AC', slate: '#4B525E', roof: '#3B4654', bronze: '#8C9B78', moss: '#4C7A46', glow: '#40E8D0' },
        obsidian_gilded: { marble: '#565B66', marbleDark: '#363A42', slate: '#2B2F36', roof: '#242932', bronze: '#D4A24C', moss: '#3E5E48', glow: '#FF9E2C' },
        weathered_alabaster: { marble: '#DDD4C4', marbleDark: '#9A9082', slate: '#585450', roof: '#4A4644', bronze: '#B58D52', moss: '#5C7848', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.24) * S,
        plinthH: 0.24 * S,
        plinthD: 4.95 * S,
        daisW: (footprintWidth + 0.64) * S,
        daisH: 0.20 * S,
        daisD: 4.30 * S,
        wallW: footprintWidth * S,
        wallH: 2.68 * S,
        wallD: 3.36 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofW: (footprintWidth + 0.78) * S,
        roofD: 4.18 * S,
        pitchH: 1.62 * S,
        roofThick: 0.17 * S,
        roofSag: 0.08 * S,
        porticoZ: 1.98 * S,
        colX: Math.min(footprintWidth * 0.31, 1.38) * S
    });

    const matMarble = makeMat('mat_maus_marble', 'primary_surface', { color: pal.marble, roughness: 0.54, metalness: 0.04, microKind: 'stone', weathering: 'subtle' });
    const matMarbleDark = makeMat('mat_maus_marble_dark', 'stone_mineral', { color: pal.marbleDark, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle' });
    const matSlate = makeMat('mat_maus_slate', 'stone_mineral', { color: pal.slate, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matRoof = makeMat('mat_maus_roof', 'secondary_trim', { color: pal.roof, roughness: 0.72, metalness: 0.05, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_maus_iron', 'metal_hardware', { color: '#2E333C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBronze = makeMat('mat_maus_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matMoss = makeMat('mat_maus_moss', 'cloth_accent', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_maus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_maus_marble) matByName.mat_maus_marble.color.set(p.marble);
        if (matByName.mat_maus_marble_dark) matByName.mat_maus_marble_dark.color.set(p.marbleDark);
        if (matByName.mat_maus_slate) matByName.mat_maus_slate.color.set(p.slate);
        if (matByName.mat_maus_roof) matByName.mat_maus_roof.color.set(p.roof);
        if (matByName.mat_maus_bronze) matByName.mat_maus_bronze.color.set(p.bronze);
        if (matByName.mat_maus_moss) matByName.mat_maus_moss.color.set(p.moss);
        if (matByName.mat_maus_glow) {
            matByName.mat_maus_glow.color.set(g);
            setDayEmissive(matByName.mat_maus_glow, g, 0.24);
            setNightEmissive(matByName.mat_maus_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('mausoleum_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matSlate));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const daisBaseY = L.plinthH - 0.015 * S;
    const dais = markNamedPart(makeMesh('mausoleum_dais', makeRoundedBox(L.daisW, L.daisH, L.daisD, 0.06 * S, 2, 2.45), matMarble));
    dais.position.set(0, daisBaseY + L.daisH * 0.5, -0.06 * S);
    animGroup.add(dais);

    const step1 = makeMesh('mausoleum_step_low', makeRoundedBox(1.88 * S, 0.11 * S, 0.44 * S, 0.03 * S, 2, 2.5), matMarbleDark);
    step1.position.set(0, L.plinthH + 0.05 * S, L.daisD * 0.5 + 0.08 * S);
    const step2 = makeMesh('mausoleum_step_high', makeRoundedBox(1.66 * S, 0.11 * S, 0.34 * S, 0.03 * S, 2, 2.5), matMarble);
    step2.position.set(0, daisBaseY + L.daisH - 0.05 * S, L.daisD * 0.5 - 0.06 * S);
    animGroup.add(step1, step2);

    const wallBaseY = daisBaseY + L.daisH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('mausoleum_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matMarble));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, -0.18 * S);
    animGroup.add(wallMesh);

    const dadoBase = makeMesh('mausoleum_base_molding', makeRoundedBox(L.wallW + 0.16 * S, 0.42 * S, L.wallD + 0.16 * S, 0.05 * S, 2, 2.5), matMarbleDark);
    dadoBase.position.set(0, wallBaseY + 0.21 * S, -0.18 * S);
    animGroup.add(dadoBase);

    const entablatureY = wallBaseY + L.wallH - 0.12 * S;
    const entablature = markNamedPart(makeMesh('mausoleum_entablature', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.18 * S, 0.30 * S, L.wallD + 0.18 * S, 0.05 * S, 2, 2.5)), matMarble));
    entablature.position.set(0, entablatureY, -0.18 * S);
    animGroup.add(entablature);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.wallH - 0.04 * S, 0.32 * S, 0.04 * S, 2, 2.5, 0.94));
    const pilCapGeo = makeRoundedBox(0.42 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.48);
            const pz = -0.18 * S + sz * (L.wallD * 0.48);
            const pil = makeMesh(`corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matMarble);
            pil.position.set(px, wallBaseY + L.wallH * 0.5, pz);
            const cap = makeMesh(`pilaster_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilCapGeo, matMarbleDark);
            cap.position.set(px, entablatureY - 0.18 * S, pz);
            animGroup.add(pil, cap);
        }
    }
    pilasterGeo.dispose();
    pilCapGeo.dispose();

    const rCol = 0.165 * S;
    const colH = L.wallH - 0.24 * S;
    const colProfile = [
        [0, 0],
        [rCol * 1.42, 0],
        [rCol * 1.42, 0.14 * S],
        [rCol * 1.24, 0.22 * S],
        [rCol * 1.04, 0.30 * S],
        [rCol * 1.00, colH * 0.45],
        [rCol * 0.90, colH - 0.24 * S],
        [rCol * 1.18, colH - 0.14 * S],
        [rCol * 1.38, colH - 0.08 * S],
        [rCol * 1.38, colH],
        [0, colH]
    ];
    const colGeo = makeLatheProfile(colProfile, 14);
    for (const sgn of [-1, 1]) {
        const col = markNamedPart(makeMesh(`portico_column_${sgn > 0 ? 'l' : 'r'}`, colGeo, matMarble));
        col.position.set(sgn * L.colX, wallBaseY, L.porticoZ - 0.16 * S);
        if (sgn < 0) col.rotation.z = 0.025;
        animGroup.add(col);
    }
    colGeo.dispose();

    const porticoBeam = makeMesh('portico_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.colX * 2 + 0.66 * S, 0.26 * S, 0.62 * S, 0.04 * S, 2, 2.5)), matMarble);
    porticoBeam.position.set(0, wallBaseY + colH + 0.10 * S, L.porticoZ - 0.18 * S);
    animGroup.add(porticoBeam);

    const pedHalfW = L.colX + 0.42 * S;
    const pedPts = [[-pedHalfW, 0], [0, 0.78 * S], [pedHalfW, 0]];
    const pediment = markNamedPart(makeMesh('portico_pediment', makeBeveledExtrude(pedPts, 0.58 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S }), matMarble));
    pediment.position.set(0, wallBaseY + colH + 0.20 * S, L.porticoZ - 0.46 * S);
    animGroup.add(pediment);

    const pedimentCrest = makeMesh('pediment_bronze_finial', makeLatheProfile([[0, 0], [0.10 * S, 0], [0.06 * S, 0.14 * S], [0.11 * S, 0.24 * S], [0.03 * S, 0.42 * S], [0, 0.48 * S]], 10), matBronze);
    pedimentCrest.position.set(0, wallBaseY + colH + 0.94 * S, L.porticoZ - 0.16 * S);
    animGroup.add(pedimentCrest);

    const roofBaseY = entablatureY + 0.10 * S;
    const roofMesh = markNamedPart(makeMesh('mausoleum_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, -0.18 * S);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('mausoleum_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.22 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matMarbleDark);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, -0.18 * S);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`mausoleum_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matMarble);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, -0.18 * S);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const spireX = L.roofW * 0.24;
    const spireBase = markNamedPart(makeMesh('roof_spire_base', makeRoundedBox(0.56 * S, 0.44 * S, 0.56 * S, 0.04 * S, 2, 2.5, 0.90), matMarble));
    spireBase.position.set(spireX, roofBaseY + L.pitchH + 0.20 * S, -0.18 * S);
    const spireCap = makeMesh('roof_spire_needle', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.16 * S, 0.28 * S], [0.06 * S, 0.78 * S], [0, 0.94 * S]], 8), matBronze);
    spireCap.position.set(spireX, roofBaseY + L.pitchH + 0.38 * S, -0.18 * S);
    animGroup.add(spireBase, spireCap);

    const frontWallZ = -0.18 * S + L.wallD * 0.5;
    const vestibule = markNamedPart(makeMesh('mausoleum_crypt_vestibule', makeRecessedPanel(1.38 * S, 1.98 * S, 0.36 * S, 0.15 * S, 0.24 * S, 0.025 * S), matMarbleDark));
    vestibule.position.set(0, wallBaseY + 0.99 * S, frontWallZ + 0.09 * S);
    animGroup.add(vestibule);

    const cryptBacking = makeMesh('crypt_inner_shadow', makeRoundedBox(1.06 * S, 1.66 * S, 0.04 * S, 0.01 * S, 1, 2.6), matSlate, false);
    cryptBacking.position.set(0, wallBaseY + 0.99 * S, frontWallZ + 0.06 * S);
    const cryptGlowSlit = makeMesh('crypt_transom_glow', makeRoundedBox(0.84 * S, 0.26 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    cryptGlowSlit.position.set(0, wallBaseY + 1.64 * S, frontWallZ + 0.09 * S);
    animGroup.add(cryptBacking, cryptGlowSlit);

    const barGeo = makeRoundedBox(0.042 * S, 1.64 * S, 0.042 * S, 0.01 * S, 1, 2.6);
    for (let bi = -2; bi <= 2; bi++) {
        const bar = makeMesh(`iron_gate_bar_${bi + 3}`, barGeo, matIron);
        bar.position.set(bi * 0.20 * S, wallBaseY + 0.98 * S, frontWallZ + 0.17 * S);
        animGroup.add(bar);
    }
    barGeo.dispose();

    const railGeo = makeRoundedBox(1.04 * S, 0.065 * S, 0.05 * S, 0.012 * S, 1, 2.6);
    for (const [ri, ry] of [[1, wallBaseY + 0.42 * S], [2, wallBaseY + 1.44 * S]]) {
        const rail = makeMesh(`iron_gate_rail_${ri}`, railGeo, matIron);
        rail.position.set(0, ry, frontWallZ + 0.205 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const gateLock = makeMesh('iron_gate_clasp', makeRoundedBox(0.18 * S, 0.22 * S, 0.06 * S, 0.02 * S, 1, 2.5), matBronze);
    gateLock.position.set(0, wallBaseY + 0.96 * S, frontWallZ + 0.22 * S);
    animGroup.add(gateLock);

    const winFrameGeo = makeRecessedPanel(0.68 * S, 1.18 * S, 0.20 * S, 0.09 * S, 0.11 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.46 * S, 0.94 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winMullionGeo = makeRoundedBox(0.04 * S, 0.94 * S, 0.04 * S, 0.008 * S, 1, 2.6);
    const winY = wallBaseY + 1.42 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, 0, -0.18 * S - (L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [2, L.wallW * 0.5 * taperAtWin + 0.02 * S, -0.18 * S, Math.PI * 0.5, -slopeX],
        [3, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), -0.18 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`lancet_win_frame_${wi}`, winFrameGeo, matMarbleDark);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`lancet_win_glow_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wm = makeMesh(`lancet_win_mullion_${wi}`, winMullionGeo, matIron);
        wm.position.set(wx + Math.sin(ry) * 0.055 * S, winY, wz + Math.cos(ry) * 0.055 * S);
        wm.rotation.set(0, ry, 0);
        wm.rotateX(tilt);
        animGroup.add(wf, wg, wm);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winMullionGeo.dispose();

    const crackPaths = [
        [
            [-L.wallW * 0.36, wallBaseY + 2.52 * S, frontWallZ - 0.02 * S],
            [-L.wallW * 0.32, wallBaseY + 2.02 * S, frontWallZ + 0.01 * S],
            [-L.wallW * 0.40, wallBaseY + 1.48 * S, frontWallZ + 0.02 * S],
            [-L.wallW * 0.35, wallBaseY + 0.92 * S, frontWallZ + 0.03 * S]
        ],
        [
            [L.wallW * 0.49, wallBaseY + 2.38 * S, -0.82 * S],
            [L.wallW * 0.49, wallBaseY + 1.82 * S, -0.58 * S],
            [L.wallW * 0.50, wallBaseY + 1.24 * S, -0.74 * S],
            [L.wallW * 0.50, wallBaseY + 0.64 * S, -0.48 * S]
        ],
        [
            [0.42 * S, wallBaseY + 2.44 * S, -0.18 * S - L.wallD * 0.48],
            [0.24 * S, wallBaseY + 1.94 * S, -0.18 * S - L.wallD * 0.49],
            [0.36 * S, wallBaseY + 1.42 * S, -0.18 * S - L.wallD * 0.50]
        ]
    ];
    crackPaths.forEach((pts, ci) => {
        const crackGeo = makeTaperedTube(pts, [0.045 * S, 0.038 * S, 0.030 * S, 0.016 * S].slice(0, pts.length), 12, 6, { profile: 'rect' });
        const crackMesh = makeMesh(`marble_crack_seam_${ci + 1}`, crackGeo, matSlate);
        animGroup.add(crackMesh);
    });

    const fallenShard = markNamedPart(makeMesh('fallen_marble_shard', makeFaceted(makeRoundedBox(0.58 * S, 0.32 * S, 0.42 * S, 0.05 * S, 2, 2.3)), matMarble));
    fallenShard.position.set(-L.plinthW * 0.36, L.plinthH + 0.14 * S, L.plinthD * 0.34);
    fallenShard.rotation.set(0.08, 0.46, -0.14);
    animGroup.add(fallenShard);

    const roofCrackSlab = makeMesh('cracked_roof_slab', makeFaceted(makeRoundedBox(0.76 * S, 0.14 * S, 0.62 * S, 0.03 * S, 2, 2.3)), matMarbleDark);
    roofCrackSlab.position.set(-L.roofW * 0.26, roofBaseY + L.pitchH * 0.52, 0.66 * S);
    roofCrackSlab.rotation.set(0.56, 0.06, -0.09);
    animGroup.add(roofCrackSlab);

    const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.15 });
    for (const [mi, mx, my, mz] of [
        [1, -L.plinthW * 0.33, L.plinthH + 0.10 * S, L.plinthD * 0.26],
        [2, L.plinthW * 0.34, L.plinthH + 0.09 * S, -L.plinthD * 0.32],
        [3, -L.wallW * 0.42, roofBaseY + 0.10 * S, 0.94 * S],
        [4, L.wallW * 0.36, L.plinthH + 0.10 * S, L.plinthD * 0.32]
    ]) {
        const moss = makeMesh(`moss_clump_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    const friezeMat = makeCanvasDecal('mat_maus_frieze_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.marbleDark, primaryColor: pal.bronze, accentColor: pal.marble });
        ctx2d.strokeStyle = '#252930';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.68, 0);
        ctx2d.lineTo(w * 0.62, h * 0.38);
        ctx2d.lineTo(w * 0.70, h * 0.72);
        ctx2d.lineTo(w * 0.64, h);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8DFCA';
        ctx2d.font = 'bold 34px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AETERNA', w * 0.5, h * 0.88, w * 0.82);
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.16 });
    mountSurfaceDecal('mausoleum_lintel_plaque', porticoBeam, friezeMat, [0.92 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const rearCrestMat = makeCanvasDecal('mat_maus_rear_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.slate, primaryColor: pal.bronze, accentColor: pal.marble });
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.14 });
    mountSurfaceDecal('mausoleum_rear_medallion', entablature, rearCrestMat, [0.58 * S, 0.24 * S], { face: '-z', surfaceOffset: 0.008 * S, parent: animGroup });

    if (hasBraziersAndUrns) {
        const brazierX = Math.min(L.plinthW * 0.5 - 0.38 * S, L.colX + 0.56 * S);
        const brazierZ = Math.min(L.plinthD * 0.5 - 0.38 * S, L.porticoZ + 0.16 * S);
        const rBowl = 0.24 * S;
        const pedGeo = makeRoundedBox(0.42 * S, 0.52 * S, 0.42 * S, 0.04 * S, 2, 2.5, 0.88);
        const bowlGeo = makeLatheProfile([[0, 0], [rBowl * 0.55, 0], [rBowl * 0.95, 0.14 * S], [rBowl * 1.05, 0.24 * S], [rBowl * 0.78, 0.24 * S], [0, 0.16 * S]], 12);
        const emberGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bPed = markNamedPart(makeMesh(`brazier_pedestal_${tag}`, pedGeo, matMarbleDark));
            bPed.position.set(sgn * brazierX, L.plinthH + 0.25 * S, brazierZ);
            const bBowl = makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron);
            bBowl.position.set(sgn * brazierX, L.plinthH + 0.49 * S, brazierZ);
            const bEmber = makeMesh(`brazier_ember_${tag}`, emberGeo, matGlow, false);
            bEmber.position.set(sgn * brazierX, L.plinthH + 0.68 * S, brazierZ);
            animGroup.add(bPed, bBowl, bEmber);
        }
        pedGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();

        const urnX = Math.min(L.plinthW * 0.5 - 0.36 * S, L.wallW * 0.5 + 0.22 * S);
        const urnZ = -L.plinthD * 0.34;
        const rUrn = 0.22 * S;
        const urnPed = makeMesh('memorial_urn_pedestal', makeRoundedBox(0.44 * S, 0.38 * S, 0.44 * S, 0.04 * S, 2, 2.5), matMarbleDark);
        urnPed.position.set(urnX, L.plinthH + 0.18 * S, urnZ);
        const urnMesh = markNamedPart(makeMesh('memorial_urn_l', makeLatheProfile([
            [0, 0], [rUrn * 0.68, 0], [rUrn * 0.45, 0.12 * S], [rUrn * 1.05, 0.34 * S],
            [rUrn * 0.92, 0.54 * S], [rUrn * 0.54, 0.68 * S], [rUrn * 0.74, 0.78 * S], [0, 0.78 * S]
        ], 12), matBronze));
        urnMesh.position.set(urnX, L.plinthH + 0.36 * S, urnZ);
        urnMesh.rotation.z = -0.06;
        animGroup.add(urnPed, urnMesh);
    }

    addSocket('front_entry', animGroup, [0, daisBaseY + L.daisH, L.porticoZ + 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, wallBaseY + colH + 0.10 * S, L.porticoZ + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_mausoleum_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(wallMesh, { name: 'col_mausoleum_walls', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_mausoleum_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}