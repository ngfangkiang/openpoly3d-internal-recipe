// Asset: shipping_container_office | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Converted 20ft ISO shipping container studio office on a concrete diorama plinth with recessed storefront & modular roof deck.

export const meta = {
    id: 'shipping_container_office',
    name: 'Shipping Container Office',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'office', 'shipping_container', 'modular', 'industrial', 'modern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_teal', options: ['industrial_teal', 'safety_amber', 'slate_studio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.6, max: 6.2, step: 0.4 },
        hasRoofDeckAndAc: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Teal Studio Office', values: { colorway: 'industrial_teal', accentColor: '', footprintWidth: 5.4, hasRoofDeckAndAc: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Site Pod', values: { colorway: 'industrial_teal', accentColor: '', footprintWidth: 4.6, hasRoofDeckAndAc: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Slate HQ', values: { colorway: 'slate_studio', accentColor: '', footprintWidth: 6.2, hasRoofDeckAndAc: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Office', values: { colorway: 'safety_amber', accentColor: '#FF9E2C', footprintWidth: 5.4, hasRoofDeckAndAc: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Minimal Studio', values: { colorway: 'slate_studio', accentColor: '#00E5FF', footprintWidth: 5.8, hasRoofDeckAndAc: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['modern_office_desk', 'site_generator_unit', 'industrial_forklift', 'modular_security_booth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_teal', 'safety_amber', 'slate_studio'], 'industrial_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.6, 6.2, 5.4);
    const hasRoofDeckAndAc = options.hasRoofDeckAndAc !== undefined ? Boolean(options.hasRoofDeckAndAc) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasRoofDeckAndAc, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_teal: { body: '#2B6E75', trim: '#2E343D', accent: '#E59A2D', wood: '#9C6B3F', concrete: '#838A94', glow: '#FFBE6B' },
        safety_amber: { body: '#D47B2A', trim: '#2A2F38', accent: '#E8C547', wood: '#8B5E34', concrete: '#7D838C', glow: '#FF9E2C' },
        slate_studio: { body: '#3C4654', trim: '#222730', accent: '#35A7C9', wood: '#A8794B', concrete: '#8B919A', glow: '#FFE2A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (footprintWidth + 1.35) * S;
    const plinthD = 4.50 * S;
    const plinthBaseH = 0.08 * S;
    const plinthTopH = 0.18 * S;
    const plinthTopY = plinthBaseH + plinthTopH - 0.01 * S;
    const pierH = 0.18 * S;
    const wallW = footprintWidth * S;
    const wallH = 2.62 * S;
    const wallD = 2.48 * S;
    const containerZ = -0.45 * S;
    const containerBaseY = plinthTopY + pierH - 0.02 * S;
    const roofTopY = containerBaseY + wallH;
    const frontWallZ = containerZ + wallD * 0.5;
    const backWallZ = containerZ - wallD * 0.5;
    const deckH = 0.15 * S;
    const deckD = 0.86 * S;
    const doorX = -wallW * 0.30;
    const winX = wallW * 0.16;
    const winW = Math.min(2.45 * S, wallW * 0.44);

    const L = strictLayout({
        S, plinthW, plinthD, plinthBaseH, plinthTopH, plinthTopY, pierH,
        wallW, wallH, wallD, containerZ, containerBaseY, roofTopY,
        frontWallZ, backWallZ, deckH, deckD, doorX, winX, winW,
        hasRoofDeckAndAc: hasRoofDeckAndAc ? 1 : 0
    });

    const matContainer = makeMat('mat_cont_shell', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_cont_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.78
    });
    const matHardware = makeMat('mat_cont_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_cont_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.42, metalness: 0.10
    });
    const matWood = makeMat('mat_cont_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matConcrete = makeMat('mat_cont_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02
    });
    const matFoliage = makeMat('mat_cont_foliage', 'primary_surface', {
        color: '#4F9E48', roughness: 0.84, metalness: 0.02
    });
    const matSolar = makeMat('mat_cont_solar', 'glass_clear', {
        color: '#203858', roughness: 0.14, metalness: 0.38
    });
    const matGlow = makeMat('mat_cont_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cont_shell) matByName.mat_cont_shell.color.set(p.body);
        if (matByName.mat_cont_trim) matByName.mat_cont_trim.color.set(p.trim);
        if (matByName.mat_cont_accent) matByName.mat_cont_accent.color.set(p.accent);
        if (matByName.mat_cont_wood) matByName.mat_cont_wood.color.set(p.wood);
        if (matByName.mat_cont_concrete) matByName.mat_cont_concrete.color.set(p.concrete);
        if (matByName.mat_cont_window_glow) {
            matByName.mat_cont_window_glow.color.set(g);
            setDayEmissive(matByName.mat_cont_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_cont_window_glow, g, 1.45);
        }
    });

    // --- 1. Concrete Diorama Plinth & Timber Entry Deck ---
    const plinthBase = makeMesh('office_plinth_curb', makeRoundedBox(L.plinthW + 0.16 * S, L.plinthBaseH, L.plinthD + 0.16 * S, 0.03 * S, 2, 2.4), matTrim);
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    const plinthTop = markNamedPart(makeMesh('office_concrete_plinth', makeRoundedBox(L.plinthW, L.plinthTopH, L.plinthD, 0.05 * S, 2, 2.45), matConcrete));
    plinthTop.position.set(0, L.plinthBaseH + L.plinthTopH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthBase, plinthTop);

    const pierGeo = makeRoundedBox(0.36 * S, L.pierH, 0.36 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`container_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matTrim);
            pier.position.set(sx * (L.wallW * 0.45), L.plinthTopY + L.pierH * 0.5 - 0.02 * S, L.containerZ + sz * (L.wallD * 0.44));
            animGroup.add(pier);
        }
    }
    pierGeo.dispose();

    const deckW = L.wallW * 0.90;
    const deckZ = L.frontWallZ + L.deckD * 0.5 - 0.03 * S;
    const entryDeck = markNamedPart(makeMesh('office_entry_deck', makeRoundedBox(deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.45), matWood));
    entryDeck.position.set(0, L.plinthTopY + L.deckH * 0.5 - 0.01 * S, deckZ);
    animGroup.add(entryDeck);

    const deckBeamGeo = makeRoundedBox(deckW + 0.04 * S, 0.05 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    const deckFascia = makeMesh('office_deck_fascia', deckBeamGeo, matTrim);
    deckFascia.position.set(0, L.plinthTopY + 0.04 * S, L.frontWallZ + L.deckD - 0.02 * S);
    animGroup.add(deckFascia);
    deckBeamGeo.dispose();

    const stepMesh = makeMesh('office_entry_step', makeRoundedBox(1.36 * S, L.deckH * 0.55, 0.36 * S, 0.025 * S, 2, 2.5), matConcrete);
    stepMesh.position.set(L.doorX, L.plinthTopY + L.deckH * 0.275 - 0.01 * S, L.frontWallZ + L.deckD + 0.14 * S);
    animGroup.add(stepMesh);

    // --- 2. Primary Shipping Container Hull, ISO Corner Castings & Rails ---
    const hullMesh = markNamedPart(makeMesh('container_main_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.05 * S, 2, 2.5, 0.97)), matContainer));
    hullMesh.position.set(0, L.containerBaseY + L.wallH * 0.5, L.containerZ);
    animGroup.add(hullMesh);

    const railHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.04 * S, 0.14 * S, 0.14 * S, 0.025 * S, 1, 2.5));
    for (const [ry, rTag] of [[L.containerBaseY + 0.07 * S, 'bot'], [L.roofTopY - 0.07 * S, 'top']]) {
        const zInset = rTag === 'top' ? L.wallD * 0.485 : L.wallD * 0.50;
        for (const sz of [-1, 1]) {
            const beam = makeMesh(`container_rail_x_${rTag}_${sz > 0 ? 'f' : 'b'}`, railHorizGeo, matTrim);
            beam.position.set(0, ry, L.containerZ + sz * zInset);
            animGroup.add(beam);
        }
    }
    railHorizGeo.dispose();

    const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, L.wallD + 0.02 * S, 0.025 * S, 1, 2.5));
    for (const [ry, rTag] of [[L.containerBaseY + 0.07 * S, 'bot'], [L.roofTopY - 0.07 * S, 'top']]) {
        const xInset = rTag === 'top' ? L.wallW * 0.485 : L.wallW * 0.50;
        for (const sx of [-1, 1]) {
            const beam = makeMesh(`container_rail_z_${rTag}_${sx > 0 ? 'l' : 'r'}`, railSideGeo, matTrim);
            beam.position.set(sx * xInset, ry, L.containerZ);
            animGroup.add(beam);
        }
    }
    railSideGeo.dispose();

    const postVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.wallH - 0.04 * S, 0.16 * S, 0.025 * S, 1, 2.5));
    const castingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.03 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`container_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postVertGeo, matTrim);
            post.position.set(sx * (L.wallW * 0.49), L.containerBaseY + L.wallH * 0.5, L.containerZ + sz * (L.wallD * 0.49));
            animGroup.add(post);

            for (const [cy, cTag] of [[L.containerBaseY + 0.10 * S, 'bot'], [L.roofTopY - 0.10 * S, 'top']]) {
                const factor = cTag === 'top' ? 0.488 : 0.502;
                const cast = makeMesh(`iso_corner_${cTag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, castingGeo, matHardware);
                cast.position.set(sx * (L.wallW * factor), cy, L.containerZ + sz * (L.wallD * factor));
                animGroup.add(cast);
            }
        }
    }
    postVertGeo.dispose();
    castingGeo.dispose();

    // --- 3. Corrugated Container Ribs (Back, Sides, Roof for 4-View Silhouette) ---
    const backRibCount = 9;
    const ribVertGeo = makeRoundedBox(0.16 * S, L.wallH - 0.34 * S, 0.11 * S, 0.025 * S, 1, 2.5);
    for (let i = 0; i < backRibCount; i++) {
        const rx = -L.wallW * 0.41 + (i / (backRibCount - 1)) * (L.wallW * 0.82);
        const rib = makeMesh(`container_back_rib_${i + 1}`, ribVertGeo, matContainer);
        rib.position.set(rx, L.containerBaseY + L.wallH * 0.5, L.backWallZ - 0.02 * S);
        animGroup.add(rib);
    }
    ribVertGeo.dispose();

    const sideRibGeo = makeRoundedBox(0.11 * S, L.wallH - 0.34 * S, 0.16 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const rz = L.containerZ - L.wallD * 0.33 + (i / 3) * (L.wallD * 0.66);
            const sRib = makeMesh(`container_side_rib_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sideRibGeo, matContainer);
            sRib.position.set(sx * (L.wallW * 0.495), L.containerBaseY + L.wallH * 0.5, rz);
            animGroup.add(sRib);
        }
    }
    sideRibGeo.dispose();

    const roofRibCount = 8;
    const roofRibGeo = makeRoundedBox(0.18 * S, 0.09 * S, L.wallD - 0.32 * S, 0.02 * S, 1, 2.5);
    for (let i = 0; i < roofRibCount; i++) {
        const rx = -L.wallW * 0.40 + (i / (roofRibCount - 1)) * (L.wallW * 0.80);
        const rRib = makeMesh(`container_roof_rib_${i + 1}`, roofRibGeo, matContainer);
        rRib.position.set(rx, L.roofTopY + 0.02 * S, L.containerZ);
        animGroup.add(rRib);
    }
    roofRibGeo.dispose();

    // --- 4. Front Storefront: Entry Door, Awning, Panoramic Window & Signage ---
    const doorW = 1.04 * S;
    const doorH = 2.04 * S;
    const doorFrame = markNamedPart(makeMesh('office_entry_door', makeRecessedPanel(doorW, doorH, 0.24 * S, 0.09 * S, 0.14 * S, 0.02 * S), matTrim));
    doorFrame.position.set(L.doorX, L.containerBaseY + doorH * 0.5 + 0.04 * S, L.frontWallZ + 0.06 * S);
    animGroup.add(doorFrame);

    const doorGlass = makeMesh('office_door_vision_glass', makeRoundedBox(0.32 * S, 1.18 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    doorGlass.position.set(L.doorX - 0.10 * S, L.containerBaseY + 1.24 * S, L.frontWallZ + 0.08 * S);
    animGroup.add(doorGlass);

    makeStrutBetween('office_door_handle', [L.doorX + 0.24 * S, L.containerBaseY + 0.86 * S, L.frontWallZ + 0.16 * S], [L.doorX + 0.24 * S, L.containerBaseY + 1.28 * S, L.frontWallZ + 0.16 * S], 0.024 * S, matHardware, { parent: animGroup, embed: 0.01 * S });
    for (const hy of [0.90 * S, 1.24 * S]) {
        makeStrutBetween(`door_handle_standoff_${hy > 1.0 * S ? 't' : 'b'}`, [L.doorX + 0.24 * S, L.containerBaseY + hy, L.frontWallZ + 0.05 * S], [L.doorX + 0.24 * S, L.containerBaseY + hy, L.frontWallZ + 0.16 * S], 0.018 * S, matHardware, { parent: animGroup, embed: 0.015 * S });
    }

    const awningMesh = markNamedPart(makeMesh('office_door_awning', makeRoundedBox(1.56 * S, 0.10 * S, 0.78 * S, 0.025 * S, 2, 2.45), matTrim));
    awningMesh.position.set(L.doorX, L.containerBaseY + doorH + 0.24 * S, L.frontWallZ + 0.38 * S);
    awningMesh.rotation.x = 0.16;
    animGroup.add(awningMesh);

    const awningSoffit = makeMesh('office_awning_soffit', makeRoundedBox(1.42 * S, 0.05 * S, 0.66 * S, 0.015 * S, 1, 2.5), matWood);
    awningSoffit.position.set(L.doorX, L.containerBaseY + doorH + 0.19 * S, L.frontWallZ + 0.36 * S);
    awningSoffit.rotation.x = 0.16;
    animGroup.add(awningSoffit);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `awning_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.doorX + sgn * 0.62 * S, L.containerBaseY + doorH - 0.22 * S, L.frontWallZ],
            [L.doorX + sgn * 0.62 * S, L.containerBaseY + doorH + 0.14 * S, L.frontWallZ + 0.62 * S],
            0.030 * S, matHardware, { parent: animGroup, embed: 0.025 * S }
        );
    }

    const winH = 1.38 * S;
    const winY = L.containerBaseY + 1.34 * S;
    const winFrame = markNamedPart(makeMesh('office_panoramic_window', makeRecessedPanel(L.winW, winH, 0.24 * S, 0.10 * S, 0.14 * S, 0.02 * S), matTrim));
    winFrame.position.set(L.winX, winY, L.frontWallZ + 0.06 * S);
    animGroup.add(winFrame);

    const winGlass = makeMesh('office_panoramic_glass', makeRoundedBox(L.winW - 0.22 * S, winH - 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    winGlass.position.set(L.winX, winY, L.frontWallZ + 0.07 * S);
    animGroup.add(winGlass);

    const mullionV = makeMesh('office_window_mullion_v', makeRoundedBox(0.08 * S, winH - 0.18 * S, 0.06 * S, 0.012 * S, 1, 2.5), matTrim);
    mullionV.position.set(L.winX, winY, L.frontWallZ + 0.12 * S);
    const mullionH = makeMesh('office_window_transom', makeRoundedBox(L.winW - 0.18 * S, 0.07 * S, 0.05 * S, 0.01 * S, 1, 2.5), matTrim);
    mullionH.position.set(L.winX, winY + 0.28 * S, L.frontWallZ + 0.14 * S);
    const winSill = makeMesh('office_window_sill', makeRoundedBox(L.winW + 0.16 * S, 0.09 * S, 0.30 * S, 0.02 * S, 2, 2.5), matWood);
    winSill.position.set(L.winX, winY - winH * 0.5 - 0.02 * S, L.frontWallZ + 0.11 * S);
    animGroup.add(mullionV, mullionH, winSill);

    // Exterior door sconce lamp
    const sconceX = L.doorX + doorW * 0.5 + 0.22 * S;
    const sconceBody = makeMesh('office_door_sconce', makeRoundedBox(0.14 * S, 0.26 * S, 0.14 * S, 0.025 * S, 1, 2.5), matTrim);
    sconceBody.position.set(sconceX, L.containerBaseY + 1.72 * S, L.frontWallZ + 0.06 * S);
    const sconceLens = makeMesh('office_sconce_lens', makeRoundedBox(0.09 * S, 0.14 * S, 0.05 * S, 0.015 * S, 1, 2.5), matGlow, false);
    sconceLens.position.set(sconceX, L.containerBaseY + 1.70 * S, L.frontWallZ + 0.13 * S);
    animGroup.add(sconceBody, sconceLens);

    // 512px Office Signage Fascia Board
    const signW = Math.min(2.15 * S, L.winW * 0.92);
    const signH = 0.36 * S;
    const signBoard = markNamedPart(makeMesh('office_sign_fascia', makeRoundedBox(signW, signH, 0.10 * S, 0.02 * S, 2, 2.5), matTrim));
    signBoard.position.set(L.winX, L.roofTopY - 0.28 * S, L.frontWallZ + 0.06 * S);
    animGroup.add(signBoard);

    const signDecalMat = makeCanvasDecal('mat_office_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.accent;
        ctx2d.fillRect(14, 14, 24, h - 28);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SITE OFFICE 01', 56, h * 0.42, w - 76);
        ctx2d.fillStyle = pal.accent;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('UNIT ISO-20F // STUDIO', 58, h * 0.76, w - 78);
    }, {
        width: 512, height: 128, roughness: 0.36, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('office_sign_graphic', signBoard, signDecalMat, [signW * 0.94, signH * 0.86], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // --- 5. Left/Right/Rear Authentic Container Details (4-View Polish) ---
    // Left wall (-X): Authentic ISO double cargo-door cam-lock bars + recessed vent louver
    const leftX = -L.wallW * 0.5 - 0.04 * S;
    for (const [li, lz] of [[1, L.containerZ - 0.42 * S], [2, L.containerZ + 0.42 * S]]) {
        makeStrutBetween(`cargo_lock_bar_${li}`, [leftX - 0.04 * S, L.containerBaseY + 0.16 * S, lz], [leftX - 0.04 * S, L.roofTopY - 0.16 * S, lz], 0.028 * S, matHardware, { parent: animGroup, embed: 0.015 * S });
        const latch = makeMesh(`cargo_lock_latch_${li}`, makeRoundedBox(0.08 * S, 0.22 * S, 0.12 * S, 0.015 * S, 1, 2.5), matAccent);
        latch.position.set(leftX - 0.04 * S, L.containerBaseY + 0.96 * S, lz + 0.08 * S);
        animGroup.add(latch);
    }
    const sideVent = makeMesh('container_side_vent', makeRecessedPanel(0.18 * S, 0.52 * S, 0.68 * S, 0.06 * S, 0.10 * S, 0.015 * S, { upAxis: '-x' }), matTrim);
    sideVent.position.set(-L.wallW * 0.5 - 0.03 * S, L.containerBaseY + 1.92 * S, L.containerZ);
    animGroup.add(sideVent);

    // Right wall (+X): Recessed side office clerestory window
    const rightWin = makeMesh('office_side_window', makeRecessedPanel(0.20 * S, 0.72 * S, 1.12 * S, 0.08 * S, 0.12 * S, 0.018 * S, { upAxis: '+x' }), matTrim);
    rightWin.position.set(L.wallW * 0.5 + 0.05 * S, L.containerBaseY + 1.66 * S, L.containerZ + 0.18 * S);
    const rightGlass = makeMesh('office_side_glass', makeRoundedBox(0.04 * S, 0.52 * S, 0.92 * S, 0.01 * S, 1, 2.5), matGlow, false);
    rightGlass.position.set(L.wallW * 0.5 + 0.07 * S, L.containerBaseY + 1.66 * S, L.containerZ + 0.18 * S);
    animGroup.add(rightWin, rightGlass);

    // Back wall (-Z): Electrical utility breaker cabinet + conduit + rear service light
    const meterBox = markNamedPart(makeMesh('rear_utility_panel', makeRecessedPanel(0.62 * S, 0.78 * S, 0.24 * S, 0.06 * S, 0.10 * S, 0.018 * S, { upAxis: '-z' }), matHardware));
    meterBox.position.set(-L.wallW * 0.24, L.containerBaseY + 1.32 * S, L.backWallZ - 0.06 * S);
    animGroup.add(meterBox);
    makeStrutBetween('rear_power_conduit', [-L.wallW * 0.24, L.plinthTopY, L.backWallZ - 0.10 * S], [-L.wallW * 0.24, L.containerBaseY + 0.98 * S, L.backWallZ - 0.10 * S], 0.036 * S, matTrim, { parent: animGroup, embed: 0.03 * S });

    // --- 6. Plinth-Clamped Hero Asymmetric Props (Planter & Safety Bollards) ---
    const planterX = Math.min(L.plinthW * 0.5 - 0.62 * S, L.wallW * 0.36);
    const planterZ = L.plinthD * 0.5 - 0.46 * S;
    const planterBox = markNamedPart(makeMesh('office_front_planter', makeRoundedBox(1.02 * S, 0.42 * S, 0.54 * S, 0.03 * S, 2, 2.45), matWood));
    planterBox.position.set(planterX, L.plinthTopY + 0.20 * S, planterZ);
    animGroup.add(planterBox);

    const shrubGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.88, scaleZ: 1.05 });
    for (const [bi, bxOff, bScale] of [[1, -0.22 * S, 1.0], [2, 0.22 * S, 0.86]]) {
        const bush = makeMesh(`office_planter_shrub_${bi}`, shrubGeo, matFoliage);
        bush.scale.setScalar(bScale);
        bush.position.set(planterX + bxOff, L.plinthTopY + 0.46 * S, planterZ);
        animGroup.add(bush);
    }
    shrubGeo.dispose();

    const bollardGeo = makeRoundedBox(0.14 * S, 0.62 * S, 0.14 * S, 0.04 * S, 2, 2.4);
    const bollardCapGeo = makeRoundedBox(0.155 * S, 0.10 * S, 0.155 * S, 0.03 * S, 1, 2.4);
    const bollardZ = L.plinthD * 0.5 - 0.32 * S;
    for (const [bi, bx] of [[1, -L.plinthW * 0.5 + 0.36 * S], [2, -L.plinthW * 0.5 + 0.92 * S]]) {
        const bol = makeMesh(`safety_bollard_${bi}`, bollardGeo, matAccent);
        bol.position.set(bx, L.plinthTopY + 0.30 * S, bollardZ);
        const cap = makeMesh(`safety_bollard_stripe_${bi}`, bollardCapGeo, matTrim);
        cap.position.set(bx, L.plinthTopY + 0.48 * S, bollardZ);
        animGroup.add(bol, cap);
    }
    bollardGeo.dispose();
    bollardCapGeo.dispose();

    // --- 7. Structural Knob: Rooftop HVAC Condenser, Solar Array, Parapet & Access Ladder ---
    if (hasRoofDeckAndAc) {
        // Rooftop HVAC / AC Condenser Unit (right-rear roof)
        const acX = L.wallW * 0.28;
        const acZ = L.containerZ - 0.26 * S;
        const acBase = makeMesh('roof_ac_skid', makeRoundedBox(1.12 * S, 0.10 * S, 0.88 * S, 0.02 * S, 1, 2.5), matTrim);
        acBase.position.set(acX, L.roofTopY + 0.06 * S, acZ);
        const acHousing = markNamedPart(makeMesh('roof_ac_condenser', makeRoundedBox(0.98 * S, 0.68 * S, 0.74 * S, 0.04 * S, 2, 2.45), matHardware));
        acHousing.position.set(acX, L.roofTopY + 0.44 * S, acZ);
        const acGrille = makeMesh('roof_ac_fan_grille', makeRecessedPanel(0.54 * S, 0.50 * S, 0.14 * S, 0.05 * S, 0.08 * S, 0.015 * S), matTrim);
        acGrille.position.set(acX - 0.12 * S, L.roofTopY + 0.44 * S, acZ + 0.36 * S);
        const acHub = makeMesh('roof_ac_fan_hub', makeRoundedBox(0.14 * S, 0.14 * S, 0.06 * S, 0.03 * S, 1, 2.5), matAccent);
        acHub.position.set(acX - 0.12 * S, L.roofTopY + 0.44 * S, acZ + 0.39 * S);
        animGroup.add(acBase, acHousing, acGrille, acHub);

        makeStrutBetween('roof_ac_conduit', [acX + 0.44 * S, L.roofTopY + 0.26 * S, acZ], [acX + 0.56 * S, L.roofTopY, acZ], 0.032 * S, matTrim, { parent: animGroup, embed: 0.025 * S });

        // Tilted Rooftop Solar Array (left-center roof)
        const solarX = -L.wallW * 0.16;
        const solarZ = L.containerZ + 0.04 * S;
        const solarFrame = markNamedPart(makeMesh('roof_solar_frame', makeRoundedBox(1.92 * S, 0.09 * S, 1.18 * S, 0.02 * S, 2, 2.5), matTrim));
        solarFrame.position.set(solarX, L.roofTopY + 0.34 * S, solarZ);
        solarFrame.rotation.x = 0.24;
        const solarGlass = makeMesh('roof_solar_cells', makeRoundedBox(1.78 * S, 0.04 * S, 1.04 * S, 0.01 * S, 1, 2.5), matSolar);
        solarGlass.position.set(solarX, L.roofTopY + 0.38 * S, solarZ + 0.01 * S);
        solarGlass.rotation.x = 0.24;
        animGroup.add(solarFrame, solarGlass);

        for (const sx of [-0.74 * S, 0.74 * S]) {
            makeStrutBetween(`solar_leg_b_${sx > 0 ? 'l' : 'r'}`, [solarX + sx, L.roofTopY, solarZ - 0.44 * S], [solarX + sx, L.roofTopY + 0.44 * S, solarZ - 0.44 * S], 0.026 * S, matHardware, { parent: animGroup, embed: 0.025 * S });
            makeStrutBetween(`solar_leg_f_${sx > 0 ? 'l' : 'r'}`, [solarX + sx, L.roofTopY, solarZ + 0.44 * S], [solarX + sx, L.roofTopY + 0.22 * S, solarZ + 0.44 * S], 0.026 * S, matHardware, { parent: animGroup, embed: 0.025 * S });
        }

        // Roof Rear Safety Parapet Rail
        const railH = 0.58 * S;
        const railZ = L.backWallZ + 0.10 * S;
        const stanchionX = [-L.wallW * 0.44, -L.wallW * 0.15, L.wallW * 0.15, L.wallW * 0.44];
        for (let i = 0; i < stanchionX.length; i++) {
            makeStrutBetween(`roof_rail_post_${i + 1}`, [stanchionX[i], L.roofTopY, railZ], [stanchionX[i], L.roofTopY + railH, railZ], 0.026 * S, matTrim, { parent: animGroup, embed: 0.025 * S });
        }
        makeStrutBetween('roof_rail_top_bar', [stanchionX[0], L.roofTopY + railH, railZ], [stanchionX[3], L.roofTopY + railH, railZ], 0.030 * S, matAccent, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween('roof_rail_mid_bar', [stanchionX[0], L.roofTopY + railH * 0.52, railZ], [stanchionX[3], L.roofTopY + railH * 0.52, railZ], 0.022 * S, matTrim, { parent: animGroup, embed: 0.015 * S });

        // Right-Side Steel Roof Access Ladder (+X wall, rear side clear of side window)
        const ladX = L.wallW * 0.5 + 0.14 * S;
        const ladZ0 = L.containerZ - 0.88 * S;
        const ladZ1 = L.containerZ - 0.44 * S;
        makeStrutBetween('roof_ladder_rail_a', [ladX, L.plinthTopY, ladZ0], [ladX, L.roofTopY + 0.24 * S, ladZ0], 0.024 * S, matHardware, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('roof_ladder_rail_b', [ladX, L.plinthTopY, ladZ1], [ladX, L.roofTopY + 0.24 * S, ladZ1], 0.024 * S, matHardware, { parent: animGroup, embed: 0.025 * S });
        for (let r = 0; r < 6; r++) {
            const ry = L.plinthTopY + 0.36 * S + r * 0.44 * S;
            makeStrutBetween(`roof_ladder_rung_${r + 1}`, [ladX, ry, ladZ0], [ladX, ry, ladZ1], 0.016 * S, matHardware, { parent: animGroup, embed: 0.012 * S });
        }
        for (const [bi, by] of [[1, L.containerBaseY + 0.55 * S], [2, L.roofTopY - 0.20 * S]]) {
            makeStrutBetween(`roof_ladder_standoff_a_${bi}`, [L.wallW * 0.48, by, ladZ0], [ladX, by, ladZ0], 0.018 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`roof_ladder_standoff_b_${bi}`, [L.wallW * 0.48, by, ladZ1], [ladX, by, ladZ1], 0.018 * S, matTrim, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [L.doorX, L.plinthTopY + L.deckH, L.frontWallZ + L.deckD + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + (hasRoofDeckAndAc ? 0.52 * S : 0.10 * S), L.containerZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.winX, L.containerBaseY + 1.34 * S, L.frontWallZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinthBase, plinthTop, entryDeck], { name: 'col_office_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hullMesh], { name: 'col_office_container', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}