// Asset: siege_workshop_building | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi Miniature Diorama

export const meta = {
    id: 'siege_workshop_building',
    name: 'Medieval Siege Workshop',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'craft_station'],
    sceneTags: ['building', 'siege_workshop', 'medieval', 'blacksmith', 'catapult', 'rts', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'royal_crimson', 'obsidian_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasCraneAndForge: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'timber_slate', options: ['timber_slate', 'fortified_battlement'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Oak Workshop',
            values: { colorway: 'iron_oak', accentColor: '', footprintWidth: 4.8, hasCraneAndForge: true, roofStyle: 'timber_slate', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Shed',
            values: { colorway: 'iron_oak', accentColor: '', footprintWidth: 4.2, hasCraneAndForge: false, roofStyle: 'timber_slate', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Siege Foundry',
            values: { colorway: 'royal_crimson', accentColor: '', footprintWidth: 5.4, hasCraneAndForge: true, roofStyle: 'timber_slate', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Forge Bastion',
            values: { colorway: 'obsidian_forge', accentColor: '#FF9E2C', footprintWidth: 4.8, hasCraneAndForge: true, roofStyle: 'fortified_battlement', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Fortified Siege Keep',
            values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', footprintWidth: 5.1, hasCraneAndForge: false, roofStyle: 'fortified_battlement', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_battering_ram', 'trebuchet_siege_engine', 'medieval_blacksmith_anvil', 'fortified_stone_gatehouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeFaceted,
        makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'royal_crimson', 'obsidian_forge'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const hasCraneAndForge = options.hasCraneAndForge !== undefined ? Boolean(options.hasCraneAndForge) : true;
    const roofStyle = pick(options.roofStyle, ['timber_slate', 'fortified_battlement'], 'timber_slate');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasCraneAndForge, roofStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_oak: {
            plaster: '#E8DFCF', timber: '#7C522E', darkTimber: '#56361C',
            stone: '#7A828E', darkStone: '#565D68', roof: '#3B4F66',
            banner: '#C93B4B', glow: '#FF9E2C'
        },
        royal_crimson: {
            plaster: '#EFE7DA', timber: '#6B4226', darkTimber: '#4A2C18',
            stone: '#767C86', darkStone: '#505660', roof: '#8B303A',
            banner: '#2F6FD6', glow: '#FFB340'
        },
        obsidian_forge: {
            plaster: '#D7D2C8', timber: '#5A3C26', darkTimber: '#3E2718',
            stone: '#646B76', darkStone: '#434954', roof: '#353C48',
            banner: '#B8392E', glow: '#FF8426'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.5) * S,
        plinthH: 0.26 * S,
        plinthD: 5.1 * S,
        wallW: footprintWidth * S,
        wallH: 2.65 * S,
        wallD: 3.55 * S,
        wallTaper: roleProfile.wallTaper || 0.94,
        roofW: (footprintWidth + 0.88) * S,
        roofD: 4.35 * S,
        pitchH: 1.88 * S,
        roofThick: 0.17 * S,
        roofSag: 0.10 * S,
        gateW: 1.78 * S,
        gateH: 1.92 * S,
        gateX: -0.26 * S,
        hasCraneAndForge: hasCraneAndForge ? 1 : 0,
        isBattlement: roofStyle === 'fortified_battlement' ? 1 : 0
    });

    const wallBaseY = L.plinthH - 0.02 * S;
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const rWheel = 0.42 * S;
    const rLog = 0.11 * S;
    const rBoulder = 0.21 * S;

    const matPlaster = makeMat('mat_sw_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_sw_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matDarkTimber = makeMat('mat_sw_dark_timber', 'wood_natural', { color: pal.darkTimber, roughness: 0.78, metalness: 0.03 });
    const matStone = makeMat('mat_sw_stone', 'stone_mineral', { color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matDarkStone = makeMat('mat_sw_dark_stone', 'stone_mineral', { color: pal.darkStone, roughness: 0.88, metalness: 0.03 });
    const matRoof = makeMat('mat_sw_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_sw_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_sw_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matBanner = makeMat('mat_sw_banner', 'cloth_accent', { color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matGlow = makeMat('mat_sw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sw_plaster) matByName.mat_sw_plaster.color.set(p.plaster);
        if (matByName.mat_sw_timber) matByName.mat_sw_timber.color.set(p.timber);
        if (matByName.mat_sw_dark_timber) matByName.mat_sw_dark_timber.color.set(p.darkTimber);
        if (matByName.mat_sw_stone) matByName.mat_sw_stone.color.set(p.stone);
        if (matByName.mat_sw_dark_stone) matByName.mat_sw_dark_stone.color.set(p.darkStone);
        if (matByName.mat_sw_roof) matByName.mat_sw_roof.color.set(p.roof);
        if (matByName.mat_sw_banner) matByName.mat_sw_banner.color.set(p.banner);
        if (matByName.mat_sw_glow) {
            matByName.mat_sw_glow.color.set(g);
            setDayEmissive(matByName.mat_sw_glow, g, 0.24);
            setNightEmissive(matByName.mat_sw_glow, g, 1.50);
        }
    });

    const crestMat = makeCanvasDecal('mat_sw_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.darkTimber, primaryColor: '#E6B84C', accentColor: pal.banner
        });
    }, { width: 512, height: 512, roughness: 0.40, metalness: 0.16 });

    const signMat = makeCanvasDecal('mat_sw_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkTimber;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = Math.round(w * 0.05);
        ctx2d.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = pal.darkTimber;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            ctx2d.save();
            ctx2d.translate(w * 0.5 + Math.cos(ang) * w * 0.20, h * 0.46 + Math.sin(ang) * w * 0.20);
            ctx2d.rotate(ang);
            ctx2d.fillStyle = '#B8C4D0';
            ctx2d.fillRect(-w * 0.04, -w * 0.04, w * 0.08, w * 0.08);
            ctx2d.restore();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = `bold ${Math.round(h * 0.13)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SIEGE WORKS', w * 0.5, h * 0.80, w * 0.76);
    }, { width: 512, height: 384, roughness: 0.46, metalness: 0.12 });

    // 1. Plinth & Stepped Courtyard Apron
    const plinth = markNamedPart(makeMesh('workshop_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matDarkStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apron = makeMesh('workshop_front_apron', makeRoundedBox(L.gateW + 0.65 * S, 0.06 * S, 0.92 * S, 0.02 * S, 1, 2.5), matStone);
    apron.position.set(L.gateX, L.plinthH + 0.015 * S, L.wallD * 0.5 + 0.44 * S);
    animGroup.add(apron);

    // 2. Main Tapered Walls, Stone Dado & Heavy Timber Frame
    const wallMesh = markNamedPart(makeMesh('workshop_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.74 * S;
    const stoneDado = markNamedPart(makeMesh('workshop_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5, 0.97), matStone));
    stoneDado.position.set(0, wallBaseY + 0.01 * S + dadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.03 * S, 1, 2.55));
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.24 * S, 0.30 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.485);
            const pz = sz * (L.wallD * 0.485);
            const post = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matDarkTimber);
            post.position.set(px, wallBaseY + L.wallH * 0.5, pz);
            animGroup.add(post);

            for (let qi = 0; qi < 2; qi++) {
                const q = makeMesh(`stone_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi}`, quoinGeo, matDarkStone);
                q.position.set(px, wallBaseY + 0.22 * S + qi * 0.34 * S, pz);
                animGroup.add(q);
            }
        }
    }
    postGeo.dispose();
    quoinGeo.dispose();

    const beltY = wallBaseY + dadoH + 0.04 * S;
    const beltFB = makeRoundedBox(L.wallW + 0.16 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    const beltLR = makeRoundedBox(0.14 * S, 0.16 * S, L.wallD + 0.16 * S, 0.025 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const b = makeMesh(`timber_belt_${sz > 0 ? 'f' : 'b'}`, beltFB, matTimber);
        b.position.set(0, beltY, sz * (L.wallD * 0.5 + 0.02 * S));
        animGroup.add(b);
    }
    for (const sx of [-1, 1]) {
        const b = makeMesh(`timber_belt_${sx > 0 ? 'l' : 'r'}`, beltLR, matTimber);
        b.position.set(sx * (L.wallW * 0.5 + 0.02 * S), beltY, 0);
        animGroup.add(b);
    }
    beltFB.dispose();
    beltLR.dispose();

    // 3. Wide Siege-Bay Double Gate, Recessed Frame, Iron Straps & Awning
    const gateFrame = markNamedPart(makeMesh('workshop_siege_gate', makeRecessedPanel(L.gateW, L.gateH, 0.28 * S, 0.13 * S, 0.20 * S, 0.022 * S), matDarkTimber));
    gateFrame.position.set(L.gateX, wallBaseY + L.gateH * 0.5, L.wallD * 0.5 + 0.06 * S);
    animGroup.add(gateFrame);

    const leafW = (L.gateW - 0.28 * S) * 0.485;
    const leafH = L.gateH - 0.16 * S;
    const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.07 * S, 0.015 * S, 1, 2.5));
    const strapGeo = makeRoundedBox(leafW * 0.86, 0.08 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const ringGeo = makeRoundedBox(0.10 * S, 0.10 * S, 0.04 * S, 0.03 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const lx = L.gateX + sgn * (leafW * 0.5 + 0.015 * S);
        const leaf = makeMesh(`gate_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matTimber);
        leaf.position.set(lx, wallBaseY + leafH * 0.5 + 0.02 * S, L.wallD * 0.5 + 0.05 * S);
        animGroup.add(leaf);

        for (const sy of [0.46 * S, 1.38 * S]) {
            const strap = makeMesh(`gate_strap_${sgn > 0 ? 'l' : 'r'}_${sy > S ? 't' : 'b'}`, strapGeo, matIron);
            strap.position.set(lx, wallBaseY + sy, L.wallD * 0.5 + 0.095 * S);
            animGroup.add(strap);
        }
        const ring = makeMesh(`gate_ring_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
        ring.position.set(L.gateX + sgn * 0.14 * S, wallBaseY + 0.92 * S, L.wallD * 0.5 + 0.10 * S);
        animGroup.add(ring);
    }
    leafGeo.dispose();
    strapGeo.dispose();
    ringGeo.dispose();

    const lintelPlaque = makeMesh('gate_lintel_plaque', makeRoundedBox(0.56 * S, 0.52 * S, 0.10 * S, 0.02 * S, 1, 2.5), matDarkTimber);
    lintelPlaque.position.set(L.gateX, wallBaseY + L.gateH + 0.24 * S, L.wallD * 0.5 + 0.06 * S);
    animGroup.add(lintelPlaque);
    mountSurfaceDecal('workshop_heraldry_crest', lintelPlaque, crestMat, [0.44 * S, 0.44 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const awning = makeMesh('gate_porch_awning', makeRoundedBox(L.gateW + 0.42 * S, 0.13 * S, 0.68 * S, 0.03 * S, 2, 2.4), matRoof);
    awning.position.set(L.gateX, wallBaseY + L.gateH + 0.10 * S, L.wallD * 0.5 + 0.36 * S);
    awning.rotation.x = 0.26;
    animGroup.add(awning);
    for (const sgn of [-1, 1]) {
        const bx = L.gateX + sgn * (L.gateW * 0.48);
        makeStrutBetween(
            `awning_brace_${sgn > 0 ? 'l' : 'r'}`,
            [bx, wallBaseY + L.gateH - 0.38 * S, L.wallD * 0.5 + 0.02 * S],
            [bx, wallBaseY + L.gateH + 0.02 * S, L.wallD * 0.5 + 0.58 * S],
            0.05 * S, matDarkTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // 4. Roof Variants (Flared Timber-Slate Roof vs Fortified Stone Battlement)
    const roofGroup = makeGroup('workshop_roof_group');
    animGroup.add(roofGroup);
    let roofTopY = roofBaseY + L.pitchH + 0.16 * S;

    if (roofStyle === 'timber_slate') {
        const roofMesh = markNamedPart(makeMesh('workshop_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        roofGroup.add(roofMesh);

        const ridgeBeam = makeMesh('workshop_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matDarkTimber);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.07 * S, 0);
        roofGroup.add(ridgeBeam);

        const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.36 * S, 0.14 * S, 0.03 * S, 1, 2.4, 0.55));
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matIron);
            fin.position.set(sx * (L.roofW * 0.46), roofBaseY + L.pitchH + 0.28 * S, 0);
            roofGroup.add(fin);
        }
        finialGeo.dispose();

        const gHalfD = L.wallD * 0.47;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sx of [-1, 1]) {
            const g = makeMesh(`workshop_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
            g.position.set(sx * (L.wallW * 0.44), roofBaseY, 0);
            roofGroup.add(g);
        }
        gableGeo.dispose();

        const dormerBody = makeMesh('roof_dormer_body', makeRoundedBox(1.02 * S, 0.72 * S, 0.95 * S, 0.04 * S, 1, 2.5), matTimber);
        dormerBody.position.set(L.wallW * 0.22, roofBaseY + 0.78 * S, L.wallD * 0.30);
        const dormerCap = makeMesh('roof_dormer_cap', makeRoundedBox(1.22 * S, 0.14 * S, 1.12 * S, 0.03 * S, 1, 2.4), matRoof);
        dormerCap.position.set(L.wallW * 0.22, roofBaseY + 1.16 * S, L.wallD * 0.32);
        const dormerWin = makeMesh('roof_dormer_glow', makeRoundedBox(0.56 * S, 0.38 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
        dormerWin.position.set(L.wallW * 0.22, roofBaseY + 0.78 * S, L.wallD * 0.30 + 0.47 * S);
        roofGroup.add(dormerBody, dormerCap, dormerWin);
    } else {
        const deckH = 0.24 * S;
        const deckW = L.wallW + 0.28 * S;
        const deckD = L.wallD + 0.28 * S;
        const roofDeck = markNamedPart(makeMesh('fortified_roof_deck', makeRoundedBox(deckW, deckH, deckD, 0.05 * S, 2, 2.5), matDarkStone));
        roofDeck.position.set(0, roofBaseY + deckH * 0.5, 0);
        roofGroup.add(roofDeck);

        const paraH = 0.56 * S;
        const paraT = 0.26 * S;
        const paraY = roofBaseY + deckH + paraH * 0.5 - 0.02 * S;
        const pFB = makeRoundedBox(deckW - 0.04 * S, paraH, paraT, 0.03 * S, 1, 2.5);
        const pLR = makeRoundedBox(paraT, paraH, deckD - paraT * 2 - 0.02 * S, 0.03 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const p = makeMesh(`parapet_${sz > 0 ? 'f' : 'b'}`, pFB, matStone);
            p.position.set(0, paraY, sz * (deckD * 0.5 - paraT * 0.5));
            roofGroup.add(p);
        }
        for (const sx of [-1, 1]) {
            const p = makeMesh(`parapet_${sx > 0 ? 'l' : 'r'}`, pLR, matStone);
            p.position.set(sx * (deckW * 0.5 - paraT * 0.5), paraY, 0);
            roofGroup.add(p);
        }
        pFB.dispose();
        pLR.dispose();

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.30 * S, 0.03 * S, 1, 2.45));
        const merlonY = roofBaseY + deckH + paraH + 0.14 * S;
        const xSteps = 4;
        for (let i = 0; i < xSteps; i++) {
            const mx = -deckW * 0.42 + (i / (xSteps - 1)) * deckW * 0.84;
            for (const sz of [-1, 1]) {
                const m = makeMesh(`merlon_fb_${sz > 0 ? 'f' : 'b'}_${i}`, merlonGeo, matStone);
                m.position.set(mx, merlonY, sz * (deckD * 0.5 - paraT * 0.5));
                roofGroup.add(m);
            }
        }
        const zSteps = 3;
        for (let j = 0; j < zSteps; j++) {
            const mz = -deckD * 0.30 + (j / (zSteps - 1)) * deckD * 0.60;
            for (const sx of [-1, 1]) {
                const m = makeMesh(`merlon_lr_${sx > 0 ? 'l' : 'r'}_${j}`, merlonGeo, matStone);
                m.position.set(sx * (deckW * 0.5 - paraT * 0.5), merlonY, mz);
                m.rotation.y = Math.PI * 0.5;
                roofGroup.add(m);
            }
        }
        merlonGeo.dispose();

        const shelter = makeMesh('roof_watch_shelter', makeRoundedBox(1.48 * S, 0.96 * S, 1.24 * S, 0.05 * S, 2, 2.5), matTimber);
        shelter.position.set(-0.35 * S, roofBaseY + deckH + 0.46 * S, -0.25 * S);
        const shelterCap = makeMesh('roof_watch_cap', makeRoundedBox(1.74 * S, 0.18 * S, 1.48 * S, 0.04 * S, 2, 2.4), matRoof);
        shelterCap.position.set(-0.35 * S, roofBaseY + deckH + 1.00 * S, -0.25 * S);
        roofGroup.add(shelter, shelterCap);

        const brazierBowlGeo = makeRoundedBox(0.32 * S, 0.22 * S, 0.32 * S, 0.06 * S, 1, 2.4, 1.22);
        const brazierCoalGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 0.7 });
        for (const sx of [-1, 1]) {
            const bx = sx * (deckW * 0.44);
            const bz = deckD * 0.44;
            const bowl = makeMesh(`roof_brazier_${sx > 0 ? 'l' : 'r'}`, brazierBowlGeo, matIron);
            bowl.position.set(bx, merlonY + 0.24 * S, bz);
            const coal = makeMesh(`roof_brazier_coal_${sx > 0 ? 'l' : 'r'}`, brazierCoalGeo, matGlow, false);
            coal.position.set(bx, merlonY + 0.36 * S, bz);
            roofGroup.add(bowl, coal);
        }
        brazierBowlGeo.dispose();
        brazierCoalGeo.dispose();
        roofTopY = roofBaseY + deckH + 1.12 * S;
    }

    // 5. Recessed Workshop Windows (Front, Back, Sides)
    const winFrameGeo = makeRecessedPanel(0.78 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winBarGeo = makeRoundedBox(0.04 * S, 0.64 * S, 0.04 * S, 0.008 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.54 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const windowSpecs = [
        [1, L.wallW * 0.28, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -L.wallW * 0.24, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.24, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), -0.35 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of windowSpecs) {
        const wf = makeMesh(`workshop_win_frame_${wi}`, winFrameGeo, matDarkTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`workshop_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wb = makeMesh(`workshop_win_bar_${wi}`, winBarGeo, matIron);
        wb.position.set(wx + Math.sin(ry) * 0.06 * S, winY, wz + Math.cos(ry) * 0.06 * S);
        wb.rotation.set(0, ry, 0);
        wb.rotateX(tilt);
        const ws = makeMesh(`workshop_win_sill_${wi}`, sillGeo, matStone);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.43 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, wb, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winBarGeo.dispose();
    sillGeo.dispose();

    // 6. Courtyard Storytelling Props (Strictly Clamped Inside Plinth Bounds)
    const wheelSegs = lodSeg(14, 10);
    const wheelOuter = [];
    const wheelInner = [];
    for (let i = 0; i < wheelSegs; i++) {
        const a = (i / wheelSegs) * Math.PI * 2;
        wheelOuter.push([Math.cos(a) * rWheel, Math.sin(a) * rWheel]);
        wheelInner.push([Math.cos(a) * (rWheel * 0.76), Math.sin(a) * (rWheel * 0.76)]);
    }
    const wheelRimGeo = makeBeveledExtrude(wheelOuter, 0.11 * S, 0.015 * S, { axis: 'z', holes: [wheelInner] });
    const wheelGroup = makeGroup('spare_siege_wheel');
    const wheelX = Math.min(L.plinthW * 0.5 - 0.36 * S, L.wallW * 0.30);
    const wheelZ = L.wallD * 0.5 + 0.24 * S;
    wheelGroup.position.set(wheelX, L.plinthH + rWheel - 0.02 * S, wheelZ);
    wheelGroup.rotation.set(-0.22, -0.18, 0);
    animGroup.add(wheelGroup);

    wheelGroup.add(makeMesh('siege_wheel_rim', wheelRimGeo, matTimber));
    const hub = makeMesh('siege_wheel_hub', makeRoundedBox(0.18 * S, 0.18 * S, 0.18 * S, 0.06 * S, 1, 2.4), matIron);
    wheelGroup.add(hub);
    for (let sp = 0; sp < 4; sp++) {
        const a = (sp / 4) * Math.PI;
        makeStrutBetween(
            `siege_wheel_spoke_${sp}`,
            [-Math.cos(a) * rWheel * 0.84, -Math.sin(a) * rWheel * 0.84, 0],
            [Math.cos(a) * rWheel * 0.84, Math.sin(a) * rWheel * 0.84, 0],
            0.032 * S, matDarkTimber, { parent: wheelGroup, embed: 0.01 * S }
        );
    }

    // Stacked Ammo Boulders in Timber Crib (Front-Left -X, Clamped)
    const cribX = -Math.min(L.plinthW * 0.5 - 0.56 * S, L.wallW * 0.38);
    const cribZ = L.wallD * 0.5 + 0.40 * S;
    const cribBase = makeMesh('ammo_crib_frame', makeRoundedBox(0.84 * S, 0.14 * S, 0.64 * S, 0.025 * S, 1, 2.5), matDarkTimber);
    cribBase.position.set(cribX, L.plinthH + 0.06 * S, cribZ);
    animGroup.add(cribBase);

    const boulderGeo = makeFaceted(makeSmoothBlob(rBoulder, { wSeg: 8, hSeg: 6, amp: 0.14, seed: 17 }));
    const boulderOffsets = [[-0.20 * S, 0.24 * S, 0], [0.20 * S, 0.24 * S, 0.04 * S], [0, 0.52 * S, -0.02 * S]];
    for (const [bi, [bx, by, bz]] of boulderOffsets.entries()) {
        const b = makeMesh(`siege_ammo_boulder_${bi}`, boulderGeo, matStone);
        b.position.set(cribX + bx, L.plinthH + by, cribZ + bz);
        b.rotation.set(rand() * 0.5, rand() * 3.1, rand() * 0.5);
        animGroup.add(b);
    }
    boulderGeo.dispose();

    // Rear Stacked Timber Beam Rack (-Z Back-3/4 Storytelling)
    const rackZ = -(L.wallD * 0.5 + 0.34 * S);
    const logGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.62 * S, rLog * 2, rLog * 2, rLog * 0.72, 1, 2.4));
    for (const [li, [ly, lz]] of [[0.14 * S, -0.10 * S], [0.14 * S, 0.12 * S], [0.32 * S, 0.01 * S]].entries()) {
        const log = makeMesh(`rear_siege_log_${li}`, logGeo, matTimber);
        log.position.set(0, L.plinthH + ly, rackZ + lz);
        log.rotation.y = (rand() - 0.5) * 0.06;
        animGroup.add(log);
    }
    logGeo.dispose();
    for (const sx of [-0.62 * S, 0.62 * S]) {
        const rackPost = makeMesh(`rear_rack_post_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.44 * S, 0.46 * S, 0.02 * S, 1, 2.5), matDarkTimber);
        rackPost.position.set(sx, L.plinthH + 0.20 * S, rackZ);
        animGroup.add(rackPost);
    }

    // Skinned Workshop Guild Banner (Front-Left +X Corner)
    const bannerX = L.wallW * 0.46;
    const bannerTopY = wallBaseY + L.wallH - 0.32 * S;
    const bannerZ = L.wallD * 0.5 + 0.26 * S;
    makeStrutBetween('banner_arm_bracket', [bannerX, bannerTopY, L.wallD * 0.46], [bannerX, bannerTopY, bannerZ + 0.10 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    const bannerCross = makeMesh('banner_crossbar', makeRoundedBox(0.56 * S, 0.055 * S, 0.055 * S, 0.015 * S, 1, 2.4), matBrass);
    bannerCross.position.set(bannerX, bannerTopY, bannerZ);
    animGroup.add(bannerCross);

    const bannerGeo = makeSubdividedSheet(0.46 * S, 1.08 * S, 0.025 * S, {
        segX: 4, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.84, curveZ: 0.06 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
    });
    const bannerRig = bindAutoSkinByAxis('flag_workshop_banner', bannerGeo, matBanner, {
        boneCount: 3, bonePrefix: 'flag_banner', axis: 'y', invert: true, pinRoot: true, parent: animGroup
    });
    bannerRig.group.position.set(bannerX, bannerTopY - 0.01 * S, bannerZ);
    bannerRig.mesh.receiveShadow = false;

    // 7. Hero Asymmetric Forge Chimney, Anvil & Siege Hoist Crane (Structure Knob)
    let chimneyTopPos = [L.wallW * 0.34, roofTopY + 0.55 * S, -L.wallD * 0.20];
    if (hasCraneAndForge) {
        // Left-Side Stone Forge Chimney & Glowing Hearth (+X)
        const chimX = L.wallW * 0.44;
        const chimZ = -0.18 * S;
        const chimH = (roofStyle === 'timber_slate' ? L.wallH + L.pitchH + 0.42 * S : L.wallH + 1.65 * S);
        const chimney = markNamedPart(makeMesh('forge_chimney', makeRoundedBox(0.76 * S, chimH, 0.84 * S, 0.06 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('forge_chimney_cap', makeRoundedBox(0.92 * S, 0.18 * S, 0.98 * S, 0.04 * S, 2, 2.5), matDarkStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.05 * S, chimZ);
        animGroup.add(chimney, chimCap);
        chimneyTopPos = [chimX, wallBaseY + chimH + 0.16 * S, chimZ];

        const hearthBox = markNamedPart(makeMesh('forge_hearth_alcove', makeRecessedPanel(0.32 * S, 0.88 * S, 0.88 * S, 0.12 * S, 0.20 * S, 0.02 * S, { upAxis: '+x' }), matDarkStone));
        hearthBox.position.set(chimX + 0.38 * S, wallBaseY + 0.46 * S, chimZ);
        const hearthGlow = makeMesh('forge_hearth_embers', makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 0.65, scaleY: 0.58, scaleZ: 1.25 }), matGlow, false);
        hearthGlow.position.set(chimX + 0.40 * S, wallBaseY + 0.34 * S, chimZ);
        animGroup.add(hearthBox, hearthGlow);
        for (const gz of [-0.18 * S, 0, 0.18 * S]) {
            makeStrutBetween(`hearth_grate_${gz.toFixed(2)}`, [chimX + 0.50 * S, wallBaseY + 0.14 * S, chimZ + gz], [chimX + 0.50 * S, wallBaseY + 0.76 * S, chimZ + gz], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        // Blacksmith Anvil on Timber Stump (Clamped inside +X Plinth)
        const anvilX = Math.min(L.plinthW * 0.5 - 0.32 * S, chimX + 0.54 * S);
        const anvilZ = chimZ + 0.86 * S;
        const stump = makeMesh('forge_anvil_stump', makeRoundedBox(0.38 * S, 0.42 * S, 0.38 * S, 0.09 * S, 1, 2.4, 0.92), matDarkTimber);
        stump.position.set(anvilX, L.plinthH + 0.20 * S, anvilZ);
        const anvilBody = markNamedPart(makeMesh('forge_anvil', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.52 * S, 0.03 * S, 1, 2.5, 1.15)), matIron));
        anvilBody.position.set(anvilX, L.plinthH + 0.50 * S, anvilZ);
        animGroup.add(stump, anvilBody);

        // Right-Side Siege Hoist Crane & Winch (-X, Strictly Clamped Inside Plinth)
        const craneX = -Math.min(L.plinthW * 0.5 - 0.44 * S, L.wallW * 0.5 + 0.30 * S);
        const craneZ = 0.62 * S;
        const mastH = 3.25 * S;
        const craneBase = makeMesh('crane_stone_socket', makeRoundedBox(0.56 * S, 0.34 * S, 0.56 * S, 0.05 * S, 2, 2.5, 0.90), matDarkStone);
        craneBase.position.set(craneX, L.plinthH + 0.16 * S, craneZ);
        const craneMast = markNamedPart(makeMesh('crane_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, mastH, 0.24 * S, 0.03 * S, 1, 2.5)), matDarkTimber));
        craneMast.position.set(craneX, L.plinthH + mastH * 0.5 + 0.10 * S, craneZ);
        animGroup.add(craneBase, craneMast);

        const boomTip = [craneX, L.plinthH + mastH + 0.45 * S, craneZ + 1.05 * S];
        const mastTop = [craneX, L.plinthH + mastH - 0.10 * S, craneZ];
        const mastMid = [craneX, L.plinthH + mastH - 0.95 * S, craneZ];
        makeStrutBetween('crane_jib_boom', mastMid, boomTip, 0.085 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('crane_tie_rod', mastTop, boomTip, 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('crane_wall_brace', [craneX, L.plinthH + 1.85 * S, craneZ], [-L.wallW * 0.46, L.plinthH + 1.85 * S, craneZ], 0.065 * S, matDarkTimber, { parent: animGroup, embed: 0.04 * S });

        const winchDrum = makeMesh('crane_winch_drum', makeRoundedBox(0.42 * S, 0.26 * S, 0.26 * S, 0.07 * S, 1, 2.4), matIron);
        winchDrum.position.set(craneX, L.plinthH + 1.08 * S, craneZ + 0.16 * S);
        const pulley = makeMesh('crane_pulley_wheel', makeRoundedBox(0.10 * S, 0.24 * S, 0.24 * S, 0.08 * S, 1, 2.4), matBrass);
        pulley.position.set(boomTip[0], boomTip[1] - 0.14 * S, boomTip[2]);
        animGroup.add(winchDrum, pulley);

        const payloadY = L.plinthH + 1.15 * S;
        makeStrutBetween('crane_hoist_chain', [boomTip[0], boomTip[1] - 0.18 * S, boomTip[2]], [boomTip[0], payloadY + 0.24 * S, boomTip[2]], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const payloadStone = markNamedPart(makeMesh('crane_counterweight_block', makeFaceted(makeRoundedBox(0.48 * S, 0.48 * S, 0.48 * S, 0.07 * S, 1, 2.35)), matStone));
        payloadStone.position.set(boomTip[0], payloadY, boomTip[2]);
        const payloadBand = makeMesh('crane_payload_harness', makeRoundedBox(0.52 * S, 0.12 * S, 0.52 * S, 0.02 * S, 1, 2.5), matIron);
        payloadBand.position.set(boomTip[0], payloadY, boomTip[2]);
        animGroup.add(payloadStone, payloadBand);

        // Hanging Guild Signboard (Front-Right +X)
        const signX = L.wallW * 0.28;
        const signTopY = wallBaseY + 2.24 * S;
        const signZ = L.wallD * 0.5 + 0.46 * S;
        makeStrutBetween('sign_wall_bracket', [signX, signTopY, L.wallD * 0.48], [signX, signTopY, signZ + 0.26 * S], 0.03 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('workshop_sign_board', makeRoundedBox(0.10 * S, 0.48 * S, 0.64 * S, 0.02 * S, 2, 2.5), matDarkTimber));
        signBoard.position.set(signX, signTopY - 0.44 * S, signZ);
        animGroup.add(signBoard);
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, signTopY, signZ + dz], [signX, signTopY - 0.20 * S, signZ + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        mountSurfaceDecal('workshop_sign_face_l', signBoard, signMat, [0.56 * S, 0.40 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('workshop_sign_face_r', signBoard, signMat, [0.56 * S, 0.40 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.gateX, L.plinthH, L.wallD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.28, wallBaseY + 1.15 * S, L.wallD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    if (hasCraneAndForge) {
        addSocket('vfx_exhaust', animGroup, chimneyTopPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    addAutoCollider([plinth, wallMesh, stoneDado], { name: 'col_workshop_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofGroup, { name: 'col_workshop_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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