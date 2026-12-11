// Asset: marble_mausoleum_crypt | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'marble_mausoleum_crypt',
    name: 'Marble Mausoleum Crypt',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'mausoleum', 'crypt', 'marble', 'gothic', 'cemetery', 'victorian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_bronze', options: ['carrara_bronze', 'obsidian_gold', 'mossy_alabaster'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'gabled_pediment', options: ['gabled_pediment', 'vaulted_cupola'] },
        hasLanternAndUrns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Carrara Bronze Crypt',
            values: { colorway: 'carrara_bronze', accentColor: '', footprintWidth: 4.2, roofStyle: 'gabled_pediment', hasLanternAndUrns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mossy Family Vault',
            values: { colorway: 'mossy_alabaster', accentColor: '', footprintWidth: 3.6, roofStyle: 'gabled_pediment', hasLanternAndUrns: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Obsidian Cupola',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', footprintWidth: 4.8, roofStyle: 'vaulted_cupola', hasLanternAndUrns: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Crypt Vigil',
            values: { colorway: 'carrara_bronze', accentColor: '#00E5FF', footprintWidth: 4.2, roofStyle: 'vaulted_cupola', hasLanternAndUrns: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Obsidian Rotunda',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', footprintWidth: 4.5, roofStyle: 'vaulted_cupola', hasLanternAndUrns: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'wrought_iron_cemetery_gate',
        'gothic_stone_gargoyle_plinth',
        'victorian_gas_street_lamp',
        'stone_crypt_sarcophagus'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_bronze', 'obsidian_gold', 'mossy_alabaster'], 'carrara_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['gabled_pediment', 'vaulted_cupola'], 'gabled_pediment');
    const hasLanternAndUrns = options.hasLanternAndUrns !== undefined ? Boolean(options.hasLanternAndUrns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasLanternAndUrns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        carrara_bronze: {
            marble: '#ECE9E2',
            trim: '#C8C5BE',
            plinth: '#757B84',
            roof: '#495A62',
            bronze: '#3C4246',
            brass: '#C99B48',
            moss: '#4D7C52',
            glow: '#FFAE42'
        },
        obsidian_gold: {
            marble: '#4A4E59',
            trim: '#353942',
            plinth: '#2C3038',
            roof: '#2E3A46',
            bronze: '#282C33',
            brass: '#D8A64A',
            moss: '#3E6B4B',
            glow: '#FF9E2C'
        },
        mossy_alabaster: {
            marble: '#E5E3D8',
            trim: '#B6B9AD',
            plinth: '#6E746C',
            roof: '#4A6357',
            bronze: '#3A4540',
            brass: '#B8924A',
            moss: '#528A4E',
            glow: '#7CE8D8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = clamp(roleProfile.wallTaper, 0.92, 0.95, 0.94);
    const roofSagVal = clamp(roleProfile.roofSag, 0.05, 0.11, 0.07);

    const L = strictLayout({
        S,
        wallTaper,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.28 * S,
        plinthD: 5.55 * S,
        styloW: (footprintWidth + 0.58) * S,
        styloH: 0.22 * S,
        styloD: 4.40 * S,
        wallW: footprintWidth * S,
        wallH: 2.68 * S,
        wallD: 3.46 * S,
        wallCenterZ: -0.18 * S,
        porticoZ: 1.96 * S,
        roofW: (footprintWidth + 0.62) * S,
        roofD: 4.68 * S,
        roofCenterZ: 0.08 * S,
        pitchH: 1.48 * S,
        roofThick: 0.16 * S,
        roofSag: roofSagVal * S,
        cupolaDrumR: 1.18 * S,
        cupolaDrumH: 0.72 * S,
        cupolaDomeH: 1.18 * S
    });

    const matMarble = makeMat('mat_crypt_marble', 'primary_surface', {
        color: pal.marble, roughness: 0.56, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_crypt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.76, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matPlinth = makeMat('mat_crypt_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_crypt_roof', 'stone_mineral', {
        color: pal.roof, roughness: 0.64, metalness: 0.08, microKind: 'roof_tiles', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_crypt_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_crypt_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matMoss = makeMat('mat_crypt_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matVaultDark = makeMat('mat_crypt_vault_dark', 'secondary_trim', {
        color: '#1C2028', roughness: 0.90, metalness: 0.02
    });
    const matGlow = makeMat('mat_crypt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const crestMat = makeCanvasDecal('mat_crypt_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.trim, primaryColor: pal.brass, accentColor: pal.roof
        });
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });

    const epitaphMat = makeCanvasDecal('mat_crypt_epitaph', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.marble;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(38, 38, w - 76, h - 76);
        ctx2d.fillStyle = pal.bronze;
        ctx2d.textAlign = 'center';
        ctx2d.font = 'bold 54px Georgia, serif';
        ctx2d.fillText('AETERNA', w * 0.5, h * 0.36, w - 110);
        ctx2d.font = 'bold 42px Georgia, serif';
        ctx2d.fillText('MDCCCLXXXIV', w * 0.5, h * 0.56, w - 110);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.74, 34, 0, Math.PI * 2);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.52, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crypt_marble) matByName.mat_crypt_marble.color.set(p.marble);
        if (matByName.mat_crypt_trim) matByName.mat_crypt_trim.color.set(p.trim);
        if (matByName.mat_crypt_plinth) matByName.mat_crypt_plinth.color.set(p.plinth);
        if (matByName.mat_crypt_roof) matByName.mat_crypt_roof.color.set(p.roof);
        if (matByName.mat_crypt_bronze) matByName.mat_crypt_bronze.color.set(p.bronze);
        if (matByName.mat_crypt_brass) matByName.mat_crypt_brass.color.set(p.brass);
        if (matByName.mat_crypt_moss) matByName.mat_crypt_moss.color.set(p.moss);
        if (matByName.mat_crypt_glow) {
            matByName.mat_crypt_glow.color.set(g);
            setDayEmissive(matByName.mat_crypt_glow, g, 0.20);
            setNightEmissive(matByName.mat_crypt_glow, g, 1.45);
        }
    });

    // ---- 1. Stepped Granite Plinth, Stylobate & Ceremonial Steps ----
    const plinth = markNamedPart(makeMesh('crypt_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const styloBaseY = L.plinthH - 0.02 * S;
    const stylobate = markNamedPart(makeMesh('crypt_stylobate', makeRoundedBox(L.styloW, L.styloH, L.styloD, 0.06 * S, 2, 2.45), matTrim));
    stylobate.position.set(0, styloBaseY + L.styloH * 0.5, 0);
    animGroup.add(stylobate);

    const styloFrontZ = L.styloD * 0.5;
    const stepUpper = makeMesh('crypt_step_upper', makeRoundedBox(1.96 * S, 0.16 * S, 0.28 * S, 0.03 * S, 2, 2.5), matMarble);
    stepUpper.position.set(0, styloBaseY + 0.08 * S, styloFrontZ + 0.12 * S);
    const stepLower = makeMesh('crypt_step_lower', makeRoundedBox(2.22 * S, 0.09 * S, 0.24 * S, 0.025 * S, 2, 2.5), matTrim);
    stepLower.position.set(0, styloBaseY + 0.045 * S, styloFrontZ + 0.36 * S);
    animGroup.add(stepUpper, stepLower);

    // ---- 2. Main Tapered Marble Crypt Body, Dado & Entablature ----
    const wallBaseY = styloBaseY + L.styloH - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('crypt_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matMarble));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, L.wallCenterZ);
    animGroup.add(wallMesh);

    const dadoMesh = makeMesh('crypt_marble_dado', makeRoundedBox(L.wallW + 0.14 * S, 0.48 * S, L.wallD + 0.14 * S, 0.04 * S, 2, 2.5), matTrim);
    dadoMesh.position.set(0, wallBaseY + 0.24 * S, L.wallCenterZ);
    animGroup.add(dadoMesh);

    const corniceY = wallBaseY + L.wallH - 0.04 * S;
    const mainCornice = markNamedPart(makeMesh('crypt_main_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.30 * S, 0.30 * S, L.wallD + 0.30 * S, 0.04 * S, 2, 2.5)), matTrim));
    mainCornice.position.set(0, corniceY, L.wallCenterZ);
    animGroup.add(mainCornice);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.wallH - 0.06 * S, 0.30 * S, 0.04 * S, 2, 2.5, 0.95));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`crypt_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrim);
            pil.position.set(sx * (L.wallW * 0.48), wallBaseY + (L.wallH - 0.06 * S) * 0.5, L.wallCenterZ + sz * (L.wallD * 0.48));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    // ---- 3. Classical Portico Colonnade (4 Watertight Lathe Columns + Entablature) ----
    const colH = L.wallH - 0.16 * S;
    const rCol = 0.14 * S;
    const colGeo = makeLatheProfile([
        [0, 0],
        [rCol * 1.48, 0],
        [rCol * 1.48, 0.14 * S],
        [rCol * 1.24, 0.22 * S],
        [rCol * 1.04, 0.28 * S],
        [rCol * 0.98, colH * 0.52],
        [rCol * 0.86, colH - 0.24 * S],
        [rCol * 1.18, colH - 0.14 * S],
        [rCol * 1.44, colH - 0.07 * S],
        [rCol * 1.44, colH],
        [0, colH]
    ], 14, null, 28);
    const colXs = [-L.wallW * 0.44, -0.84 * S, 0.84 * S, L.wallW * 0.44];
    for (const [ci, cx] of colXs.entries()) {
        const col = markNamedPart(makeMesh(`crypt_portico_column_${ci + 1}`, colGeo, matMarble));
        col.position.set(cx, wallBaseY, L.porticoZ);
        animGroup.add(col);
    }
    colGeo.dispose();

    const porticoLintelD = (L.porticoZ - (L.wallCenterZ + L.wallD * 0.5)) + 0.52 * S;
    const porticoLintelZ = (L.porticoZ + (L.wallCenterZ + L.wallD * 0.5)) * 0.5 + 0.08 * S;
    const porticoLintel = markNamedPart(makeMesh('crypt_portico_entablature', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.26 * S, 0.34 * S, porticoLintelD, 0.04 * S, 2, 2.5)), matMarble));
    porticoLintel.position.set(0, corniceY - 0.02 * S, porticoLintelZ);
    animGroup.add(porticoLintel);

    mountSurfaceDecal('crypt_portico_crest', porticoLintel, crestMat, [0.54 * S, 0.28 * S], {
        face: '+z', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    // ---- 4. Deep Recessed Bronze Crypt Portal & Wrought-Iron Gate ----
    const wallFrontZ = L.wallCenterZ + L.wallD * 0.5;
    const portalH = 1.98 * S;
    const portalW = 1.28 * S;
    const portalFrame = markNamedPart(makeMesh('crypt_portal_frame', makeRecessedPanel(portalW, portalH, 0.30 * S, 0.14 * S, 0.20 * S, 0.025 * S), matTrim));
    portalFrame.position.set(0, wallBaseY + portalH * 0.5, wallFrontZ + 0.08 * S);
    animGroup.add(portalFrame);

    const vaultBackdrop = makeMesh('crypt_vault_backdrop', makeRoundedBox(portalW - 0.30 * S, portalH - 0.30 * S, 0.04 * S, 0.01 * S, 1, 2.5), matVaultDark, false);
    vaultBackdrop.position.set(0, wallBaseY + portalH * 0.5, wallFrontZ + 0.06 * S);
    animGroup.add(vaultBackdrop);

    const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.45 * S, portalH - 0.32 * S, 0.07 * S, 0.018 * S, 2, 2.5));
    const ringGeo = makeLatheProfile([
        [0, -0.02 * S], [0.065 * S, -0.02 * S], [0.075 * S, 0], [0.065 * S, 0.02 * S], [0, 0.02 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leaf = markNamedPart(makeMesh(`crypt_bronze_door_${tag}`, doorLeafGeo, matBronze));
        leaf.position.set(sgn * 0.24 * S, wallBaseY + portalH * 0.5, wallFrontZ + 0.11 * S);
        animGroup.add(leaf);

        const knocker = makeMesh(`crypt_door_ring_${tag}`, ringGeo, matBrass);
        knocker.position.set(sgn * 0.12 * S, wallBaseY + 0.96 * S, wallFrontZ + 0.155 * S);
        knocker.rotation.x = Math.PI * 0.5;
        animGroup.add(knocker);
    }
    doorLeafGeo.dispose();
    ringGeo.dispose();

    const portalSlit = makeMesh('crypt_portal_seam_glow', makeRoundedBox(0.045 * S, portalH - 0.42 * S, 0.03 * S, 0.01 * S, 1, 2.6), matGlow, false);
    portalSlit.position.set(0, wallBaseY + portalH * 0.5, wallFrontZ + 0.095 * S);
    animGroup.add(portalSlit);

    for (const gx of [-0.36 * S, -0.18 * S, 0.18 * S, 0.36 * S]) {
        makeStrutBetween(
            `crypt_gate_bar_${gx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(gx) * 100)}`,
            [gx, wallBaseY + 0.14 * S, wallFrontZ + 0.18 * S],
            [gx, wallBaseY + portalH - 0.14 * S, wallFrontZ + 0.18 * S],
            0.016 * S, matBronze, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // ---- 5. Side Buttresses, Recessed Stained-Glass Lancets & Rear Memorial Alcove ----
    const sideWinY = wallBaseY + 1.54 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((sideWinY - wallBaseY) / L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const lancetFrameGeo = makeRecessedPanel(0.56 * S, 1.12 * S, 0.20 * S, 0.07 * S, 0.12 * S, 0.016 * S);
    const lancetGlassGeo = makeRoundedBox(0.38 * S, 0.92 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const buttressGeo = makeRoundedBox(0.28 * S, L.wallH - 0.24 * S, 0.28 * S, 0.035 * S, 2, 2.5, 0.84);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const wx = sx * (L.wallW * 0.5 * taperAtWin + 0.05 * S);
        const ry = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        for (const [wi, wzOff] of [[1, -0.78 * S], [2, 0.68 * S]]) {
            const wz = L.wallCenterZ + wzOff;
            const lf = makeMesh(`crypt_lancet_frame_${sideTag}_${wi}`, lancetFrameGeo, matTrim);
            lf.position.set(wx, sideWinY, wz);
            lf.rotation.set(0, ry, 0);
            lf.rotateX(-slopeX);
            const lg = makeMesh(`crypt_lancet_glass_${sideTag}_${wi}`, lancetGlassGeo, matGlow, false);
            lg.position.set(wx + sx * 0.015 * S, sideWinY, wz);
            lg.rotation.set(0, ry, 0);
            lg.rotateX(-slopeX);
            animGroup.add(lf, lg);
        }
        const midButtress = makeMesh(`crypt_side_buttress_${sideTag}`, buttressGeo, matTrim);
        midButtress.position.set(sx * (L.wallW * 0.5 + 0.06 * S), wallBaseY + (L.wallH - 0.24 * S) * 0.5, L.wallCenterZ - 0.05 * S);
        animGroup.add(midButtress);
    }
    lancetFrameGeo.dispose();
    lancetGlassGeo.dispose();
    buttressGeo.dispose();

    const wallBackZ = L.wallCenterZ - L.wallD * 0.5;
    const rearAlcove = markNamedPart(makeMesh('crypt_rear_epitaph_frame', makeRecessedPanel(1.36 * S, 1.38 * S, 0.24 * S, 0.12 * S, 0.14 * S, 0.02 * S), matTrim));
    rearAlcove.position.set(0, wallBaseY + 1.32 * S, wallBackZ - 0.06 * S);
    rearAlcove.rotation.y = Math.PI;
    animGroup.add(rearAlcove);

    mountSurfaceDecal('crypt_rear_epitaph_plaque', rearAlcove, epitaphMat, [0.98 * S, 0.98 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.14 * S, surfaceOffset: 0.008 * S, parent: animGroup
    });

    const rearLedge = makeMesh('crypt_rear_offering_ledge', makeRoundedBox(1.52 * S, 0.12 * S, 0.34 * S, 0.03 * S, 2, 2.5), matMarble);
    rearLedge.position.set(0, wallBaseY + 0.58 * S, wallBackZ - 0.12 * S);
    animGroup.add(rearLedge);

    // ---- 6. Roof Architecture (Gabled Classical Pediment vs Vaulted Cupola) ----
    const roofBaseY = corniceY + 0.12 * S;
    let roofTopY = roofBaseY + L.pitchH + 0.28 * S;

    if (roofStyle === 'gabled_pediment') {
        const roofMesh = markNamedPart(makeMesh('crypt_gabled_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' }), matRoof));
        roofMesh.position.set(0, roofBaseY, L.roofCenterZ);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh('crypt_roof_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, L.roofD + 0.14 * S, 0.04 * S, 2, 2.5)), matTrim);
        ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, L.roofCenterZ);
        animGroup.add(ridgeBeam);

        const gHalfW = L.wallW * 0.48;
        const pedPts = [[-gHalfW, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gx = -gHalfW + (k / 8) * gHalfW * 2;
            const gy = evalFlaredRoofY(gx, L.roofD * 0.42, L.roofW, L.pitchH, L.roofD, L.roofSag, 'z') + 0.03 * S;
            pedPts.push([gx, gy]);
        }
        pedPts.push([gHalfW, -0.02 * S]);
        const pedGeo = makeBeveledExtrude(pedPts, 0.22 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.02 * S });
        const frontPed = markNamedPart(makeMesh('crypt_front_pediment', pedGeo, matMarble));
        frontPed.position.set(0, roofBaseY, L.porticoZ + 0.02 * S);
        const rearPed = makeMesh('crypt_rear_pediment', pedGeo, matMarble);
        rearPed.position.set(0, roofBaseY, wallBackZ + 0.10 * S);
        animGroup.add(frontPed, rearPed);
        pedGeo.dispose();

        const rFinial = 0.15 * S;
        const finialGeo = makeLatheProfile([
            [0, 0], [rFinial * 1.15, 0], [rFinial * 0.9, 0.10 * S], [rFinial * 0.5, 0.20 * S],
            [rFinial * 0.85, 0.34 * S], [rFinial * 0.35, 0.50 * S], [0, 0.62 * S]
        ], 12);
        for (const [fi, fz] of [[1, L.porticoZ + 0.10 * S], [2, wallBackZ + 0.08 * S]]) {
            const fin = makeMesh(`crypt_pediment_finial_${fi}`, finialGeo, matBronze);
            fin.position.set(0, roofBaseY + L.pitchH + 0.12 * S, fz);
            animGroup.add(fin);
        }
        finialGeo.dispose();
        roofTopY = roofBaseY + L.pitchH + 0.74 * S;
    } else {
        const parapetDeck = markNamedPart(makeMesh('crypt_parapet_deck', makeRoundedBox(L.wallW + 0.34 * S, 0.26 * S, L.roofD - 0.18 * S, 0.05 * S, 2, 2.45), matMarble));
        parapetDeck.position.set(0, roofBaseY + 0.11 * S, L.roofCenterZ);
        animGroup.add(parapetDeck);

        const drumBaseY = roofBaseY + 0.22 * S;
        const drumGeo = makeLatheProfile([
            [0, 0], [L.cupolaDrumR * 1.08, 0], [L.cupolaDrumR * 1.08, 0.12 * S],
            [L.cupolaDrumR, 0.16 * S], [L.cupolaDrumR * 0.96, L.cupolaDrumH - 0.10 * S],
            [L.cupolaDrumR * 1.06, L.cupolaDrumH - 0.06 * S], [L.cupolaDrumR * 1.06, L.cupolaDrumH], [0, L.cupolaDrumH]
        ], 16, null, 28);
        const cupolaDrum = markNamedPart(makeMesh('crypt_cupola_drum', drumGeo, matMarble));
        cupolaDrum.position.set(0, drumBaseY, L.wallCenterZ + 0.10 * S);
        animGroup.add(cupolaDrum);
        drumGeo.dispose();

        const oculusBand = makeMesh('crypt_cupola_oculus_glow', makeLatheProfile([
            [0, 0], [L.cupolaDrumR * 1.01, 0], [L.cupolaDrumR * 1.01, 0.22 * S], [0, 0.22 * S]
        ], 16), matGlow, false);
        oculusBand.position.set(0, drumBaseY + L.cupolaDrumH * 0.36, L.wallCenterZ + 0.10 * S);
        animGroup.add(oculusBand);

        const drumPilGeo = makeRoundedBox(0.11 * S, L.cupolaDrumH - 0.08 * S, 0.11 * S, 0.02 * S, 1, 2.5);
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            const dp = makeMesh(`crypt_drum_pilaster_${k + 1}`, drumPilGeo, matTrim);
            dp.position.set(Math.cos(ang) * (L.cupolaDrumR * 1.02), drumBaseY + L.cupolaDrumH * 0.5, L.wallCenterZ + 0.10 * S + Math.sin(ang) * (L.cupolaDrumR * 1.02));
            dp.rotation.y = -ang;
            animGroup.add(dp);
        }
        drumPilGeo.dispose();

        const domeBaseY = drumBaseY + L.cupolaDrumH - 0.02 * S;
        const domePts = [[0, 0]];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            const phi = t * Math.PI * 0.5;
            const r = L.cupolaDrumR * 1.02 * Math.cos(phi);
            const y = L.cupolaDomeH * Math.pow(Math.sin(phi), 0.88);
            domePts.push([Math.max(0, r), y]);
        }
        const domeGeo = makeLatheProfile(domePts, 18);
        const cupolaDome = markNamedPart(makeMesh('crypt_cupola_dome', domeGeo, matRoof));
        cupolaDome.position.set(0, domeBaseY, L.wallCenterZ + 0.10 * S);
        animGroup.add(cupolaDome);
        domeGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
            const ribPts = [];
            for (let i = 0; i <= 6; i++) {
                const t = i / 6;
                const phi = t * Math.PI * 0.48;
                const r = (L.cupolaDrumR * 1.02 + 0.025 * S) * Math.cos(phi);
                const y = L.cupolaDomeH * Math.pow(Math.sin(phi), 0.88);
                ribPts.push([Math.cos(ang) * r, domeBaseY + y, L.wallCenterZ + 0.10 * S + Math.sin(ang) * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.036 * S, 0.022 * S], 8, 6);
            animGroup.add(makeMesh(`crypt_dome_rib_${k + 1}`, ribGeo, matBronze));
        }

        const spireGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.12 * S], [0.05 * S, 0.34 * S], [0.08 * S, 0.42 * S], [0.02 * S, 0.68 * S], [0, 0.76 * S]
        ], 10);
        const spire = markNamedPart(makeMesh('crypt_cupola_spire', spireGeo, matBrass));
        spire.position.set(0, domeBaseY + L.cupolaDomeH - 0.04 * S, L.wallCenterZ + 0.10 * S);
        animGroup.add(spire);
        spireGeo.dispose();
        roofTopY = domeBaseY + L.cupolaDomeH + 0.72 * S;
    }

    // ---- 7. Grounded Asymmetric Foliage & Optional Lantern Post + Funeral Urns ----
    const mossGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    const shrubBaseX = Math.min(L.plinthW * 0.5 - 0.42 * S, L.wallW * 0.5 + 0.24 * S);
    const shrubFrontZ = L.plinthD * 0.5 - 0.48 * S;
    const mossFrontL = makeMesh('crypt_cypress_moss_fl', mossGeo, matMoss);
    mossFrontL.position.set(shrubBaseX, L.plinthH + 0.15 * S, shrubFrontZ);
    const mossRearR = makeMesh('crypt_cypress_moss_rb', mossGeo, matMoss);
    mossRearR.position.set(-shrubBaseX + 0.06 * S, L.plinthH + 0.14 * S, -(L.plinthD * 0.5 - 0.46 * S));
    mossRearR.scale.set(0.85, 0.92, 0.85);
    animGroup.add(mossFrontL, mossRearR);
    mossGeo.dispose();

    const cypressGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 10, amp: 0.10, scaleX: 0.72, scaleY: 1.95, scaleZ: 0.72 });
    const cypressL = markNamedPart(makeMesh('crypt_accent_cypress', cypressGeo, matMoss));
    cypressL.position.set(shrubBaseX, L.plinthH + 0.64 * S, shrubFrontZ - 0.10 * S);
    animGroup.add(cypressL);
    cypressGeo.dispose();

    if (hasLanternAndUrns) {
        const lampX = -Math.min(L.plinthW * 0.5 - 0.36 * S, L.wallW * 0.5 + 0.26 * S);
        const lampZ = L.plinthD * 0.5 - 0.42 * S;
        const lampPed = makeMesh('crypt_lantern_pedestal', makeRoundedBox(0.36 * S, 0.38 * S, 0.36 * S, 0.04 * S, 2, 2.5, 0.88), matPlinth);
        lampPed.position.set(lampX, L.plinthH + 0.17 * S, lampZ);
        animGroup.add(lampPed);

        const postTopY = L.plinthH + 2.18 * S;
        makeStrutBetween('crypt_lantern_post', [lampX, L.plinthH + 0.32 * S, lampZ], [lampX, postTopY, lampZ], [0.042 * S, 0.028 * S], matBronze, { parent: animGroup, embed: 0.03 * S });
        const armTipX = lampX + 0.38 * S;
        makeStrutBetween('crypt_lantern_arm', [lampX, postTopY - 0.06 * S, lampZ], [armTipX, postTopY + 0.04 * S, lampZ], 0.022 * S, matBronze, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('crypt_lantern_brace', [lampX, postTopY - 0.34 * S, lampZ], [lampX + 0.24 * S, postTopY, lampZ], 0.014 * S, matBronze, { parent: animGroup, embed: 0.02 * S });

        const lanternCenterY = postTopY - 0.24 * S;
        makeStrutBetween('crypt_lantern_chain', [armTipX, postTopY + 0.04 * S, lampZ], [armTipX, lanternCenterY + 0.14 * S, lampZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanternCap = makeMesh('crypt_lantern_cap', makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.11 * S, 0.08 * S], [0.04 * S, 0.14 * S], [0, 0.17 * S]
        ], 6), matBronze);
        lanternCap.position.set(armTipX, lanternCenterY + 0.06 * S, lampZ);
        const lanternCore = markNamedPart(makeMesh('crypt_lantern_flame_core', makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlow, false));
        lanternCore.position.set(armTipX, lanternCenterY - 0.04 * S, lampZ);
        const lanternBase = makeMesh('crypt_lantern_base', makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.015 * S, 1, 2.5), matBronze);
        lanternBase.position.set(armTipX, lanternCenterY - 0.16 * S, lampZ);
        animGroup.add(lanternCap, lanternCore, lanternBase);

        const rUrn = 0.16 * S;
        const urnGeo = makeLatheProfile([
            [0, 0], [rUrn * 0.85, 0], [rUrn * 0.55, 0.08 * S], [rUrn * 1.08, 0.24 * S],
            [rUrn * 0.96, 0.38 * S], [rUrn * 0.62, 0.48 * S], [rUrn * 0.88, 0.54 * S],
            [rUrn * 0.42, 0.60 * S], [0, 0.64 * S]
        ], 12);
        const urnPedGeo = makeRoundedBox(0.38 * S, 0.34 * S, 0.38 * S, 0.035 * S, 2, 2.5);
        const urnX = Math.min(L.styloW * 0.5 - 0.26 * S, 1.44 * S);
        const urnZ = styloFrontZ + 0.24 * S;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const uPed = makeMesh(`crypt_urn_pedestal_${tag}`, urnPedGeo, matTrim);
            uPed.position.set(sgn * urnX, L.plinthH + 0.15 * S, urnZ);
            const urn = markNamedPart(makeMesh(`crypt_funeral_urn_${tag}`, urnGeo, matMarble));
            urn.position.set(sgn * urnX, L.plinthH + 0.30 * S, urnZ);
            animGroup.add(uPed, urn);
        }
        urnGeo.dispose();
        urnPedGeo.dispose();
    }

    // ---- 8. Standard Building Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, roofTopY, L.wallCenterZ + 0.10 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.wallW * 0.44, wallBaseY + 1.55 * S, L.porticoZ + 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(plinth, { name: 'col_crypt_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_crypt_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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