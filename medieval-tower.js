// Asset: medieval_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (static_diorama) | Vinyl Chibi Medieval Watchtower
// Hero Asymmetry: Back-left stair buttress turret + right upper timber hoist + hanging heraldic banner & brazier

export const meta = {
    id: 'medieval_tower',
    name: 'Medieval Stone Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tower', 'medieval', 'watchtower', 'castle', 'fortification', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_cobalt', options: ['granite_cobalt', 'sandstone_crimson', 'obsidian_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        roofStyle: { type: 'select', group: 'structure', default: 'conical_spire', options: ['conical_spire', 'open_battlements'] },
        hasBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Watchtower', values: { colorway: 'granite_cobalt', accentColor: '', floors: 2, roofStyle: 'conical_spire', hasBannerAndBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Bastion', values: { colorway: 'granite_cobalt', accentColor: '', floors: 1, roofStyle: 'open_battlements', hasBannerAndBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Spire', values: { colorway: 'sandstone_crimson', accentColor: '', floors: 3, roofStyle: 'conical_spire', hasBannerAndBrazier: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Beacon Keep', values: { colorway: 'obsidian_emerald', accentColor: '#FF9E2C', floors: 2, roofStyle: 'open_battlements', hasBannerAndBrazier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Siege Tower', values: { colorway: 'sandstone_crimson', accentColor: '#FF9E2C', floors: 3, roofStyle: 'open_battlements', hasBannerAndBrazier: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_stone_gatehouse', 'medieval_wooden_drawbridge', 'medieval_guard_barracks', 'medieval_banner_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeBonePivot, bindAutoSkinByAxis,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_cobalt', 'sandstone_crimson', 'obsidian_emerald'], 'granite_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 1, 3, 2);
    const roofStyle = pick(options.roofStyle, ['conical_spire', 'open_battlements'], 'conical_spire');
    const hasBannerAndBrazier = options.hasBannerAndBrazier !== undefined ? Boolean(options.hasBannerAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, roofStyle, hasBannerAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_cobalt: { stone: '#838C98', stoneDark: '#5A626E', timber: '#7C512D', roof: '#34547A', banner: '#2E66B8', brass: '#D4A24C', glow: '#FF9E2C' },
        sandstone_crimson: { stone: '#C8B294', stoneDark: '#9A8366', timber: '#6B4224', roof: '#8E323C', banner: '#C23846', brass: '#DEB052', glow: '#FFB03B' },
        obsidian_emerald: { stone: '#58616B', stoneDark: '#3A414A', timber: '#573920', roof: '#2A634A', banner: '#35885B', brass: '#CFA049', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftTaper = 0.92;
    const shaftBotW = 2.58 * S;
    const shaftH = (2.25 + floors * 1.18) * S;
    const shaftTopW = shaftBotW * shaftTaper;
    const parapetW = shaftTopW + 0.62 * S;
    const L = strictLayout({
        S,
        floors,
        plinthW: 4.25 * S,
        plinthH: 0.28 * S,
        plinthD: 4.25 * S,
        dadoW: 2.94 * S,
        dadoH: 0.78 * S,
        shaftW: shaftBotW,
        shaftTopW,
        shaftH,
        shaftTaper,
        parapetW,
        parapetDeckH: 0.28 * S,
        parapetRimH: 0.34 * S,
        merlonW: 0.44 * S,
        merlonH: 0.40 * S,
        merlonD: 0.28 * S,
        rSpireBase: parapetW * 0.57,
        spireH: 2.35 * S,
        rBrazier: 0.22 * S,
        rPulley: 0.14 * S
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStoneDark = makeMat('mat_tower_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles' });
    const matBanner = makeMat('mat_tower_banner', 'cloth_accent', { color: pal.banner, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_stone_dark) matByName.mat_tower_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_banner) matByName.mat_tower_banner.color.set(p.banner);
        if (matByName.mat_tower_brass) matByName.mat_tower_brass.color.set(p.brass);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.22);
            setNightEmissive(matByName.mat_tower_glow, g, 1.48);
        }
    });

    const shaftBaseY = L.plinthH - 0.02 * S;
    const shaftTopY = shaftBaseY + L.shaftH;
    const wallHalfAtY = (y) => {
        const u = Math.max(0, Math.min(1, (y - shaftBaseY) / L.shaftH));
        return L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * u);
    };
    const wallSlopeRad = Math.atan2(L.shaftW * 0.5 * (1 - L.shaftTaper), L.shaftH);

    // Primary: Miniature Diorama Plinth, Battered Dado & Tapered Stone Shaft
    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStoneDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopPad = makeMesh('tower_plinth_cobble', makeRoundedBox(L.plinthW - 0.22 * S, 0.05 * S, L.plinthD - 0.22 * S, 0.02 * S, 2, 2.5), matStone);
    plinthTopPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(plinthTopPad);

    const dadoMesh = markNamedPart(makeMesh('tower_stone_dado', makeRoundedBox(L.dadoW, L.dadoH, L.dadoW, 0.07 * S, 2, 2.45, 0.90), matStoneDark));
    dadoMesh.position.set(0, shaftBaseY + L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const shaftMesh = markNamedPart(makeMesh('tower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftW, 0.08 * S, 2, 2.45, L.shaftTaper), matStone));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    // Secondary: Chunky Staggered Corner Quoins & Floor String-Course Belts
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.30 * S, 0.32 * S, 0.04 * S, 1, 2.5));
    const quoinTiers = L.floors + 2;
    for (let q = 0; q < quoinTiers; q++) {
        const qy = shaftBaseY + L.dadoH + 0.26 * S + q * ((L.shaftH - L.dadoH - 0.56 * S) / Math.max(1, quoinTiers - 1));
        const hw = wallHalfAtY(qy) - 0.05 * S;
        const altShift = (q % 2 === 0) ? 0.03 * S : -0.02 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const qm = makeMesh(`tower_quoin_${q}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
                qm.position.set(sx * (hw + altShift), qy, sz * (hw - altShift));
                animGroup.add(qm);
            }
        }
    }
    quoinGeo.dispose();

    for (let f = 1; f <= L.floors; f++) {
        const beltY = shaftBaseY + 1.92 * S + (f - 1) * 1.18 * S;
        const beltW = wallHalfAtY(beltY) * 2 + 0.16 * S;
        const belt = makeMesh(`tower_string_course_${f}`, bakeConvexEdgeHighlight(makeRoundedBox(beltW, 0.14 * S, beltW, 0.035 * S, 2, 2.5)), matStoneDark);
        belt.position.set(0, beltY, 0);
        animGroup.add(belt);
    }

    // Secondary: Front Entry Steps, Recessed Arched Vestibule & Heraldic Lintel Plaque
    const step1 = makeMesh('tower_step_lower', makeRoundedBox(1.48 * S, 0.14 * S, 0.52 * S, 0.03 * S, 2, 2.5), matStoneDark);
    step1.position.set(0, L.plinthH + 0.07 * S, L.dadoW * 0.5 + 0.24 * S);
    const step2 = makeMesh('tower_step_upper', makeRoundedBox(1.26 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.5), matStone);
    step2.position.set(0, L.plinthH + 0.21 * S, L.dadoW * 0.5 + 0.08 * S);
    animGroup.add(step1, step2);

    const doorH = 1.56 * S;
    const doorBaseY = L.plinthH + 0.24 * S;
    const doorZ = Math.max(L.dadoW * 0.5, wallHalfAtY(doorBaseY)) + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('tower_door_frame', makeRecessedPanel(1.06 * S, doorH, 0.28 * S, 0.12 * S, 0.18 * S, 0.025 * S), matStoneDark));
    doorFrame.position.set(0, doorBaseY + doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const doorLeaf = markNamedPart(makeMesh('tower_door_leaf', makeRoundedBox(0.76 * S, doorH - 0.22 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTimber));
    doorLeaf.position.set(0, doorBaseY + (doorH - 0.22 * S) * 0.5 + 0.08 * S, doorZ + 0.02 * S);
    animGroup.add(doorLeaf);

    const strapGeo = makeRoundedBox(0.68 * S, 0.07 * S, 0.03 * S, 0.01 * S, 1, 2.6);
    for (const [si, sy] of [0.42 * S, 1.06 * S].entries()) {
        const strap = makeMesh(`tower_door_strap_${si + 1}`, strapGeo, matIron);
        strap.position.set(0, doorBaseY + sy, doorZ + 0.065 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const doorRing = makeMesh('tower_door_ring', makeRoundedBox(0.11 * S, 0.11 * S, 0.05 * S, 0.03 * S, 1, 2.2), matBrass);
    doorRing.position.set(0.22 * S, doorBaseY + 0.72 * S, doorZ + 0.085 * S);
    animGroup.add(doorRing);

    const lintelPlaqueY = doorBaseY + doorH + 0.26 * S;
    const lintelPlaque = markNamedPart(makeMesh('tower_lintel_plaque', makeRoundedBox(0.66 * S, 0.58 * S, 0.16 * S, 0.03 * S, 2, 2.5), matStoneDark));
    lintelPlaque.position.set(0, lintelPlaqueY, wallHalfAtY(lintelPlaqueY) + 0.05 * S);
    animGroup.add(lintelPlaque);

    const heraldryMat = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.stoneDark, primaryColor: pal.brass, accentColor: pal.banner });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
    mountSurfaceDecal('tower_lintel_crest', lintelPlaque, heraldryMat, [0.44 * S, 0.44 * S], { face: '+z', offsetUV: [0, 0], surfaceOffset: 0.006 * S, parent: animGroup });

    // Secondary: Recessed Windows & Arrow Slits Across All 4 Faces (4-View Detail)
    const winFrameGeo = makeRecessedPanel(0.56 * S, 0.78 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S);
    const winGlassGeo = makeRoundedBox(0.36 * S, 0.56 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.68 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    for (let f = 0; f < L.floors; f++) {
        const wy = shaftBaseY + 2.52 * S + f * 1.18 * S;
        if (wy > shaftTopY - 0.58 * S) continue;
        const hw = wallHalfAtY(wy) + 0.025 * S;
        const faces = [
            { tag: 'f', x: 0, z: hw, ry: 0 },
            { tag: 'b', x: 0, z: -hw, ry: Math.PI },
            { tag: 'l', x: hw, z: 0, ry: Math.PI * 0.5 },
            { tag: 'r', x: -hw, z: 0, ry: -Math.PI * 0.5 }
        ];
        for (const fc of faces) {
            const wf = makeMesh(`tower_win_frame_${f + 1}_${fc.tag}`, winFrameGeo, matStoneDark);
            wf.position.set(fc.x, wy, fc.z);
            wf.rotation.set(0, fc.ry, 0);
            wf.rotateX(-wallSlopeRad);
            const wg = makeMesh(`tower_win_glass_${f + 1}_${fc.tag}`, winGlassGeo, matGlow, false);
            wg.position.set(fc.x + Math.sin(fc.ry) * 0.02 * S, wy, fc.z + Math.cos(fc.ry) * 0.02 * S);
            wg.rotation.set(0, fc.ry, 0);
            wg.rotateX(-wallSlopeRad);
            const ws = makeMesh(`tower_win_sill_${f + 1}_${fc.tag}`, winSillGeo, matStoneDark);
            ws.position.set(fc.x + Math.sin(fc.ry) * 0.04 * S, wy - 0.40 * S, fc.z + Math.cos(fc.ry) * 0.04 * S);
            ws.rotation.y = fc.ry;
            animGroup.add(wf, wg, ws);
        }
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    // Primary Crown: Corbeled Machicolations, Parapet Deck & Battlement Merlons
    const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.34 * S, 0.035 * S, 1, 2.5, 1.32));
    const corbelY = shaftTopY - 0.14 * S;
    const corbelSpan = L.shaftTopW * 0.5 + 0.08 * S;
    for (const sgn of [-1, 1]) {
        for (const off of [-0.56 * S, 0.56 * S]) {
            const cZ = makeMesh(`tower_corbel_z_${sgn > 0 ? 'f' : 'b'}_${off > 0 ? 'l' : 'r'}`, corbelGeo, matStoneDark);
            cZ.position.set(off, corbelY, sgn * corbelSpan);
            const cX = makeMesh(`tower_corbel_x_${sgn > 0 ? 'l' : 'r'}_${off > 0 ? 'f' : 'b'}`, corbelGeo, matStoneDark);
            cX.position.set(sgn * corbelSpan, corbelY, off);
            cX.rotation.y = Math.PI * 0.5;
            animGroup.add(cZ, cX);
        }
    }
    corbelGeo.dispose();

    const parapetDeckY = shaftTopY + L.parapetDeckH * 0.5 - 0.02 * S;
    const parapetDeck = markNamedPart(makeMesh('tower_parapet_deck', makeRoundedBox(L.parapetW, L.parapetDeckH, L.parapetW, 0.05 * S, 2, 2.45), matStone));
    parapetDeck.position.set(0, parapetDeckY, 0);
    animGroup.add(parapetDeck);

    const parapetRimY = shaftTopY + L.parapetDeckH + L.parapetRimH * 0.5 - 0.04 * S;
    const parapetRim = makeMesh('tower_parapet_rim', makeRecessedPanel(L.parapetW - 0.04 * S, L.parapetRimH, L.parapetW - 0.04 * S, 0.24 * S, L.parapetRimH - 0.08 * S, 0.03 * S, { upAxis: '+y' }), matStoneDark);
    parapetRim.position.set(0, parapetRimY, 0);
    animGroup.add(parapetRim);

    const merlonBaseY = shaftTopY + L.parapetDeckH + L.parapetRimH - 0.06 * S;
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.merlonW, L.merlonH, L.merlonD, 0.04 * S, 2, 2.5));
    const merlonEdge = L.parapetW * 0.5 - L.merlonD * 0.5 - 0.04 * S;
    const merlonStep = L.parapetW * 0.34;
    for (const sgn of [-1, 1]) {
        for (const [mi, off] of [-merlonStep, 0, merlonStep].entries()) {
            const mZ = makeMesh(`tower_merlon_z_${sgn > 0 ? 'f' : 'b'}_${mi}`, merlonGeo, matStone);
            mZ.position.set(off, merlonBaseY + L.merlonH * 0.5, sgn * merlonEdge);
            animGroup.add(mZ);
        }
        const mX = makeMesh(`tower_merlon_x_${sgn > 0 ? 'l' : 'r'}_mid`, merlonGeo, matStone);
        mX.position.set(sgn * merlonEdge, merlonBaseY + L.merlonH * 0.5, 0);
        mX.rotation.y = Math.PI * 0.5;
        animGroup.add(mX);
    }
    merlonGeo.dispose();

    // Hero Asymmetry 1: Back-Left Corner Stair Buttress Turret
    const buttressH = L.shaftH * 0.78;
    const buttressX = wallHalfAtY(shaftBaseY + buttressH * 0.5) + 0.14 * S;
    const buttressZ = -(wallHalfAtY(shaftBaseY + buttressH * 0.5) - 0.12 * S);
    const buttress = markNamedPart(makeMesh('tower_stair_buttress', makeRoundedBox(0.76 * S, buttressH, 0.76 * S, 0.16 * S, 2, 2.3, 0.92), matStoneDark));
    buttress.position.set(buttressX, shaftBaseY + buttressH * 0.5, buttressZ);
    const buttressCap = makeMesh('tower_buttress_cap', makeLatheProfile([[0, 0], [0.46 * S, 0], [0.22 * S, 0.36 * S], [0, 0.62 * S]], 8), matRoof);
    buttressCap.position.set(buttressX, shaftBaseY + buttressH - 0.04 * S, buttressZ);
    animGroup.add(buttress, buttressCap);

    // Hero Asymmetry 2: Right-Side Timber Supply Hoist Crane
    const hoistY = shaftTopY - 0.42 * S;
    const hoistWallX = -(wallHalfAtY(hoistY) - 0.04 * S);
    const hoistTipX = hoistWallX - 0.92 * S;
    makeStrutBetween('tower_hoist_beam', [hoistWallX + 0.08 * S, hoistY, 0.12 * S], [hoistTipX, hoistY, 0.12 * S], 0.065 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
    makeStrutBetween('tower_hoist_brace', [hoistWallX + 0.04 * S, hoistY - 0.62 * S, 0.12 * S], [hoistTipX + 0.24 * S, hoistY - 0.02 * S, 0.12 * S], 0.05 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
    const pulleyWheel = markNamedPart(makeMesh('tower_hoist_pulley', makeLatheProfile([[0, -0.04 * S], [L.rPulley, -0.04 * S], [L.rPulley * 0.85, 0], [L.rPulley, 0.04 * S], [0, 0.04 * S]], 12), matIron));
    pulleyWheel.position.set(hoistTipX + 0.10 * S, hoistY - 0.14 * S, 0.12 * S);
    pulleyWheel.rotation.x = Math.PI * 0.5;
    animGroup.add(pulleyWheel);
    makeStrutBetween('tower_hoist_rope', [hoistTipX + 0.10 * S, hoistY - 0.14 * S, 0.12 * S], [hoistTipX + 0.10 * S, hoistY - 0.92 * S, 0.12 * S], 0.018 * S, matTimber, { parent: animGroup, embed: 0.02 * S });

    // Structure Knob 1: Roof Style (Conical Spire vs Open Battlements)
    let roofMountY = merlonBaseY + 0.18 * S;
    let roofColliderHost = parapetDeck;
    if (roofStyle === 'conical_spire') {
        const collarBaseY = merlonBaseY + 0.02 * S;
        const spireCollar = makeMesh('tower_spire_collar', makeRoundedBox(L.parapetW - 0.58 * S, 0.34 * S, L.parapetW - 0.58 * S, 0.12 * S, 2, 2.3), matTimber);
        spireCollar.position.set(0, collarBaseY + 0.16 * S, 0);
        animGroup.add(spireCollar);

        const spireBaseY = collarBaseY + 0.24 * S;
        const spirePairs = [
            [0, 0],
            [L.rSpireBase, 0],
            [L.rSpireBase * 1.04, 0.08 * S],
            [L.rSpireBase * 0.82, L.spireH * 0.25],
            [L.rSpireBase * 0.54, L.spireH * 0.54],
            [L.rSpireBase * 0.26, L.spireH * 0.80],
            [L.rSpireBase * 0.08, L.spireH * 0.96],
            [0, L.spireH]
        ];
        const spireMesh = markNamedPart(makeMesh('tower_conical_spire', makeLatheProfile(spirePairs, 8), matRoof));
        spireMesh.position.set(0, spireBaseY, 0);
        spireMesh.rotation.y = Math.PI / 8;
        animGroup.add(spireMesh);
        roofColliderHost = spireMesh;

        const finialBaseY = spireBaseY + L.spireH - 0.04 * S;
        const finialBase = makeMesh('tower_finial_base', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.12 * S, 0.16 * S], [0.18 * S, 0.24 * S], [0, 0.34 * S]], 10), matBrass);
        finialBase.position.set(0, finialBaseY, 0);
        const finialRod = makeMesh('tower_finial_rod', makeRoundedBox(0.05 * S, 0.62 * S, 0.05 * S, 0.015 * S, 1, 2.4), matIron);
        finialRod.position.set(0, finialBaseY + 0.56 * S, 0);
        const finialPennant = makeMesh('tower_finial_pennant', makeRoundedBox(0.46 * S, 0.16 * S, 0.03 * S, 0.01 * S, 1, 2.5), matBrass);
        finialPennant.position.set(0.24 * S, finialBaseY + 0.70 * S, 0);
        animGroup.add(finialBase, finialRod, finialPennant);
        roofMountY = finialBaseY + 0.88 * S;

        // Dormer Lookout Windows (Front & Left)
        const dormerBodyGeo = makeRoundedBox(0.54 * S, 0.58 * S, 0.62 * S, 0.04 * S, 2, 2.4);
        const dormerCapGeo = makeRoundedBox(0.68 * S, 0.14 * S, 0.74 * S, 0.03 * S, 2, 2.4);
        const dormerPaneGeo = makeRoundedBox(0.32 * S, 0.36 * S, 0.05 * S, 0.01 * S, 1, 2.6);
        for (const [di, ry] of [0, Math.PI * 0.5].entries()) {
            const dist = L.rSpireBase * 0.54;
            const dy = spireBaseY + L.spireH * 0.32;
            const dx = Math.sin(ry) * dist;
            const dz = Math.cos(ry) * dist;
            const db = makeMesh(`tower_dormer_body_${di + 1}`, dormerBodyGeo, matTimber);
            db.position.set(dx, dy, dz);
            db.rotation.y = ry;
            const dc = makeMesh(`tower_dormer_cap_${di + 1}`, dormerCapGeo, matRoof);
            dc.position.set(dx, dy + 0.32 * S, dz);
            dc.rotation.y = ry;
            const dp = makeMesh(`tower_dormer_glass_${di + 1}`, dormerPaneGeo, matGlow, false);
            dp.position.set(dx + Math.sin(ry) * 0.30 * S, dy, dz + Math.cos(ry) * 0.30 * S);
            dp.rotation.y = ry;
            animGroup.add(db, dc, dp);
        }
        dormerBodyGeo.dispose();
        dormerCapGeo.dispose();
        dormerPaneGeo.dispose();
    } else {
        const deckFloorY = shaftTopY + L.parapetDeckH + 0.02 * S;
        const trapdoor = markNamedPart(makeMesh('tower_roof_trapdoor', makeRecessedPanel(0.86 * S, 0.14 * S, 0.86 * S, 0.09 * S, 0.06 * S, 0.02 * S, { upAxis: '+y' }), matTimber));
        trapdoor.position.set(-0.48 * S, deckFloorY + 0.06 * S, -0.42 * S);
        const trapHandle = makeMesh('tower_trapdoor_ring', makeRoundedBox(0.14 * S, 0.05 * S, 0.14 * S, 0.015 * S, 1, 2.4), matIron);
        trapHandle.position.set(-0.48 * S, deckFloorY + 0.14 * S, -0.14 * S);
        animGroup.add(trapdoor, trapHandle);

        const crate1 = makeMesh('tower_roof_crate_1', makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.03 * S, 2, 2.5), matTimber);
        crate1.position.set(0.56 * S, deckFloorY + 0.21 * S, -0.48 * S);
        crate1.rotation.y = 0.22;
        const crate2 = makeMesh('tower_roof_crate_2', makeRoundedBox(0.36 * S, 0.32 * S, 0.36 * S, 0.03 * S, 2, 2.5), matTimber);
        crate2.position.set(0.54 * S, deckFloorY + 0.56 * S, -0.46 * S);
        crate2.rotation.y = -0.35;
        animGroup.add(crate1, crate2);

        const beaconBase = markNamedPart(makeMesh('tower_roof_beacon_base', makeLatheProfile([[0, 0], [0.34 * S, 0], [0.24 * S, 0.28 * S], [0.38 * S, 0.44 * S], [0, 0.44 * S]], 8), matIron));
        beaconBase.position.set(0.12 * S, deckFloorY, 0.28 * S);
        const beaconEmber = makeMesh('tower_roof_beacon_fire', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 }), matGlow, false);
        beaconEmber.position.set(0.12 * S, deckFloorY + 0.56 * S, 0.28 * S);
        animGroup.add(beaconBase, beaconEmber);
        roofMountY = deckFloorY + 0.78 * S;
    }

    // Structure Knob 2: Hanging Skinned Heraldic Banner, Plinth-Clamped Brazier & Shrubs
    if (hasBannerAndBrazier) {
        const banY = shaftTopY - 0.58 * S;
        const banX = 0.68 * S;
        const banZ = wallHalfAtY(banY) + 0.26 * S;
        makeStrutBetween('banner_arm_l', [banX - 0.26 * S, banY, wallHalfAtY(banY) - 0.04 * S], [banX - 0.26 * S, banY, banZ], 0.025 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_arm_r', [banX + 0.26 * S, banY, wallHalfAtY(banY) - 0.04 * S], [banX + 0.26 * S, banY, banZ], 0.025 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('banner_crossbar', [banX - 0.36 * S, banY, banZ], [banX + 0.36 * S, banY, banZ], 0.028 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [banX, banY - 0.02 * S, banZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-15, 25], y: [-14, 14], z: [-14, 14] }
        });
        const bannerGeo = makeSubdividedSheet(0.54 * S, 1.24 * S, 0.026 * S, {
            segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.05 * S, pleatAmp: 0.016 * S, pleatCount: 2, centered: false
        });
        bindAutoSkinByAxis('tower_heraldic_banner', bannerGeo, matBanner, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot, shadow: true
        });

        // Plinth-Clamped Front-Left Standing Iron Brazier
        const maxPlinthX = L.plinthW * 0.5 - 0.38 * S;
        const maxPlinthZ = L.plinthD * 0.5 - 0.38 * S;
        const brazX = Math.min(1.48 * S, maxPlinthX);
        const brazZ = Math.min(1.52 * S, maxPlinthZ);
        const brazBaseY = L.plinthH + 0.02 * S;

        const brazPedestal = markNamedPart(makeMesh('tower_brazier_pedestal', makeRoundedBox(0.52 * S, 0.24 * S, 0.52 * S, 0.04 * S, 2, 2.5, 0.88), matStoneDark));
        brazPedestal.position.set(brazX, brazBaseY + 0.12 * S, brazZ);
        const brazBowl = makeMesh('tower_brazier_bowl', makeLatheProfile([[0, 0], [0.10 * S, 0], [0.08 * S, 0.28 * S], [L.rBrazier * 1.15, 0.44 * S], [L.rBrazier, 0.50 * S], [0, 0.42 * S]], 10), matIron);
        brazBowl.position.set(brazX, brazBaseY + 0.22 * S, brazZ);
        const brazEmbers = makeMesh('tower_brazier_embers', makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 }), matGlow, false);
        brazEmbers.position.set(brazX, brazBaseY + 0.74 * S, brazZ);
        animGroup.add(brazPedestal, brazBowl, brazEmbers);

        // Plinth-Clamped Vinyl Bushes
        const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.84, scaleZ: 1.12 });
        const bushCoords = [
            [-Math.min(1.42 * S, maxPlinthX), Math.min(1.46 * S, maxPlinthZ)],
            [-Math.min(1.48 * S, maxPlinthX), -Math.min(1.38 * S, maxPlinthZ)]
        ];
        for (const [bi, [bx, bz]] of bushCoords.entries()) {
            const bush = makeMesh(`tower_bush_${bi + 1}`, bushGeo, matGrass);
            bush.position.set(bx, L.plinthH + 0.18 * S, bz);
            animGroup.add(bush);
        }
        bushGeo.dispose();

        addSocket('vfx_emitter', animGroup, [brazX, brazBaseY + 0.88 * S, brazZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    }

    // Standard Building Bounded-Autonomy Sockets
    addSocket('front_entry', animGroup, [0, L.plinthH, L.dadoW * 0.5 + 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, doorBaseY + doorH + 0.26 * S, wallHalfAtY(lintelPlaqueY) + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Analytical Physics Colliders (3 primitives)
    addAutoCollider(plinth, { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftMesh, { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofColliderHost, { name: 'col_tower_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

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