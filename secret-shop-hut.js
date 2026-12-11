// Asset: secret_shop_hut | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Enchanted vinyl_chibi hidden merchant hut with flared shingled eaves, recessed doorway,
// glowing windows, asymmetric alchemist stall, crooked chimney, and hanging rune signboard.

export const meta = {
    id: 'secret_shop_hut',
    name: 'Secret Shop Hut',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'shop', 'hut', 'merchant', 'fantasy', 'elven', 'alchemist', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_amber', options: ['moss_amber', 'twilight_plum', 'crimson_bazaar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_gabled', options: ['flared_gabled', 'pagoda_tiered'] },
        hasAlchemistStall: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mossy Secret Hut',
            values: { colorway: 'moss_amber', accentColor: '', footprintWidth: 4.2, roofStyle: 'flared_gabled', hasAlchemistStall: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Hidden Hermit Hut',
            values: { colorway: 'moss_amber', accentColor: '', footprintWidth: 3.6, roofStyle: 'flared_gabled', hasAlchemistStall: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Arcane Pavilion',
            values: { colorway: 'twilight_plum', accentColor: '', footprintWidth: 4.8, roofStyle: 'pagoda_tiered', hasAlchemistStall: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Potion Shop',
            values: { colorway: 'twilight_plum', accentColor: '#00E5FF', footprintWidth: 4.2, roofStyle: 'pagoda_tiered', hasAlchemistStall: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Wayside Cabin',
            values: { colorway: 'crimson_bazaar', accentColor: '#FF9E2C', footprintWidth: 4.5, roofStyle: 'flared_gabled', hasAlchemistStall: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alchemist_potion_rack', 'enchanted_lantern_post', 'mystic_merchant_cart', 'runic_treasure_coffer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_amber', 'twilight_plum', 'crimson_bazaar'], 'moss_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.6, 4.8, 4.2);
    const roofStyle = pick(options.roofStyle, ['flared_gabled', 'pagoda_tiered'], 'flared_gabled');
    const hasAlchemistStall = options.hasAlchemistStall !== undefined ? Boolean(options.hasAlchemistStall) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasAlchemistStall, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_amber: { plaster: '#EFE6D2', timber: '#6B4628', stone: '#76808C', roof: '#2E6648', cloth: '#C93B4B', moss: '#56A846', glow: '#FF9E2C', potion: '#00E5FF' },
        twilight_plum: { plaster: '#E8E2EE', timber: '#513748', stone: '#686D7E', roof: '#46386A', cloth: '#2F6FD6', moss: '#3B8C5A', glow: '#00E5FF', potion: '#FF3B6B' },
        crimson_bazaar: { plaster: '#F3E7D6', timber: '#5D3620', stone: '#78736E', roof: '#8E323C', cloth: '#D4A24C', moss: '#5B9A42', glow: '#FFBE42', potion: '#3B8C5A' }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallTaper = 0.92;
    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH: 0.22 * S,
        plinthD: 4.85 * S,
        mossCapH: 0.06 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.15 * S,
        roofW: (footprintWidth + 0.95) * S,
        roofD: 4.15 * S,
        pitchH: (roofStyle === 'pagoda_tiered' ? 1.55 : 1.92) * S,
        roofThick: 0.16 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.12) * S,
        doorX: -0.48 * S,
        stallX: (footprintWidth * 0.28 + 0.28) * S,
        stallZ: (3.15 * 0.5 + 0.44) * S
    });

    const matPlaster = makeMat('mat_hut_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_hut_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.02 });
    const matStone = makeMat('mat_hut_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02 });
    const matRoof = makeMat('mat_hut_roof', 'primary_surface', { color: pal.roof, roughness: 0.60, metalness: 0.06, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_hut_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matMoss = makeMat('mat_hut_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matIron = makeMat('mat_hut_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_hut_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_hut_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matPotion = makeMat('mat_hut_potion', 'glass_clear', {
        color: pal.potion, roughness: 0.12, metalness: 0.12,
        emissive: pal.potion, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: pal.potion, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.potion, nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_plaster) matByName.mat_hut_plaster.color.set(p.plaster);
        if (matByName.mat_hut_timber) matByName.mat_hut_timber.color.set(p.timber);
        if (matByName.mat_hut_stone) matByName.mat_hut_stone.color.set(p.stone);
        if (matByName.mat_hut_roof) matByName.mat_hut_roof.color.set(p.roof);
        if (matByName.mat_hut_cloth) matByName.mat_hut_cloth.color.set(p.cloth);
        if (matByName.mat_hut_moss) matByName.mat_hut_moss.color.set(p.moss);
        if (matByName.mat_hut_glow) {
            matByName.mat_hut_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_glow, g, 0.24);
            setNightEmissive(matByName.mat_hut_glow, g, 1.45);
        }
        if (matByName.mat_hut_potion) {
            matByName.mat_hut_potion.color.set(p.potion);
            setDayEmissive(matByName.mat_hut_potion, p.potion, 0.18);
            setNightEmissive(matByName.mat_hut_potion, p.potion, 0.95);
        }
    });

    const clampPlinthX = (x, halfW) => Math.max(-(L.plinthW * 0.5 - halfW - 0.06 * S), Math.min(L.plinthW * 0.5 - halfW - 0.06 * S, x));
    const clampPlinthZ = (z, halfD) => Math.max(-(L.plinthD * 0.5 - halfD - 0.06 * S), Math.min(L.plinthD * 0.5 - halfD - 0.06 * S, z));

    // --- 1. Stepped Miniature Diorama Plinth & Entry Steps ---
    const plinthBase = markNamedPart(makeMesh('hut_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTopY = L.plinthH + L.mossCapH;
    const mossCap = makeMesh('hut_plinth_moss_cap', makeRoundedBox(L.plinthW - 0.16 * S, L.mossCapH + 0.02 * S, L.plinthD - 0.16 * S, 0.04 * S, 2, 2.4), matMoss);
    mossCap.position.set(0, L.plinthH + L.mossCapH * 0.5 - 0.01 * S, 0);
    animGroup.add(mossCap);

    const step1 = makeMesh('hut_entry_step_1', makeRoundedBox(1.12 * S, 0.10 * S, 0.44 * S, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(L.doorX, plinthTopY + 0.03 * S, clampPlinthZ(L.wallD * 0.5 + 0.24 * S, 0.22 * S));
    const step2 = makeMesh('hut_entry_step_2', makeRoundedBox(0.86 * S, 0.07 * S, 0.36 * S, 0.025 * S, 2, 2.5), matStone);
    step2.position.set(L.doorX + 0.06 * S, plinthTopY + 0.015 * S, clampPlinthZ(L.wallD * 0.5 + 0.64 * S, 0.18 * S));
    step2.rotation.y = 0.06;
    animGroup.add(step1, step2);

    // --- 2. Tapered Hut Walls, Stone Dado & Timber Framing ---
    const wallBaseY = plinthTopY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('hut_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('hut_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.54 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5, 0.97), matStone);
    stoneDado.position.set(0, wallBaseY + 0.27 * S, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.wallH + 0.04 * S, 0.22 * S, 0.03 * S, 1, 2.55));
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - wallTaper), L.wallH);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`hut_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.475), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.475));
            p.rotation.z = sx * slopeX;
            p.rotation.x = -sz * slopeZ;
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const tieY = wallBaseY + L.wallH - 0.14 * S;
    const taperAtTie = 1 - (1 - wallTaper) * ((tieY - wallBaseY) / L.wallH);
    const fbBeamGeo = makeRoundedBox(L.wallW * taperAtTie + 0.14 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    const lrBeamGeo = makeRoundedBox(0.14 * S, 0.14 * S, L.wallD * taperAtTie + 0.12 * S, 0.025 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const b = makeMesh(`hut_beam_${sz > 0 ? 'f' : 'b'}`, fbBeamGeo, matTimber);
        b.position.set(0, tieY, sz * (L.wallD * 0.5 * taperAtTie + 0.02 * S));
        animGroup.add(b);
    }
    for (const sx of [-1, 1]) {
        const b = makeMesh(`hut_beam_${sx > 0 ? 'l' : 'r'}`, lrBeamGeo, matTimber);
        b.position.set(sx * (L.wallW * 0.5 * taperAtTie + 0.02 * S), tieY - 0.02 * S, 0);
        animGroup.add(b);
    }
    fbBeamGeo.dispose(); lrBeamGeo.dispose();

    // --- 3. Flared Shingle Roof, Gables & Optional Pagoda Upper Tier ---
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('hut_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('hut_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const finialGeo = makeLatheProfile([[0, 0], [0.09 * S, 0.03 * S], [0.11 * S, 0.14 * S], [0.05 * S, 0.24 * S], [0, 0.30 * S]], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`hut_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sx * (L.roofW * 0.5 + 0.04 * S), roofBaseY + L.pitchH + 0.12 * S, 0);
        fin.rotation.z = -sx * 0.22;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const gHalfD = L.wallD * 0.455;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.44, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`hut_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.43), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    let roofTopMountY = roofBaseY + L.pitchH + 0.18 * S;
    if (roofStyle === 'pagoda_tiered') {
        const tierBaseY = roofBaseY + L.pitchH - 0.18 * S;
        const tierW = L.wallW * 0.56;
        const tierD = L.wallD * 0.54;
        const tierH = 0.62 * S;
        const tierBox = markNamedPart(makeMesh('hut_upper_lantern_box', makeRoundedBox(tierW, tierH, tierD, 0.04 * S, 2, 2.5, 0.94), matTimber));
        tierBox.position.set(0, tierBaseY + tierH * 0.5, 0);
        const tierGlow = makeMesh('hut_upper_lantern_glow', makeRoundedBox(tierW - 0.18 * S, tierH * 0.48, tierD + 0.04 * S, 0.02 * S, 1, 2.6), matGlow, false);
        tierGlow.position.set(0, tierBaseY + tierH * 0.52, 0);
        const upperRoofW = tierW + 0.72 * S;
        const upperRoofD = tierD + 0.72 * S;
        const upperPitchH = 0.84 * S;
        const upperRoof = markNamedPart(makeMesh('hut_upper_flared_roof', makeFlaredRoof(upperRoofW, upperPitchH, upperRoofD, 0.12 * S, 0.09 * S, { ridgeAxis: 'x' }), matRoof));
        upperRoof.position.set(0, tierBaseY + tierH - 0.04 * S, 0);
        const upperCap = makeMesh('hut_upper_ridge_cap', makeRoundedBox(upperRoofW + 0.10 * S, 0.14 * S, 0.16 * S, 0.03 * S, 1, 2.5), matBrass);
        upperCap.position.set(0, tierBaseY + tierH + upperPitchH + 0.02 * S, 0);
        animGroup.add(tierBox, tierGlow, upperRoof, upperCap);
        roofTopMountY = tierBaseY + tierH + upperPitchH + 0.10 * S;
    }

    const roofMossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.4, scaleY: 0.55, scaleZ: 1.15 });
    for (const [mi, mx, mz] of [[1, -L.roofW * 0.28, L.roofD * 0.34], [2, L.roofW * 0.22, -L.roofD * 0.30]]) {
        const rySurf = roofBaseY + evalFlaredRoofY(mx, mz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
        const rm = makeMesh(`hut_roof_moss_${mi}`, roofMossGeo, matMoss);
        rm.position.set(mx, rySurf + 0.04 * S, mz);
        animGroup.add(rm);
    }
    roofMossGeo.dispose();

    // --- 4. Front Recessed Doorway, Porch Awning & Elven Filigree Lintel ---
    const doorFrame = markNamedPart(makeMesh('hut_front_door_frame', makeRecessedPanel(1.06 * S, 1.66 * S, 0.24 * S, 0.10 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + 0.83 * S, L.wallD * 0.5 + 0.03 * S);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('hut_door_leaf', makeRoundedBox(0.80 * S, 1.44 * S, 0.06 * S, 0.02 * S, 1, 2.5), matTimber);
    doorLeaf.position.set(L.doorX, wallBaseY + 0.81 * S, L.wallD * 0.5 + 0.02 * S);
    const doorKnob = makeMesh('hut_door_knob', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
    doorKnob.position.set(L.doorX + 0.26 * S, wallBaseY + 0.78 * S, L.wallD * 0.5 + 0.08 * S);
    animGroup.add(doorLeaf, doorKnob);

    const porchAwning = makeMesh('hut_porch_awning', makeRoundedBox(1.48 * S, 0.11 * S, 0.76 * S, 0.03 * S, 2, 2.4), matCloth);
    porchAwning.position.set(L.doorX, wallBaseY + 1.84 * S, L.wallD * 0.5 + 0.34 * S);
    porchAwning.rotation.x = 0.28;
    animGroup.add(porchAwning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`hut_porch_brace_${sgn > 0 ? 'l' : 'r'}`, [L.doorX + sgn * 0.56 * S, wallBaseY + 1.34 * S, L.wallD * 0.5], [L.doorX + sgn * 0.56 * S, wallBaseY + 1.76 * S, L.wallD * 0.5 + 0.58 * S], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
    }

    const lintelDecalMat = makeCanvasDecal('mat_hut_lintel_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.timber, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('hut_lintel_plaque', doorFrame, lintelDecalMat, [0.46 * S, 0.42 * S], { face: '+z', offsetUV: [0, 0.56 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // --- 5. Four-Sided Glowing Windows (Front, Back, Left, Right) ---
    const winFrameGeo = makeRecessedPanel(0.78 * S, 0.84 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.38 * S;
    const taperAtWin = 1 - (1 - wallTaper) * ((winY - wallBaseY) / L.wallH);
    const winSpecs = [
        [1, L.wallW * 0.24, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, 0, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, -0.15 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.10 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`hut_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`hut_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`hut_win_sill_${wi}`, sillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    // --- 6. Back-3/4 Supply Crates, Barrel, Plinth Bushes & Glowing Mushrooms ---
    const crateGeo = makeRoundedBox(0.56 * S, 0.52 * S, 0.56 * S, 0.04 * S, 2, 2.5);
    const backCrate1 = makeMesh('hut_back_crate_1', crateGeo, matTimber);
    backCrate1.position.set(clampPlinthX(-0.92 * S, 0.28 * S), plinthTopY + 0.25 * S, clampPlinthZ(-L.wallD * 0.5 - 0.36 * S, 0.28 * S));
    backCrate1.rotation.y = 0.12;
    const backCrate2 = makeMesh('hut_back_crate_2', makeRoundedBox(0.44 * S, 0.42 * S, 0.44 * S, 0.035 * S, 2, 2.5), matTimber);
    backCrate2.position.set(clampPlinthX(-0.34 * S, 0.22 * S), plinthTopY + 0.20 * S, clampPlinthZ(-L.wallD * 0.5 - 0.34 * S, 0.22 * S));
    backCrate2.rotation.y = -0.18;
    const barrelGeo = makeLatheProfile([[0, 0], [0.22 * S, 0.02 * S], [0.27 * S, 0.30 * S], [0.22 * S, 0.58 * S], [0, 0.60 * S]], 12);
    const backBarrel = makeMesh('hut_back_barrel', barrelGeo, matTimber);
    backBarrel.position.set(clampPlinthX(0.95 * S, 0.27 * S), plinthTopY - 0.01 * S, clampPlinthZ(-L.wallD * 0.5 - 0.36 * S, 0.27 * S));
    animGroup.add(backCrate1, backCrate2, backBarrel);
    crateGeo.dispose(); barrelGeo.dispose();

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.12 });
    for (const [bi, bx, bz] of [
        [1, clampPlinthX(-L.wallW * 0.44 - 0.22 * S, 0.34 * S), clampPlinthZ(L.wallD * 0.5 + 0.24 * S, 0.32 * S)],
        [2, clampPlinthX(L.wallW * 0.46 + 0.22 * S, 0.34 * S), clampPlinthZ(-0.22 * S, 0.32 * S)],
        [3, clampPlinthX(-L.wallW * 0.46 - 0.22 * S, 0.34 * S), clampPlinthZ(-0.65 * S, 0.32 * S)]
    ]) {
        const bush = makeMesh(`hut_bush_${bi}`, bushGeo, matMoss);
        bush.position.set(bx, plinthTopY + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    const shroomStemGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.01 * S], [0.045 * S, 0.18 * S], [0, 0.20 * S]], 8);
    const shroomCapGeo = makeLatheProfile([[0, 0], [0.15 * S, 0.02 * S], [0.13 * S, 0.10 * S], [0.06 * S, 0.16 * S], [0, 0.18 * S]], 10);
    for (const [si, sx, sz, sc] of [
        [1, clampPlinthX(-L.wallW * 0.42 - 0.20 * S, 0.18 * S), clampPlinthZ(0.42 * S, 0.18 * S), 1.0],
        [2, clampPlinthX(-L.wallW * 0.42 - 0.02 * S, 0.15 * S), clampPlinthZ(0.68 * S, 0.15 * S), 0.78]
    ]) {
        const stem = makeMesh(`hut_shroom_stem_${si}`, shroomStemGeo, matPlaster);
        stem.position.set(sx, plinthTopY - 0.01 * S, sz);
        stem.scale.setScalar(sc);
        const cap = makeMesh(`hut_shroom_cap_${si}`, shroomCapGeo, matGlow, false);
        cap.position.set(sx, plinthTopY + 0.16 * S * sc, sz);
        cap.scale.setScalar(sc);
        animGroup.add(stem, cap);
    }
    shroomStemGeo.dispose(); shroomCapGeo.dispose();

    // --- 7. Hero Asymmetric Alchemist Stall, Crooked Chimney & Hanging Rune Sign ---
    if (hasAlchemistStall) {
        const chimX = -L.wallW * 0.30;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.42 * S;
        const chimney = markNamedPart(makeMesh('hut_chimney_shaft', makeRoundedBox(0.64 * S, chimH, 0.64 * S, 0.05 * S, 2, 2.5, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCollar = makeMesh('hut_chimney_collar', makeRoundedBox(0.74 * S, 0.16 * S, 0.74 * S, 0.03 * S, 2, 2.5), matStone);
        chimCollar.position.set(chimX, wallBaseY + chimH - 0.22 * S, chimZ);
        const chimCap = makeMesh('hut_chimney_cap', makeRoundedBox(0.82 * S, 0.15 * S, 0.82 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.05 * S, chimZ);
        animGroup.add(chimney, chimCollar, chimCap);

        const stX = clampPlinthX(L.stallX, 0.72 * S);
        const stZ = clampPlinthZ(L.stallZ, 0.34 * S);
        const counterBody = markNamedPart(makeMesh('shop_counter_body', makeRoundedBox(1.32 * S, 0.74 * S, 0.56 * S, 0.04 * S, 2, 2.5), matTimber));
        counterBody.position.set(stX, plinthTopY + 0.36 * S, stZ);
        const counterTop = makeMesh('shop_counter_top', makeRoundedBox(1.44 * S, 0.10 * S, 0.66 * S, 0.03 * S, 2, 2.5), matTimber);
        counterTop.position.set(stX, plinthTopY + 0.76 * S, stZ);
        const stallAwning = markNamedPart(makeMesh('shop_stall_awning', makeRoundedBox(1.52 * S, 0.11 * S, 0.84 * S, 0.03 * S, 2, 2.4), matCloth));
        stallAwning.position.set(stX, plinthTopY + 1.88 * S, stZ + 0.04 * S);
        stallAwning.rotation.x = 0.26;
        animGroup.add(counterBody, counterTop, stallAwning);

        for (const [pi, dx] of [[1, -0.58 * S], [2, 0.58 * S]]) {
            makeStrutBetween(`shop_stall_post_${pi}`, [stX + dx, plinthTopY + 0.76 * S, stZ + 0.24 * S], [stX + dx, plinthTopY + 1.80 * S, stZ + 0.24 * S], 0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        }

        const flaskGeo = makeLatheProfile([[0, 0], [0.09 * S, 0.02 * S], [0.11 * S, 0.11 * S], [0.045 * S, 0.20 * S], [0.055 * S, 0.25 * S], [0, 0.26 * S]], 10);
        const counterSurfY = plinthTopY + 0.81 * S;
        for (const [fi, fx, fz, fScale] of [
            [1, stX - 0.36 * S, stZ + 0.06 * S, 1.0],
            [2, stX - 0.12 * S, stZ - 0.04 * S, 0.85],
            [3, stX + 0.10 * S, stZ + 0.08 * S, 1.12]
        ]) {
            const flask = makeMesh(`shop_potion_${fi}`, flaskGeo, fi === 2 ? matGlow : matPotion, false);
            flask.position.set(fx, counterSurfY - 0.01 * S, fz);
            flask.scale.setScalar(fScale);
            animGroup.add(flask);
        }
        flaskGeo.dispose();

        const coffer = makeMesh('shop_coffer', makeRoundedBox(0.32 * S, 0.22 * S, 0.22 * S, 0.03 * S, 2, 2.5), matBrass);
        coffer.position.set(stX + 0.42 * S, counterSurfY + 0.10 * S, stZ);
        coffer.rotation.y = -0.18;
        animGroup.add(coffer);

        const signX = L.wallW * 0.44;
        const signArmZ0 = L.wallD * 0.46;
        const signArmZ1 = clampPlinthZ(L.wallD * 0.5 + 0.68 * S, 0.12 * S);
        const signMidZ = (signArmZ0 + signArmZ1) * 0.5 + 0.12 * S;
        makeStrutBetween('shop_sign_arm', [signX, wallBaseY + 2.14 * S, signArmZ0], [signX, wallBaseY + 2.14 * S, signArmZ1], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('shop_sign_board', makeRoundedBox(0.10 * S, 0.46 * S, 0.62 * S, 0.02 * S, 2, 2.5), matTimber));
        signBoard.position.set(signX, wallBaseY + 1.68 * S, signMidZ);
        animGroup.add(signBoard);
        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`shop_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signX, wallBaseY + 2.14 * S, signMidZ + dz], [signX, wallBaseY + 1.90 * S, signMidZ + dz], 0.013 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const signEmblemMat = makeCanvasDecal('mat_shop_sign_emblem', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2B1F1A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(20, 20, w - 40, h - 40);
            ctx2d.fillStyle = '#00E5FF';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.56, w * 0.22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#E6B84C';
            ctx2d.fillRect(w * 0.43, h * 0.22, w * 0.14, h * 0.16);
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillText('SHOP', w * 0.5, h * 0.90, w * 0.78);
        }, { width: 512, height: 512, roughness: 0.34, metalness: 0.14, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true });
        mountSurfaceDecal('shop_sign_emblem_l', signBoard, signEmblemMat, [0.50 * S, 0.36 * S], { face: '+x', surfaceOffset: 0.008 * S, parent: animGroup });
        mountSurfaceDecal('shop_sign_emblem_r', signBoard, signEmblemMat, [0.50 * S, 0.36 * S], { face: '-x', surfaceOffset: 0.008 * S, parent: animGroup });

        const lanX = L.doorX - 0.58 * S;
        const lanZ = L.wallD * 0.5 + 0.54 * S;
        makeStrutBetween('shop_lantern_chain', [lanX, wallBaseY + 1.74 * S, lanZ], [lanX, wallBaseY + 1.48 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lanCap = makeMesh('shop_lantern_cap', makeLatheProfile([[0, 0], [0.14 * S, 0.02 * S], [0.06 * S, 0.10 * S], [0, 0.12 * S]], 8), matIron);
        lanCap.position.set(lanX, wallBaseY + 1.42 * S, lanZ);
        const lanCore = makeMesh('shop_lantern_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false);
        lanCore.position.set(lanX, wallBaseY + 1.32 * S, lanZ);
        animGroup.add(lanCap, lanCore);

        addSocket('tabletop_center', animGroup, [stX, counterSurfY, stZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    }

    // --- 8. Standard Building Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [L.doorX, plinthTopY, clampPlinthZ(L.wallD * 0.5 + 0.36 * S, 0.15 * S)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBase, wallMesh, stoneDado], { name: 'col_hut_body', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_hut_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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