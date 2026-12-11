// Asset: medieval_blacksmith_shop | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'medieval_blacksmith_shop',
    name: 'Medieval Blacksmith Shop',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'forge_hearth', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'blacksmith', 'forge', 'smithy', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_oak', options: ['iron_oak', 'ember_slate', 'royal_armory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.4, step: 0.2 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_gabled', options: ['flared_gabled', 'steep_forge'] },
        hasForgeYard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Oak Smithy', values: { colorway: 'iron_oak', accentColor: '', footprintWidth: 4.6, roofStyle: 'flared_gabled', hasForgeYard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Village Forge Hut', values: { colorway: 'iron_oak', accentColor: '', footprintWidth: 4.0, roofStyle: 'flared_gabled', hasForgeYard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Master Armory', values: { colorway: 'royal_armory', accentColor: '', footprintWidth: 5.4, roofStyle: 'steep_forge', hasForgeYard: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ember Forge', values: { colorway: 'ember_slate', accentColor: '#FF7A1A', footprintWidth: 4.8, roofStyle: 'flared_gabled', hasForgeYard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Steep Slate Workshop', values: { colorway: 'ember_slate', accentColor: '#FF9E2C', footprintWidth: 5.0, roofStyle: 'steep_forge', hasForgeYard: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_anvil_and_forge', 'blacksmith_bellows_rack', 'medieval_iron_broadsword', 'medieval_stone_well'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_oak', 'ember_slate', 'royal_armory'], 'iron_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.4, 4.6);
    const roofStyle = pick(options.roofStyle, ['flared_gabled', 'steep_forge'], 'flared_gabled');
    const hasForgeYard = options.hasForgeYard !== undefined ? Boolean(options.hasForgeYard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasForgeYard, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_oak: { plaster: '#EAE0CE', timber: '#6B4423', darkWood: '#4C2E17', stone: '#767E8A', roof: '#3E4C5E', glow: '#FF962E', ember: '#FF5A1F' },
        ember_slate: { plaster: '#DDD4C6', timber: '#543520', darkWood: '#3A2315', stone: '#636A75', roof: '#4D3B44', glow: '#FF8A24', ember: '#FF4514' },
        royal_armory: { plaster: '#F0E8DA', timber: '#633D22', darkWood: '#462A16', stone: '#7E8592', roof: '#2F4D73', glow: '#FFB43B', ember: '#FF6A1A' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_oak;
    const glowHex = resolveHex(accentColor, pal.glow);
    const emberHex = resolveHex(accentColor, pal.ember);
    const isSteep = roofStyle === 'steep_forge';

    const L = strictLayout({
        S,
        wallTaper: roleProfile.wallTaper || 0.93,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.26 * S,
        plinthD: 4.95 * S,
        hallX: hasForgeYard ? -0.38 * S : -0.18 * S,
        wallW: (footprintWidth - 0.72) * S,
        wallH: 2.55 * S,
        wallD: 3.25 * S,
        roofW: (footprintWidth + 0.16) * S,
        roofD: 4.10 * S,
        pitchH: (isSteep ? 2.28 : 1.82) * S,
        roofThick: 0.17 * S,
        roofSag: (isSteep ? 0.08 : 0.12) * S
    });

    const matPlaster = makeMat('mat_smithy_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_smithy_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matDarkWood = makeMat('mat_smithy_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02 });
    const matStone = makeMat('mat_smithy_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matRoof = makeMat('mat_smithy_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matIron = makeMat('mat_smithy_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_smithy_steel', 'metal_hardware', { color: '#B4C0CC', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_smithy_brass', 'secondary_trim', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matCoal = makeMat('mat_smithy_coal', 'stone_mineral', { color: '#282C33', roughness: 0.90, metalness: 0.04 });
    const matWater = makeMat('mat_smithy_water', 'glass_clear', { color: '#2D6B8E', roughness: 0.12, metalness: 0.14 });
    const matGrass = makeMat('mat_smithy_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matWindowGlow = makeMat('mat_smithy_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matEmberGlow = makeMat('mat_smithy_ember_glow', 'emissive_core', {
        color: emberHex, roughness: 0.34, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.75 : 0.65,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.65,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_oak;
        const g = rHex(applied.accentColor, p.glow);
        const e = rHex(applied.accentColor, p.ember);
        if (matByName.mat_smithy_plaster) matByName.mat_smithy_plaster.color.set(p.plaster);
        if (matByName.mat_smithy_timber) matByName.mat_smithy_timber.color.set(p.timber);
        if (matByName.mat_smithy_dark_wood) matByName.mat_smithy_dark_wood.color.set(p.darkWood);
        if (matByName.mat_smithy_stone) matByName.mat_smithy_stone.color.set(p.stone);
        if (matByName.mat_smithy_roof) matByName.mat_smithy_roof.color.set(p.roof);
        if (matByName.mat_smithy_window_glow) {
            matByName.mat_smithy_window_glow.color.set(g);
            setDayEmissive(matByName.mat_smithy_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_smithy_window_glow, g, 1.50);
        }
        if (matByName.mat_smithy_ember_glow) {
            matByName.mat_smithy_ember_glow.color.set(e);
            setDayEmissive(matByName.mat_smithy_ember_glow, e, 0.65);
            setNightEmissive(matByName.mat_smithy_ember_glow, e, 1.75);
        }
    });

    // 1. Grounded Miniature Diorama Plinth & Cobble Forecourt
    const plinth = markNamedPart(makeMesh('smithy_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const yardPad = makeMesh('smithy_forecourt_pad', makeRoundedBox(L.plinthW - 0.36 * S, 0.04 * S, L.plinthD - 0.36 * S, 0.02 * S, 1, 2.5), matCoal);
    yardPad.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(yardPad);

    // 2. Main Smithy Hall (Tapered Half-Timber & Stone Dado)
    const wallBaseY = L.plinthH - 0.015 * S;
    const wallMesh = markNamedPart(makeMesh('smithy_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(L.hallX, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.72 * S;
    const stoneDado = markNamedPart(makeMesh('smithy_stone_dado', makeRoundedBox(L.wallW + 0.09 * S, dadoH, L.wallD + 0.09 * S, 0.05 * S, 2, 2.5, 0.97), matStone));
    stoneDado.position.set(L.hallX, wallBaseY + dadoH * 0.5 - 0.006 * S, 0);
    animGroup.add(stoneDado);

    const beltBeam = makeMesh('smithy_belt_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.14 * S, 0.16 * S, L.wallD + 0.14 * S, 0.03 * S, 1, 2.5)), matTimber);
    beltBeam.position.set(L.hallX, wallBaseY + dadoH + 0.04 * S, 0);
    animGroup.add(beltBeam);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`smithy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(L.hallX + sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    // Corner Stone Quoins (Chunky Vinyl-Chibi Framing)
    const quoinGeo = makeRoundedBox(0.28 * S, 0.22 * S, 0.28 * S, 0.035 * S, 1, 2.45);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            for (let qi = 0; qi < 2; qi++) {
                const q = makeMesh(`smithy_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi}`, quoinGeo, matStone);
                q.position.set(L.hallX + sx * (L.wallW * 0.49), wallBaseY + 0.22 * S + qi * 0.34 * S, sz * (L.wallD * 0.49));
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    // Rear & Left Half-Timber Cross-Braces (Back-3/4 Detail)
    const backWallZ = -(L.wallD * 0.48);
    makeStrutBetween('back_brace_l', [L.hallX - L.wallW * 0.45, wallBaseY + dadoH + 0.08 * S, backWallZ], [L.hallX - L.wallW * 0.12, wallBaseY + L.wallH - 0.14 * S, backWallZ], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('back_brace_r', [L.hallX + L.wallW * 0.45, wallBaseY + dadoH + 0.08 * S, backWallZ], [L.hallX + L.wallW * 0.12, wallBaseY + L.wallH - 0.14 * S, backWallZ], 0.055 * S, matTimber, { parent: animGroup, embed: 0.03 * S });

    // 3. Flared Gable Roof (ridgeAxis: 'x') + Matching Gable Walls + Optional Steep Vent Dormer
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('smithy_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(L.hallX, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('smithy_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.24 * S, 0.26 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(L.hallX, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const ironBracketGeo = makeRoundedBox(0.12 * S, 0.28 * S, 0.30 * S, 0.02 * S, 1, 2.5);
    for (const bx of [-L.roofW * 0.34, 0, L.roofW * 0.34]) {
        const br = makeMesh(`ridge_iron_strap_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`, ironBracketGeo, matIron);
        br.position.set(L.hallX + bx, roofBaseY + L.pitchH + 0.06 * S, 0);
        animGroup.add(br);
    }
    ironBracketGeo.dispose();

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.035 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`smithy_gable_${sgn > 0 ? 'r' : 'l'}`, gableGeo, matPlaster);
        g.position.set(L.hallX + sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    if (isSteep) {
        const dormZ = L.roofD * 0.22;
        const dormSurfY = roofBaseY + evalFlaredRoofY(0, dormZ, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
        const dormBody = markNamedPart(makeMesh('smithy_roof_dormer', makeRoundedBox(0.96 * S, 0.78 * S, 0.88 * S, 0.04 * S, 2, 2.5), matTimber));
        dormBody.position.set(L.hallX, dormSurfY + 0.14 * S, dormZ - 0.14 * S);
        const dormCap = makeMesh('smithy_dormer_roof', makeRoundedBox(1.16 * S, 0.16 * S, 1.08 * S, 0.04 * S, 2, 2.45), matRoof);
        dormCap.position.set(L.hallX, dormSurfY + 0.56 * S, dormZ - 0.08 * S);
        dormCap.rotation.x = 0.18;
        const dormLouver = makeMesh('smithy_dormer_vent', makeRecessedPanel(0.68 * S, 0.44 * S, 0.12 * S, 0.07 * S, 0.07 * S, 0.015 * S), matIron);
        dormLouver.position.set(L.hallX, dormSurfY + 0.20 * S, dormZ + 0.30 * S);
        animGroup.add(dormBody, dormCap, dormLouver);
    }

    // 4. Front Recessed Smithy Door, Porch Awning & Heraldic Lintel Plaque
    const doorX = L.hallX - 0.42 * S;
    const doorZ = L.wallD * 0.5 + 0.05 * S;
    const doorFrame = markNamedPart(makeMesh('smithy_front_door', makeRecessedPanel(1.12 * S, 1.78 * S, 0.26 * S, 0.11 * S, 0.18 * S, 0.02 * S), matDarkWood));
    doorFrame.position.set(doorX, wallBaseY + 0.89 * S, doorZ);
    animGroup.add(doorFrame);

    const hingeGeo = makeRoundedBox(0.56 * S, 0.07 * S, 0.04 * S, 0.012 * S, 1, 2.5);
    for (const hy of [wallBaseY + 0.52 * S, wallBaseY + 1.26 * S]) {
        const hStrap = makeMesh(`door_hinge_${hy > wallBaseY + 0.9 * S ? 'top' : 'bot'}`, hingeGeo, matIron);
        hStrap.position.set(doorX - 0.14 * S, hy, doorZ + 0.02 * S);
        animGroup.add(hStrap);
    }
    hingeGeo.dispose();

    const doorRing = makeMesh('door_handle_ring', makeRoundedBox(0.11 * S, 0.14 * S, 0.06 * S, 0.03 * S, 1, 2.4), matBrass);
    doorRing.position.set(doorX + 0.28 * S, wallBaseY + 0.92 * S, doorZ + 0.04 * S);
    animGroup.add(doorRing);

    const doorStep = makeMesh('smithy_door_step', makeRoundedBox(1.36 * S, 0.11 * S, 0.46 * S, 0.03 * S, 2, 2.5), matStone);
    doorStep.position.set(doorX, L.plinthH + 0.055 * S, doorZ + 0.22 * S);
    animGroup.add(doorStep);

    const porchRoof = makeMesh('smithy_porch_awning', makeRoundedBox(1.56 * S, 0.13 * S, 0.78 * S, 0.035 * S, 2, 2.4), matRoof);
    porchRoof.position.set(doorX, wallBaseY + 1.96 * S, doorZ + 0.34 * S);
    porchRoof.rotation.x = 0.28;
    animGroup.add(porchRoof);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`porch_brace_${sgn > 0 ? 'l' : 'r'}`, [doorX + sgn * 0.58 * S, wallBaseY + 1.42 * S, L.wallD * 0.48], [doorX + sgn * 0.58 * S, wallBaseY + 1.88 * S, doorZ + 0.58 * S], 0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const lintelPlaque = makeMesh('smithy_lintel_plaque', makeRoundedBox(0.56 * S, 0.56 * S, 0.08 * S, 0.02 * S, 1, 2.5), matTimber);
    lintelPlaque.position.set(doorX, wallBaseY + 2.24 * S, L.wallD * 0.49 + 0.04 * S);
    animGroup.add(lintelPlaque);

    const crestDecalMat = makeCanvasDecal('mat_smithy_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.darkWood, primaryColor: '#E5B44C', accentColor: pal.roof });
        ctx2d.fillStyle = '#2B303A';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.44);
        ctx2d.lineTo(w * 0.78, h * 0.44);
        ctx2d.lineTo(w * 0.68, h * 0.58);
        ctx2d.lineTo(w * 0.62, h * 0.74);
        ctx2d.lineTo(w * 0.36, h * 0.74);
        ctx2d.lineTo(w * 0.40, h * 0.58);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#F5D576';
        ctx2d.lineWidth = w * 0.025;
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('smithy_lintel_crest', lintelPlaque, crestDecalMat, [0.46 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup });

    // 5. Recessed Glowing Windows (Front, Back & Left Wall — 4-View Polish)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.88 * S, 0.20 * S, 0.085 * S, 0.11 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.62 * S, 0.66 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const mullionVGeo = makeRoundedBox(0.05 * S, 0.68 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(0.64 * S, 0.05 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    const sillGeo = makeRoundedBox(0.98 * S, 0.10 * S, 0.25 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.54 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const windowSpecs = [
        [1, L.hallX + L.wallW * 0.24, L.wallD * 0.5 * taperAtWin + 0.05 * S, 0, -slopeZ],
        [2, L.hallX, -(L.wallD * 0.5 * taperAtWin + 0.05 * S), Math.PI, -slopeZ],
        [3, L.hallX - (L.wallW * 0.5 * taperAtWin + 0.05 * S), 0.06 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of windowSpecs) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`smithy_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`smithy_win_glass_${wi}`, winGlassGeo, matWindowGlow, false);
        wg.position.set(wx + nx * 0.015 * S, winY, wz + nz * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`smithy_win_mul_v_${wi}`, mullionVGeo, matIron);
        mv.position.set(wx + nx * 0.052 * S, winY, wz + nz * 0.052 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`smithy_win_mul_h_${wi}`, mullionHGeo, matIron);
        mh.position.set(wx + nx * 0.062 * S, winY, wz + nz * 0.062 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`smithy_win_sill_${wi}`, sillGeo, matStone);
        ws.position.set(wx + nx * 0.05 * S, winY - 0.46 * S, wz + nz * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose(); sillGeo.dispose();

    // Rear Stacked Firewood Rack (Back-3/4 Polish)
    const woodRackZ = -(L.wallD * 0.5 + 0.24 * S);
    const woodShelf = makeMesh('rear_firewood_frame', makeRoundedBox(1.18 * S, 0.08 * S, 0.36 * S, 0.02 * S, 1, 2.5), matTimber);
    woodShelf.position.set(L.hallX - 0.52 * S, L.plinthH + 0.05 * S, woodRackZ);
    animGroup.add(woodShelf);
    const logGeo = makeLatheProfile([[0, -0.17 * S], [0.065 * S, -0.16 * S], [0.068 * S, 0.16 * S], [0, 0.17 * S]], 8);
    logGeo.rotateX(Math.PI * 0.5);
    for (let li = 0; li < 4; li++) {
        const lg = makeMesh(`rear_firewood_log_${li}`, logGeo, li % 2 === 0 ? matTimber : matDarkWood);
        lg.position.set(L.hallX - 0.84 * S + li * 0.21 * S, L.plinthH + 0.15 * S, woodRackZ);
        animGroup.add(lg);
    }
    logGeo.dispose();

    // 6. Massive Tapered Stone Forge Chimney (Always Present Hero Asymmetric Anchor)
    const rightWallX = L.hallX + L.wallW * 0.5;
    const chimX = rightWallX + 0.32 * S;
    const chimZ = -0.18 * S;
    const chimH = L.wallH + L.pitchH + 0.68 * S;
    const chimney = markNamedPart(makeMesh('smithy_forge_chimney', makeRoundedBox(0.84 * S, chimH, 0.88 * S, 0.06 * S, 2, 2.45, 0.78), matStone));
    chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
    const chimCollar = makeMesh('smithy_chimney_collar', makeRoundedBox(0.86 * S, 0.16 * S, 0.90 * S, 0.04 * S, 2, 2.5), matStone);
    chimCollar.position.set(chimX, wallBaseY + chimH - 0.04 * S, chimZ);
    const chimFlue = makeMesh('smithy_chimney_flue', makeRoundedBox(0.56 * S, 0.24 * S, 0.58 * S, 0.03 * S, 1, 2.5), matIron);
    chimFlue.position.set(chimX, wallBaseY + chimH + 0.12 * S, chimZ);
    const chimGlow = makeMesh('smithy_chimney_ember_core', makeRoundedBox(0.38 * S, 0.06 * S, 0.40 * S, 0.02 * S, 1, 2.4), matEmberGlow, false);
    chimGlow.position.set(chimX, wallBaseY + chimH + 0.22 * S, chimZ);
    animGroup.add(chimney, chimCollar, chimFlue, chimGlow);

    // 7. Open-Air Covered Forge Yard (Anvil, Glowing Hearth, Quench Barrel, Hanging Anvil Sign & Weapon Rack)
    const forgeYardMeshes = [];
    if (hasForgeYard) {
        const yardCenterX = rightWallX + 0.66 * S;
        const outerPostX = rightWallX + 1.20 * S;
        const leanTopY = wallBaseY + 2.34 * S;
        const leanLowY = wallBaseY + 1.88 * S;

        // Lean-To Awning Roof & Grounded Oak Support Posts
        const leanRoof = markNamedPart(makeMesh('forge_leanto_roof', makeRoundedBox(1.48 * S, 0.15 * S, 2.92 * S, 0.04 * S, 2, 2.45), matRoof));
        leanRoof.position.set(yardCenterX, (leanTopY + leanLowY) * 0.5, 0.06 * S);
        leanRoof.rotation.z = -0.32;
        animGroup.add(leanRoof);
        forgeYardMeshes.push(leanRoof);

        const yardPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, leanLowY - L.plinthH + 0.14 * S, 0.18 * S, 0.03 * S, 1, 2.5));
        for (const pz of [-1.18 * S, 1.28 * S]) {
            const yp = makeMesh(`forge_post_${pz > 0 ? 'f' : 'b'}`, yardPostGeo, matTimber);
            yp.position.set(outerPostX, L.plinthH + (leanLowY - L.plinthH + 0.14 * S) * 0.5 - 0.02 * S, pz);
            animGroup.add(yp);
            forgeYardMeshes.push(yp);
            makeStrutBetween(`forge_knee_brace_${pz > 0 ? 'f' : 'b'}`, [outerPostX, leanLowY - 0.42 * S, pz], [outerPostX - 0.36 * S, leanLowY + 0.04 * S, pz], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }
        yardPostGeo.dispose();

        // Stone Forge Hearth, Iron Grate Frame, Glowing Embers & Riveted Smoke Hood
        const hearthX = rightWallX + 0.48 * S;
        const hearthZ = 0.22 * S;
        const hearthBase = markNamedPart(makeMesh('forge_hearth_base', makeRoundedBox(0.92 * S, 0.84 * S, 0.98 * S, 0.05 * S, 2, 2.45), matStone));
        hearthBase.position.set(hearthX, L.plinthH + 0.40 * S, hearthZ);
        const hearthCurb = makeMesh('forge_hearth_curb', makeRecessedPanel(0.86 * S, 0.86 * S, 0.14 * S, 0.11 * S, 0.09 * S, 0.02 * S, { upAxis: '+y' }), matIron);
        hearthCurb.position.set(hearthX, L.plinthH + 0.86 * S, hearthZ);
        const emberBed = markNamedPart(makeMesh('forge_ember_bed', makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.48, scaleZ: 1.15 }), matEmberGlow, false));
        emberBed.position.set(hearthX, L.plinthH + 0.89 * S, hearthZ);
        const smokeHood = markNamedPart(makeMesh('forge_smoke_hood', makeRoundedBox(0.88 * S, 0.62 * S, 0.92 * S, 0.05 * S, 2, 2.5, 0.56), matIron));
        smokeHood.position.set(hearthX - 0.04 * S, L.plinthH + 1.56 * S, hearthZ - 0.04 * S);
        animGroup.add(hearthBase, hearthCurb, emberBed, smokeHood);
        forgeYardMeshes.push(hearthBase, smokeHood);

        for (const gz of [-0.14 * S, 0, 0.14 * S]) {
            makeStrutBetween(`hearth_grate_${gz === 0 ? 'c' : gz > 0 ? 'f' : 'b'}`, [hearthX - 0.34 * S, L.plinthH + 0.92 * S, hearthZ + gz], [hearthX + 0.34 * S, L.plinthH + 0.92 * S, hearthZ + gz], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        makeStrutBetween('hood_flue_duct', [hearthX - 0.04 * S, L.plinthH + 1.82 * S, hearthZ - 0.04 * S], [chimX, L.plinthH + 2.02 * S, chimZ], 0.16 * S, matIron, { parent: animGroup, embed: 0.06 * S });

        // Hero Blacksmith Anvil on Oak Stump + Forging Hammer
        const anvilX = rightWallX + 0.64 * S;
        const anvilZ = 1.24 * S;
        const rStump = 0.25 * S;
        const stumpH = 0.56 * S;
        const stumpGeo = makeLatheProfile([[0, 0], [rStump * 1.12, 0], [rStump * 1.02, stumpH * 0.35], [rStump * 0.98, stumpH], [0, stumpH]], 12);
        const stumpMesh = markNamedPart(makeMesh('forge_anvil_stump', stumpGeo, matTimber));
        stumpMesh.position.set(anvilX, L.plinthH - 0.01 * S, anvilZ);
        const stumpBand = makeMesh('forge_stump_band', makeLatheProfile([[0, 0], [rStump * 1.04, 0], [rStump * 1.04, 0.07 * S], [0, 0.07 * S]], 12), matIron);
        stumpBand.position.set(anvilX, L.plinthH + stumpH * 0.68, anvilZ);
        const anvilBase = makeMesh('forge_anvil_foot', makeRoundedBox(0.36 * S, 0.11 * S, 0.26 * S, 0.02 * S, 1, 2.5), matIron);
        anvilBase.position.set(anvilX, L.plinthH + stumpH + 0.04 * S, anvilZ);
        const anvilWaist = makeMesh('forge_anvil_waist', makeRoundedBox(0.24 * S, 0.14 * S, 0.18 * S, 0.02 * S, 1, 2.5), matIron);
        anvilWaist.position.set(anvilX, L.plinthH + stumpH + 0.15 * S, anvilZ);
        const anvilFace = markNamedPart(makeMesh('forge_anvil_face', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.13 * S, 0.22 * S, 0.025 * S, 2, 2.5)), matSteel));
        anvilFace.position.set(anvilX, L.plinthH + stumpH + 0.26 * S, anvilZ);
        const hornGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.055 * S, 0.12 * S], [0.015 * S, 0.24 * S], [0, 0.26 * S]], 10);
        hornGeo.rotateZ(-Math.PI * 0.5);
        const anvilHorn = makeMesh('forge_anvil_horn', hornGeo, matSteel);
        anvilHorn.position.set(anvilX + 0.21 * S, L.plinthH + stumpH + 0.27 * S, anvilZ);
        const hammerHandle = makeMesh('forge_hammer_handle', makeRoundedBox(0.28 * S, 0.036 * S, 0.04 * S, 0.01 * S, 1, 2.5), matDarkWood);
        hammerHandle.position.set(anvilX - 0.04 * S, L.plinthH + stumpH + 0.345 * S, anvilZ + 0.02 * S);
        hammerHandle.rotation.y = 0.35;
        const hammerHead = makeMesh('forge_hammer_head', makeRoundedBox(0.08 * S, 0.075 * S, 0.14 * S, 0.015 * S, 1, 2.5), matIron);
        hammerHead.position.set(anvilX + 0.07 * S, L.plinthH + stumpH + 0.355 * S, anvilZ - 0.02 * S);
        hammerHead.rotation.y = 0.35;
        animGroup.add(stumpMesh, stumpBand, anvilBase, anvilWaist, anvilFace, anvilHorn, hammerHandle, hammerHead);
        forgeYardMeshes.push(stumpMesh, anvilFace);

        // Coopered Water Quench Barrel
        const barrelX = rightWallX + 0.92 * S;
        const barrelZ = -0.92 * S;
        const rBarrel = 0.25 * S;
        const barrelH = 0.64 * S;
        const barrelGeo = makeLatheProfile([[0, 0], [rBarrel * 0.88, 0], [rBarrel * 1.04, barrelH * 0.5], [rBarrel * 0.90, barrelH], [0, barrelH]], 12);
        const barrelMesh = markNamedPart(makeMesh('forge_quench_barrel', barrelGeo, matTimber));
        barrelMesh.position.set(barrelX, L.plinthH - 0.01 * S, barrelZ);
        const waterDisk = makeMesh('forge_quench_water', makeLatheProfile([[0, 0], [rBarrel * 0.82, 0], [rBarrel * 0.82, 0.03 * S], [0, 0.03 * S]], 12), matWater, false);
        waterDisk.position.set(barrelX, L.plinthH + barrelH - 0.015 * S, barrelZ);
        animGroup.add(barrelMesh, waterDisk);
        for (const hy of [0.16 * S, 0.48 * S]) {
            const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, makeLatheProfile([[0, 0], [rBarrel * 1.04, 0], [rBarrel * 1.04, 0.05 * S], [0, 0.05 * S]], 12), matIron);
            hoop.position.set(barrelX, L.plinthH + hy, barrelZ);
            animGroup.add(hoop);
        }

        // Hanging Wrought-Iron Anvil Signboard (Physically Bridged with Twin Iron Chains)
        const signX = L.hallX - L.wallW * 0.48;
        const signZ = L.wallD * 0.5 + 0.34 * S;
        makeStrutBetween('sign_bracket_arm', [signX, wallBaseY + 2.22 * S, L.wallD * 0.46], [signX, wallBaseY + 2.22 * S, signZ + 0.44 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('sign_bracket_strut', [signX, wallBaseY + 1.88 * S, L.wallD * 0.46], [signX, wallBaseY + 2.22 * S, signZ + 0.14 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('smithy_hanging_sign', makeRoundedBox(0.10 * S, 0.50 * S, 0.64 * S, 0.02 * S, 2, 2.5), matDarkWood));
        signBoard.position.set(signX, wallBaseY + 1.76 * S, signZ + 0.14 * S);
        animGroup.add(signBoard);
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.22 * S, signZ + 0.14 * S + dz], [signX, wallBaseY + 1.98 * S, signZ + 0.14 * S + dz], 0.013 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        const signDecalMat = makeCanvasDecal('mat_smithy_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.darkWood;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = w * 0.04;
            ctx2d.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
            ctx2d.fillStyle = '#F2C14E';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.20, h * 0.36);
            ctx2d.lineTo(w * 0.82, h * 0.36);
            ctx2d.lineTo(w * 0.70, h * 0.54);
            ctx2d.lineTo(w * 0.66, h * 0.74);
            ctx2d.lineTo(w * 0.34, h * 0.74);
            ctx2d.lineTo(w * 0.38, h * 0.54);
            ctx2d.closePath();
            ctx2d.fill();
        }, { width: 512, height: 512, roughness: 0.38, metalness: 0.18 });
        mountSurfaceDecal('smithy_sign_face_r', signBoard, signDecalMat, [0.52 * S, 0.38 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup });
        mountSurfaceDecal('smithy_sign_face_l', signBoard, signDecalMat, [0.52 * S, 0.38 * S], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup });

        // Front Weapon Display Rack
        const rackX = L.hallX + L.wallW * 0.25;
        const rackZ = L.wallD * 0.5 + 0.26 * S;
        const rackBase = makeMesh('smithy_weapon_rack_base', makeRoundedBox(0.84 * S, 0.10 * S, 0.30 * S, 0.02 * S, 1, 2.5), matTimber);
        rackBase.position.set(rackX, L.plinthH + 0.05 * S, rackZ);
        const rackBar = makeMesh('smithy_weapon_rack_bar', makeRoundedBox(0.84 * S, 0.07 * S, 0.07 * S, 0.015 * S, 1, 2.5), matTimber);
        rackBar.position.set(rackX, L.plinthH + 0.72 * S, rackZ - 0.06 * S);
        animGroup.add(rackBase, rackBar);
        for (const sx of [-0.34 * S, 0.34 * S]) {
            makeStrutBetween(`rack_leg_${sx > 0 ? 'l' : 'r'}`, [rackX + sx, L.plinthH + 0.06 * S, rackZ], [rackX + sx, L.plinthH + 0.76 * S, rackZ - 0.06 * S], 0.032 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
        }
        for (const [si, sx] of [-0.14 * S, 0.14 * S].entries()) {
            const blade = makeMesh(`rack_sword_blade_${si}`, makeRoundedBox(0.065 * S, 0.76 * S, 0.022 * S, 0.008 * S, 1, 2.5), matSteel);
            blade.position.set(rackX + sx, L.plinthH + 0.46 * S, rackZ);
            blade.rotation.x = -0.10;
            const guard = makeMesh(`rack_sword_guard_${si}`, makeRoundedBox(0.20 * S, 0.04 * S, 0.045 * S, 0.01 * S, 1, 2.5), matBrass);
            guard.position.set(rackX + sx, L.plinthH + 0.84 * S, rackZ - 0.04 * S);
            const hilt = makeMesh(`rack_sword_hilt_${si}`, makeRoundedBox(0.04 * S, 0.16 * S, 0.04 * S, 0.01 * S, 1, 2.5), matDarkWood);
            hilt.position.set(rackX + sx, L.plinthH + 0.94 * S, rackZ - 0.05 * S);
            animGroup.add(blade, guard, hilt);
        }
    }

    // Grounded Diorama Shrubs (Clamped Safely Inside Plinth)
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.82, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, L.hallX - L.wallW * 0.46, L.wallD * 0.5 + 0.34 * S],
        [2, L.hallX - L.wallW * 0.52 - 0.18 * S, -L.wallD * 0.38]
    ]) {
        const bush = makeMesh(`smithy_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 8. Standard Building Sockets (Bounded-Autonomy Protocol: 4 Curated Entity Sockets)
    addSocket('front_entry', animGroup, [doorX, L.plinthH + 0.11 * S, doorZ + 0.38 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.hallX, roofBaseY + L.pitchH + 0.20 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [chimX, wallBaseY + chimH + 0.26 * S, chimZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    addSocket('wall_mount', animGroup, [L.hallX + L.wallW * 0.25, wallBaseY + 1.12 * S, L.wallD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['weapon_melee', 'shield', 'prop_small'] });

    // 9. Analytical Colliders (4–5 primitives, within 1–6 budget)
    addAutoCollider(plinth, { name: 'col_smithy_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallMesh, stoneDado], { name: 'col_smithy_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_smithy_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([chimney, chimCollar, chimFlue], { name: 'col_smithy_chimney', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (forgeYardMeshes.length > 0) {
        addAutoCollider(forgeYardMeshes, { name: 'col_smithy_forge_yard', type: 'box', parentNode: animGroup, layer: 'architecture' });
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