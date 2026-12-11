// Asset: gold_bank_building | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Monumental neoclassical & Art-Deco Gold Reserve Bank landmark (28.6m hero) with fluted portico, recessed vault entry, tiered setbacks, gilded ribbed dome, and asymmetric bullion loading annex.

export const meta = {
    id: 'gold_bank_building',
    name: 'Grand Gold Reserve Bank',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'bank', 'gold', 'vault', 'neoclassical', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_gold', options: ['imperial_gold', 'obsidian_bullion', 'emerald_treasury'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Gold Reserve', values: { colorway: 'imperial_gold', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Emerald Branch Bank', values: { colorway: 'emerald_treasury', accentColor: '', spireRatio: 0.9, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Bullion Citadel', values: { colorway: 'imperial_gold', accentColor: '', spireRatio: 1.15, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Obsidian Night Treasury', values: { colorway: 'obsidian_bullion', accentColor: '#FFBE42', spireRatio: 1.05, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Modern Bullion Exchange', values: { colorway: 'obsidian_bullion', accentColor: '#00E5FF', spireRatio: 0.95, tierSegments: 2, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['armored_bullion_van', 'golden_city_asphalt_road', 'vault_gold_bullion_pallet', 'civic_clock_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeSubdividedSheet, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'obsidian_bullion', 'emerald_treasury'], 'imperial_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 3, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_gold: { stone: '#EFE7D6', granite: '#525964', gold: '#E0AE42', bronze: '#8C6239', banner: '#9E2A3B', winDay: '#3B4D5E', glow: '#FFAE34' },
        obsidian_bullion: { stone: '#363C47', granite: '#232830', gold: '#E6B64C', bronze: '#7A5B32', banner: '#2F5FA8', winDay: '#2C3D4F', glow: '#FFBE42' },
        emerald_treasury: { stone: '#E4DFD3', granite: '#2E473E', gold: '#D8A648', bronze: '#6A5334', banner: '#2E6F52', winDay: '#324B4A', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseStepH = 0.48 * S;
    const plinthH = 1.52 * S;
    const plinthTopY = baseStepH + plinthH - 0.04 * S;
    const podiumH = 8.8 * S;
    const podiumTopY = plinthTopY + podiumH - 0.04 * S;
    const midTierH = 7.2 * S;
    const midTopY = podiumTopY + midTierH - 0.04 * S;
    const upperTierH = tierSegments >= 3 ? 3.6 * S * spireRatio : 0;
    const upperTopY = midTopY + upperTierH - (tierSegments >= 3 ? 0.04 * S : 0);
    const domeH = 3.6 * S * spireRatio;
    const spireH = 3.4 * S * spireRatio;

    const L = strictLayout({
        S, tierSegments,
        baseStepW: 15.6 * S, baseStepD: 14.4 * S, baseStepH,
        plinthW: 14.4 * S, plinthD: 13.2 * S, plinthH, plinthTopY,
        podiumW: 11.4 * S, podiumD: 10.2 * S, podiumH, podiumTopY,
        porticoW: 8.6 * S, porticoD: 2.3 * S,
        midTierW: 8.6 * S, midTierD: 7.8 * S, midTierH, midTopY,
        upperTierW: 6.2 * S, upperTierD: 5.8 * S, upperTierH, upperTopY,
        rDome: 2.55 * S, domeH, spireH,
        crownBaseY: upperTopY,
        spireBaseY: upperTopY + domeH - 0.08 * S,
        spireTipY: upperTopY + domeH + spireH - 0.10 * S
    });

    const matStone = makeMat('mat_bank_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matGranite = makeMat('mat_bank_granite', 'stone_mineral', {
        color: pal.granite, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_bank_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBronze = makeMat('mat_bank_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBanner = makeMat('mat_bank_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWindow = makeMat('mat_bank_window', 'emissive_core', {
        color: pal.winDay, roughness: 0.12, metalness: 0.18,
        emissive: nightMode ? glowHex : pal.winDay,
        emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: pal.winDay, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_bank_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bank_stone) matByName.mat_bank_stone.color.set(p.stone);
        if (matByName.mat_bank_granite) matByName.mat_bank_granite.color.set(p.granite);
        if (matByName.mat_bank_gold) matByName.mat_bank_gold.color.set(p.gold);
        if (matByName.mat_bank_bronze) matByName.mat_bank_bronze.color.set(p.bronze);
        if (matByName.mat_bank_banner) matByName.mat_bank_banner.color.set(p.banner);
        if (matByName.mat_bank_window) {
            matByName.mat_bank_window.color.set(p.winDay);
            setDayEmissive(matByName.mat_bank_window, p.winDay, 0.16);
            setNightEmissive(matByName.mat_bank_window, g, 1.35);
        }
        if (matByName.mat_bank_beacon) {
            matByName.mat_bank_beacon.color.set(g);
            setDayEmissive(matByName.mat_bank_beacon, g, 0.42);
            setNightEmissive(matByName.mat_bank_beacon, g, 1.75);
        }
    });

    // 1. Stepped Plinth & Monumental Front Staircase
    const baseStep = markNamedPart(makeMesh('bank_base_step', makeRoundedBox(L.baseStepW, L.baseStepH, L.baseStepD, 0.10 * S, 2, 2.5), matStone));
    baseStep.position.set(0, L.baseStepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('bank_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.5), matGranite));
    plinth.position.set(0, L.baseStepH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh('bank_plinth_gold_trim', makeRoundedBox(L.plinthW + 0.18 * S, 0.22 * S, L.plinthD + 0.18 * S, 0.05 * S, 1, 2.5), matGold);
    plinthCap.position.set(0, L.plinthTopY - 0.06 * S, 0);
    animGroup.add(plinthCap);

    for (let si = 0; si < 4; si++) {
        const sw = (7.4 - si * 0.26) * S;
        const sh = (L.plinthTopY / 4) + 0.02 * S;
        const sd = (1.65 - si * 0.34) * S;
        const stair = makeMesh(`bank_front_stair_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.05 * S, 1, 2.5), si % 2 === 0 ? matStone : matGranite);
        stair.position.set(0, sh * 0.5 + si * (L.plinthTopY / 4) - 0.02 * S, L.plinthD * 0.5 + sd * 0.5 - 0.06 * S);
        animGroup.add(stair);
    }

    const cheekGeo = makeRoundedBox(0.56 * S, L.plinthTopY + 0.36 * S, 1.85 * S, 0.08 * S, 1, 2.5);
    const ingotFinialGeo = makeBeveledExtrude([[-0.22 * S, -0.14 * S], [0.22 * S, -0.14 * S], [0.15 * S, 0.16 * S], [-0.15 * S, 0.16 * S]], 0.56 * S, 0.04 * S, { axis: 'z', bevelSegments: 2 });
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`bank_stair_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matGranite);
        cheek.position.set(sx * 3.98 * S, (L.plinthTopY + 0.36 * S) * 0.5, L.plinthD * 0.5 + 0.78 * S);
        animGroup.add(cheek);
        const finial = makeMesh(`bank_stair_ingot_${sx > 0 ? 'l' : 'r'}`, ingotFinialGeo, matGold);
        finial.position.set(sx * 3.98 * S, L.plinthTopY + 0.48 * S, L.plinthD * 0.5 + 1.05 * S);
        animGroup.add(finial);
    }
    cheekGeo.dispose();
    ingotFinialGeo.dispose();

    // 2. Main Neoclassical Bank Hall Podium
    const podium = markNamedPart(makeMesh('bank_main_podium', bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.16 * S, 2, 2.5, 0.96)), matStone));
    podium.position.set(0, L.plinthTopY + L.podiumH * 0.5, 0);
    animGroup.add(podium);

    const podiumDado = makeMesh('bank_podium_dado', makeRoundedBox(L.podiumW + 0.18 * S, 1.6 * S, L.podiumD + 0.18 * S, 0.08 * S, 1, 2.5), matGranite);
    podiumDado.position.set(0, L.plinthTopY + 0.78 * S, 0);
    animGroup.add(podiumDado);

    const podiumCornice = markNamedPart(makeMesh('bank_podium_cornice', makeRoundedBox(L.podiumW + 0.62 * S, 0.58 * S, L.podiumD + 0.62 * S, 0.10 * S, 2, 2.5), matGold));
    podiumCornice.position.set(0, L.podiumTopY - 0.18 * S, 0);
    animGroup.add(podiumCornice);

    const podiumParapet = makeMesh('bank_podium_parapet', makeRoundedBox(L.podiumW + 0.24 * S, 0.64 * S, L.podiumD + 0.24 * S, 0.08 * S, 1, 2.5), matStone);
    podiumParapet.position.set(0, L.podiumTopY + 0.26 * S, 0);
    animGroup.add(podiumParapet);

    // 3. Recessed Golden Vault Entrance Portal (+Z)
    const vaultFrame = markNamedPart(makeMesh('bank_vault_portal_frame', makeRecessedPanel(3.8 * S, 4.4 * S, 0.85 * S, 0.42 * S, 0.56 * S, 0.06 * S), matBronze));
    vaultFrame.position.set(0, L.plinthTopY + 2.2 * S, L.podiumD * 0.5 + 0.12 * S);
    animGroup.add(vaultFrame);

    const vaultDoorGeo = makeRoundedBox(1.38 * S, 3.45 * S, 0.22 * S, 0.05 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const doorLeaf = makeMesh(`bank_vault_door_${sx > 0 ? 'l' : 'r'}`, vaultDoorGeo, matGold);
        doorLeaf.position.set(sx * 0.74 * S, L.plinthTopY + 2.15 * S, L.podiumD * 0.5 + 0.16 * S);
        animGroup.add(doorLeaf);
    }
    vaultDoorGeo.dispose();

    const vaultWheelGeo = makeLatheProfile([
        [0, -0.10 * S], [0.56 * S, -0.10 * S], [0.62 * S, 0], [0.56 * S, 0.10 * S],
        [0.40 * S, 0.10 * S], [0.36 * S, 0.14 * S], [0, 0.14 * S]
    ], 16);
    vaultWheelGeo.rotateX(Math.PI * 0.5);
    const vaultWheel = markNamedPart(makeMesh('bank_vault_wheel_emblem', vaultWheelGeo, matBronze));
    vaultWheel.position.set(0, L.plinthTopY + 2.25 * S, L.podiumD * 0.5 + 0.34 * S);
    animGroup.add(vaultWheel);
    vaultWheelGeo.dispose();

    const portalTransom = makeMesh('bank_portal_transom_glow', makeRoundedBox(2.9 * S, 0.65 * S, 0.16 * S, 0.04 * S, 1, 2.5), matWindow, false);
    portalTransom.position.set(0, L.plinthTopY + 4.78 * S, L.podiumD * 0.5 + 0.18 * S);
    animGroup.add(portalTransom);

    // 4. Grand Neoclassical Portico (4 Fluted Columns, Entablature, Pediment & 512px Sign Plaque)
    const porticoDeck = makeMesh('bank_portico_deck', makeRoundedBox(L.porticoW + 0.6 * S, 0.34 * S, L.porticoD + 0.4 * S, 0.06 * S, 1, 2.5), matStone);
    porticoDeck.position.set(0, L.plinthTopY + 0.14 * S, L.podiumD * 0.5 + L.porticoD * 0.5 - 0.18 * S);
    animGroup.add(porticoDeck);

    const colH = 6.25 * S;
    const rCol = 0.44 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [rCol * 1.38, 0], [rCol * 1.38, 0.28 * S], [rCol * 1.18, 0.44 * S],
        [rCol * 1.02, 0.60 * S], [rCol * 0.90, colH - 0.64 * S], [rCol * 1.15, colH - 0.36 * S],
        [rCol * 1.40, colH - 0.18 * S], [rCol * 1.40, colH], [0, colH]
    ], 12);
    for (const [ci, cx] of [-3.4, -1.35, 1.35, 3.4].entries()) {
        const col = markNamedPart(makeMesh(`bank_portico_column_${ci + 1}`, colGeo, ci === 1 || ci === 2 ? matGold : matStone));
        col.position.set(cx * S, L.plinthTopY + 0.26 * S, L.podiumD * 0.5 + L.porticoD - 0.58 * S);
        animGroup.add(col);
    }
    colGeo.dispose();

    const entabY = L.plinthTopY + 0.26 * S + colH + 0.48 * S;
    const entablature = markNamedPart(makeMesh('bank_portico_entablature', makeRoundedBox(L.porticoW + 0.55 * S, 1.04 * S, L.porticoD + 0.55 * S, 0.08 * S, 2, 2.5), matStone));
    entablature.position.set(0, entabY, L.podiumD * 0.5 + L.porticoD * 0.5 - 0.15 * S);
    animGroup.add(entablature);

    const pedimentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-(L.porticoW * 0.5 + 0.48 * S), 0],
        [(L.porticoW * 0.5 + 0.48 * S), 0],
        [0, 2.05 * S]
    ], L.porticoD + 0.38 * S, 0.10 * S, { axis: 'z', bevelSegments: 2 }));
    const pediment = markNamedPart(makeMesh('bank_portico_pediment', pedimentGeo, matGold));
    pediment.position.set(0, entabY + 0.50 * S, L.podiumD * 0.5 + L.porticoD * 0.5 - 0.15 * S);
    animGroup.add(pediment);
    pedimentGeo.dispose();

    const matFriezePlaque = makeCanvasDecal('mat_bank_frieze_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 58px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GOLD RESERVE BANK', w * 0.5, h * 0.52, w - 76);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(46, h - 34, w - 92, 10);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('bank_frieze_sign_decal', entablature, matFriezePlaque, [L.porticoW * 0.84, 0.78 * S], { face: '+z', surfaceOffset: 0.022 * S, parent: animGroup });

    // 5. Podium Corner Pilasters & Tall Recessed Windows (Left, Right & Back for 360-deg Polish)
    const podPilGeo = makeRoundedBox(0.88 * S, L.podiumH - 0.45 * S, 0.88 * S, 0.10 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`bank_podium_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, podPilGeo, matGranite);
            pil.position.set(sx * (L.podiumW * 0.48), L.plinthTopY + L.podiumH * 0.5, sz * (L.podiumD * 0.48));
            animGroup.add(pil);
        }
    }
    podPilGeo.dispose();

    const sideWinFrameGeo = makeRecessedPanel(0.42 * S, 4.6 * S, 1.38 * S, 0.22 * S, 0.24 * S, 0.04 * S, { upAxis: '+x' });
    const sideWinPaneGeo = makeRoundedBox(0.14 * S, 4.05 * S, 0.88 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const [wi, wz] of [-2.8, 0, 2.8].entries()) {
            const frame = makeMesh(`bank_side_win_frame_${sx > 0 ? 'l' : 'r'}_${wi + 1}`, sideWinFrameGeo, matBronze);
            frame.position.set(sx * (L.podiumW * 0.5 - 0.04 * S), L.plinthTopY + 4.8 * S, wz * S);
            if (sx < 0) frame.rotation.y = Math.PI;
            animGroup.add(frame);
            const pane = makeMesh(`bank_side_win_pane_${sx > 0 ? 'l' : 'r'}_${wi + 1}`, sideWinPaneGeo, matWindow, false);
            pane.position.set(sx * (L.podiumW * 0.5 + 0.04 * S), L.plinthTopY + 4.8 * S, wz * S);
            animGroup.add(pane);
        }
    }
    sideWinFrameGeo.dispose();
    sideWinPaneGeo.dispose();

    const backWinFrameGeo = makeRecessedPanel(1.55 * S, 4.6 * S, 0.42 * S, 0.22 * S, 0.24 * S, 0.04 * S, { upAxis: '-z' });
    const backWinPaneGeo = makeRoundedBox(1.05 * S, 4.05 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    for (const [bi, bx] of [-3.1, 0, 3.1].entries()) {
        const bFrame = makeMesh(`bank_rear_win_frame_${bi + 1}`, backWinFrameGeo, matBronze);
        bFrame.position.set(bx * S, L.plinthTopY + 4.8 * S, -(L.podiumD * 0.5 - 0.04 * S));
        animGroup.add(bFrame);
        const bPane = makeMesh(`bank_rear_win_pane_${bi + 1}`, backWinPaneGeo, matWindow, false);
        bPane.position.set(bx * S, L.plinthTopY + 4.8 * S, -(L.podiumD * 0.5 + 0.04 * S));
        animGroup.add(bPane);
    }
    backWinFrameGeo.dispose();
    backWinPaneGeo.dispose();

    // 6. Hero Asymmetric Accent #1: Armored Bullion Loading Canopy Annex (-X Side)
    const annexW = 1.65 * S;
    const annexD = 4.2 * S;
    const annexBay = markNamedPart(makeMesh('bank_bullion_annex_bay', makeRecessedPanel(0.55 * S, 2.9 * S, 2.6 * S, 0.26 * S, 0.34 * S, 0.05 * S, { upAxis: '-x' }), matGranite));
    annexBay.position.set(-(L.podiumW * 0.5 + 0.06 * S), L.plinthTopY + 1.48 * S, -0.4 * S);
    animGroup.add(annexBay);

    const annexCanopy = markNamedPart(makeMesh('bank_bullion_canopy', makeRoundedBox(annexW, 0.32 * S, annexD, 0.06 * S, 1, 2.5), matGold));
    annexCanopy.position.set(-(L.podiumW * 0.5 + annexW * 0.5 - 0.08 * S), L.plinthTopY + 3.25 * S, -0.4 * S);
    animGroup.add(annexCanopy);

    for (const sz of [-1, 1]) {
        const zStrut = -0.4 * S + sz * 1.65 * S;
        const strut = makeStrutBetween(
            `bank_annex_strut_${sz > 0 ? 'f' : 'b'}`,
            [-(L.podiumW * 0.5 - 0.05 * S), L.plinthTopY + 4.45 * S, zStrut],
            [-(L.podiumW * 0.5 + annexW - 0.22 * S), L.plinthTopY + 3.28 * S, zStrut],
            0.09 * S, matBronze, { embed: 0.08 * S, radialSeg: 8 }
        );
        animGroup.add(strut);
    }

    // 7. Second-Tier Treasury Tower
    const midTier = markNamedPart(makeMesh('bank_mid_treasury_tower', bakeConvexEdgeHighlight(makeRoundedBox(L.midTierW, L.midTierH, L.midTierD, 0.14 * S, 2, 2.5, 0.94)), matStone));
    midTier.position.set(0, L.podiumTopY + L.midTierH * 0.5, 0);
    animGroup.add(midTier);

    const midCornice = makeMesh('bank_mid_gold_cornice', makeRoundedBox(L.midTierW + 0.44 * S, 0.44 * S, L.midTierD + 0.44 * S, 0.08 * S, 1, 2.5), matGold);
    midCornice.position.set(0, L.midTopY - 0.16 * S, 0);
    animGroup.add(midCornice);

    const midPilGeo = makeRoundedBox(0.68 * S, L.midTierH - 0.36 * S, 0.68 * S, 0.08 * S, 1, 2.5);
    const urnGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.24 * S, 0.28 * S], [0.44 * S, 0.68 * S], [0.36 * S, 1.05 * S], [0.18 * S, 1.24 * S], [0, 1.38 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const mp = makeMesh(`bank_mid_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, midPilGeo, matGranite);
            mp.position.set(sx * (L.midTierW * 0.47), L.podiumTopY + L.midTierH * 0.5, sz * (L.midTierD * 0.47));
            animGroup.add(mp);
            const urn = makeMesh(`bank_podium_urn_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, urnGeo, matGold);
            urn.position.set(sx * (L.podiumW * 0.44), L.podiumTopY + 0.54 * S, sz * (L.podiumD * 0.44));
            animGroup.add(urn);
        }
    }
    midPilGeo.dispose();
    urnGeo.dispose();

    const midWinGeo = makeRoundedBox(0.92 * S, 4.2 * S, 0.18 * S, 0.04 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        for (const [mi, mx] of [-2.1, 0, 2.1].entries()) {
            const mw = makeMesh(`bank_mid_win_${sz > 0 ? 'f' : 'b'}_${mi + 1}`, midWinGeo, matWindow, false);
            mw.position.set(mx * S, L.podiumTopY + L.midTierH * 0.50, sz * (L.midTierD * 0.5 - 0.02 * S));
            animGroup.add(mw);
        }
    }
    for (const sx of [-1, 1]) {
        for (const [mi, mz] of [-1.75, 1.75].entries()) {
            const mw = makeMesh(`bank_mid_side_win_${sx > 0 ? 'l' : 'r'}_${mi + 1}`, midWinGeo, matWindow, false);
            mw.position.set(sx * (L.midTierW * 0.5 - 0.02 * S), L.podiumTopY + L.midTierH * 0.50, mz * S);
            mw.rotation.y = Math.PI * 0.5;
            animGroup.add(mw);
        }
    }
    midWinGeo.dispose();

    // 8. Hero Asymmetric Accent #2: Rooftop Reserve Flagpole & Gold Banner (+X Podium Parapet)
    const poleH = 4.6 * S;
    const flagpole = makeStrutBetween(
        'bank_rooftop_flagpole',
        [L.podiumW * 0.40, L.podiumTopY + 0.42 * S, L.podiumD * 0.28],
        [L.podiumW * 0.40, L.podiumTopY + 0.42 * S + poleH, L.podiumD * 0.28],
        [0.10 * S, 0.06 * S], matGold, { embed: 0.10 * S, radialSeg: 8 }
    );
    animGroup.add(flagpole);

    const bannerGeo = makeSubdividedSheet(1.65 * S, 1.05 * S, 0.05 * S, {
        segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.92, curveZ: 0.14 * S, pleatAmp: 0.05 * S, pleatCount: 2, centered: false
    });
    const banner = markNamedPart(makeMesh('bank_reserve_banner', bannerGeo, matBanner));
    banner.position.set(L.podiumW * 0.40 + 0.84 * S, L.podiumTopY + 0.42 * S + poleH - 0.22 * S, L.podiumD * 0.28);
    animGroup.add(banner);
    bannerGeo.dispose();

    // 9. Optional 3rd Tier: Art-Deco Bullion Crown & Gold Clock Medallions
    if (L.tierSegments >= 3) {
        const upperTier = markNamedPart(makeMesh('bank_upper_vault_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.upperTierW, L.upperTierH, L.upperTierD, 0.12 * S, 2, 2.5, 0.92)), matGranite));
        upperTier.position.set(0, L.midTopY + L.upperTierH * 0.5, 0);
        animGroup.add(upperTier);

        const upperCornice = makeMesh('bank_upper_gold_cornice', makeRoundedBox(L.upperTierW + 0.36 * S, 0.36 * S, L.upperTierD + 0.36 * S, 0.07 * S, 1, 2.5), matGold);
        upperCornice.position.set(0, L.upperTopY - 0.14 * S, 0);
        animGroup.add(upperCornice);

        const finGeo = makeRoundedBox(0.34 * S, L.upperTierH * 0.86, 0.52 * S, 0.06 * S, 1, 2.5, 0.72);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const fin = makeMesh(`bank_crown_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finGeo, matGold);
                fin.position.set(sx * (L.upperTierW * 0.46), L.midTopY + L.upperTierH * 0.46, sz * (L.upperTierD * 0.46));
                animGroup.add(fin);
            }
        }
        finGeo.dispose();

        const clockBezelGeo = makeLatheProfile([
            [0, -0.14 * S], [1.08 * S, -0.14 * S], [1.14 * S, 0], [1.06 * S, 0.14 * S], [0, 0.14 * S]
        ], 20);
        clockBezelGeo.rotateX(Math.PI * 0.5);
        const matClockFace = makeCanvasDecal('mat_bank_clock_face', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const r = w * 0.46;
            ctx2d.fillStyle = '#1C222B';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.gold;
            ctx2d.lineWidth = 14;
            ctx2d.stroke();
            for (let ti = 0; ti < 12; ti++) {
                const ang = (ti / 12) * Math.PI * 2;
                ctx2d.strokeStyle = ti % 3 === 0 ? glowHex : pal.gold;
                ctx2d.lineWidth = ti % 3 === 0 ? 10 : 5;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72);
                ctx2d.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
                ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#FFF6E5';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx, cy - r * 0.58);
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + r * 0.42, cy - r * 0.16);
            ctx2d.stroke();
        }, { size: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });

        for (const sz of [-1, 1]) {
            const bezel = makeMesh(`bank_clock_bezel_${sz > 0 ? 'f' : 'b'}`, clockBezelGeo, matGold);
            bezel.position.set(0, L.midTopY + L.upperTierH * 0.50, sz * (L.upperTierD * 0.5 + 0.04 * S));
            animGroup.add(bezel);
            mountSurfaceDecal(`bank_clock_dial_${sz > 0 ? 'f' : 'b'}`, bezel, matClockFace, [1.86 * S, 1.86 * S], {
                face: sz > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.020 * S, parent: animGroup
            });
        }
        clockBezelGeo.dispose();
    }

    // 10. Ribbed Golden Reserve Dome, Helical Accent Band & Finial Spire
    const domeGeo = makeLatheProfile([
        [0, 0], [L.rDome * 1.06, 0], [L.rDome * 1.06, 0.55 * S], [L.rDome * 0.98, 0.72 * S],
        [L.rDome * 0.94, L.domeH * 0.35], [L.rDome * 0.78, L.domeH * 0.64],
        [L.rDome * 0.46, L.domeH * 0.86], [L.rDome * 0.26, L.domeH], [0, L.domeH]
    ], 18);
    const dome = markNamedPart(makeMesh('bank_golden_dome', domeGeo, matGold));
    dome.position.set(0, L.crownBaseY - 0.04 * S, 0);
    animGroup.add(dome);
    domeGeo.dispose();

    const domeCollar = makeMesh('bank_dome_drum_collar', makeRoundedBox(L.rDome * 2.18, 0.42 * S, L.rDome * 2.18, 0.08 * S, 1, 2.5), matBronze);
    domeCollar.position.set(0, L.crownBaseY + 0.16 * S, 0);
    animGroup.add(domeCollar);

    const spireGeo = makeLatheProfile([
        [0, 0], [0.64 * S, 0], [0.54 * S, 0.48 * S], [0.36 * S, 0.95 * S],
        [0.24 * S, L.spireH * 0.58], [0.10 * S, L.spireH * 0.92], [0, L.spireH]
    ], 12);
    const spire = markNamedPart(makeMesh('bank_finial_spire', spireGeo, matGold));
    spire.position.set(0, L.spireBaseY, 0);
    animGroup.add(spire);
    spireGeo.dispose();

    const spireRibbonGeo = wrapRibbonOnSurface(
        (y, t) => (0.58 * S) * (1 - 0.72 * t) + 0.05 * S,
        L.spireBaseY + 0.35 * S,
        L.spireBaseY + L.spireH * 0.76,
        { turns: 1.5, samples: 24, thickness: 0.09 * S, width: 0.20 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('bank_spire_ribbon', spireRibbonGeo, matBronze)));
    spireRibbonGeo.dispose();

    const beacon = markNamedPart(makeMesh('bank_aviation_beacon', new THREE.SphereGeometry(0.32 * S, 10, 8), matBeacon, false));
    beacon.position.set(0, L.spireTipY + 0.22 * S, 0);
    animGroup.add(beacon);

    // 11. Optional Architectural Floodlights & Perimeter Security Bollards
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.56 * S, 0.88 * S, 0.56 * S, 0.08 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fx, fz] of [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]]) {
            const post = makeMesh(`bank_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampGeo, matGranite);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`bank_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matBeacon, false);
            lens.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // 12. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthD * 0.5 + 1.55 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.spireTipY + 0.60 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([baseStep, plinth], { name: 'col_bank_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([podium, entablature, pediment], { name: 'col_bank_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([midTier, dome, spire], { name: 'col_bank_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}