// Asset: city_shopping_mall | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'city_shopping_mall',
    name: 'Grand Galleria Shopping Mall',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 13.5,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['world_landmark', 'night_beacon', 'commercial_hub'],
    sceneTags: ['landmark', 'shopping_mall', 'galleria', 'retail', 'city', 'architecture', 'commercial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pearl_champagne', options: ['pearl_champagne', 'slate_cyan', 'terracotta_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4 },
        atriumHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasPlazaCanopyAndBillboards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Pearl Champagne Galleria',
            values: { colorway: 'pearl_champagne', accentColor: '', floors: 3, atriumHeightRatio: 1.0, hasPlazaCanopyAndBillboards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Boutique Terrace Mall',
            values: { colorway: 'terracotta_gold', accentColor: '', floors: 2, atriumHeightRatio: 0.88, hasPlazaCanopyAndBillboards: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Metro Megamall',
            values: { colorway: 'pearl_champagne', accentColor: '#FF9E2C', floors: 4, atriumHeightRatio: 1.15, hasPlazaCanopyAndBillboards: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Night Neon Galleria',
            values: { colorway: 'slate_cyan', accentColor: '#00E5FF', floors: 3, atriumHeightRatio: 1.05, hasPlazaCanopyAndBillboards: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Slate Plaza',
            values: { colorway: 'slate_cyan', accentColor: '#FF3B6B', floors: 4, atriumHeightRatio: 0.92, hasPlazaCanopyAndBillboards: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_parking_garage', 'city_bus_transit_hub', 'city_plaza_fountain', 'city_asphalt_boulevard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pearl_champagne', 'slate_cyan', 'terracotta_gold'], 'pearl_champagne');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 2, 4, 3);
    const atriumHeightRatio = clamp(options.atriumHeightRatio, 0.85, 1.18, 1.0);
    const hasPlazaCanopyAndBillboards = options.hasPlazaCanopyAndBillboards !== undefined ? Boolean(options.hasPlazaCanopyAndBillboards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        floors,
        atriumHeightRatio,
        hasPlazaCanopyAndBillboards,
        nightMode,
        scale: S
    });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        pearl_champagne: { stone: '#EAE4D8', trim: '#D8CFC2', metal: '#D4A24C', dark: '#3A414A', glass: '#8FD3F4', glow: '#FF9E2C', foliage: '#3B8C5A' },
        slate_cyan: { stone: '#4B5563', trim: '#6B7280', metal: '#B8C4D0', dark: '#232830', glass: '#7CC6E8', glow: '#00E5FF', foliage: '#2E6F40' },
        terracotta_gold: { stone: '#C9896B', trim: '#E5D5C0', metal: '#D4A24C', dark: '#4A3A2E', glass: '#9AD4EA', glow: '#FFBE42', foliage: '#4B8B46' }
    };
    const pal = PALETTES[colorway] || PALETTES.pearl_champagne;
    const glowHex = resolveHex(accentColor, pal.glow);

    const floorH = 3.85 * S;
    const plinthH = 0.85 * S;
    const promoH = 0.50 * S;
    const baseTopY = plinthH + promoH - 0.04 * S;
    const podiumH = floors * floorH;
    const roofY = baseTopY + podiumH;

    const L = strictLayout({
        S,
        floors,
        atriumHeightRatio,
        plinthW: 23.6 * S,
        plinthD: 17.6 * S,
        plinthH,
        promoW: 21.8 * S,
        promoD: 15.8 * S,
        promoH,
        baseTopY,
        podiumW: 19.6 * S,
        podiumD: 13.6 * S,
        floorH,
        podiumH,
        roofY,
        skylightW: 11.4 * S,
        skylightD: 7.4 * S,
        skylightH: 3.6 * S * atriumHeightRatio,
        towerW: 4.4 * S,
        towerD: 4.4 * S,
        towerExtraH: 10.6 * S * atriumHeightRatio,
        towerX: 6.4 * S,
        towerZ: 2.6 * S,
        spireH: 3.4 * S * atriumHeightRatio
    });

    const matStone = makeMat('mat_mall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mall_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_mall_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDark = makeMat('mat_mall_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.88, metalness: 0.04
    });
    const matGlass = makeMat('mat_mall_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mall_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matFoliage = makeMat('mat_mall_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pearl_champagne;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mall_stone) matByName.mat_mall_stone.color.set(p.stone);
        if (matByName.mat_mall_trim) matByName.mat_mall_trim.color.set(p.trim);
        if (matByName.mat_mall_metal) matByName.mat_mall_metal.color.set(p.metal);
        if (matByName.mat_mall_dark) matByName.mat_mall_dark.color.set(p.dark);
        if (matByName.mat_mall_glass) matByName.mat_mall_glass.color.set(p.glass);
        if (matByName.mat_mall_foliage) matByName.mat_mall_foliage.color.set(p.foliage);
        if (matByName.mat_mall_glow) {
            matByName.mat_mall_glow.color.set(g);
            setDayEmissive(matByName.mat_mall_glow, g, 0.28);
            setNightEmissive(matByName.mat_mall_glow, g, 1.55);
        }
    });

    // 1. Stepped Plaza Plinth & Entry Stairs
    const plinth = markNamedPart(makeMesh(
        'mall_plaza_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.45),
        matDark
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const promenade = markNamedPart(makeMesh(
        'mall_plaza_promenade',
        makeRoundedBox(L.promoW, L.promoH, L.promoD, 0.12 * S, 2, 2.45),
        matTrim
    ));
    promenade.position.set(0, L.plinthH + L.promoH * 0.5 - 0.04 * S, 0);
    animGroup.add(promenade);

    for (let si = 0; si < 3; si++) {
        const sw = (8.8 - si * 0.55) * S;
        const sh = 0.28 * S;
        const sd = 0.65 * S;
        const step = makeMesh(`mall_entry_step_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.04 * S, 1, 2.4), matStone);
        step.position.set(0, L.plinthH + sh * 0.5 + si * 0.16 * S - 0.10 * S, L.promoD * 0.5 + (1.25 - si * 0.52) * S);
        animGroup.add(step);
    }

    // 2. Multi-Floor Retail Podium (Floors 1..N)
    const podiumNodes = [plinth, promenade];
    const pilFrontGeo = makeRoundedBox(0.58 * S, L.floorH - 0.36 * S, 0.42 * S, 0.06 * S, 1, 2.4);
    const pilSideGeo = makeRoundedBox(0.42 * S, L.floorH - 0.36 * S, 0.58 * S, 0.06 * S, 1, 2.4);

    for (let fi = 0; fi < L.floors; fi++) {
        const yBot = L.baseTopY + fi * L.floorH;
        const yMid = yBot + L.floorH * 0.5;
        const inset = fi === 0 ? 0 : 0.18 * S * fi;
        const fw = L.podiumW - inset;
        const fd = L.podiumD - inset;

        const body = markNamedPart(makeMesh(
            `mall_floor_body_${fi + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(fw, L.floorH - 0.12 * S, fd, 0.14 * S, 2, 2.45)),
            fi % 2 === 0 ? matStone : matTrim
        ));
        body.position.set(0, yMid, 0);
        animGroup.add(body);
        podiumNodes.push(body);

        const cornice = makeMesh(
            `mall_floor_cornice_${fi + 1}`,
            makeRoundedBox(fw + 0.44 * S, 0.34 * S, fd + 0.44 * S, 0.07 * S, 1, 2.45),
            matMetal
        );
        cornice.position.set(0, yBot + L.floorH - 0.14 * S, 0);
        animGroup.add(cornice);

        // Front & Rear Curtain Wall Glass + Interior Warm Backing Strips
        const frontGlassW = (fw * 0.34);
        const glassH = L.floorH * 0.62;
        for (const sx of [-1, 1]) {
            const gx = sx * (fw * 0.27);
            const backingF = makeMesh(`mall_glow_back_f_${fi + 1}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(frontGlassW - 0.24 * S, glassH - 0.24 * S, 0.10 * S, 0.03 * S, 1, 2.4), matGlow, false);
            backingF.position.set(gx, yMid + 0.06 * S, fd * 0.5 + 0.02 * S);
            animGroup.add(backingF);

            const glassF = makeMesh(`mall_glass_front_${fi + 1}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(frontGlassW, glassH, 0.12 * S, 0.03 * S, 1, 2.4), matGlass, false);
            glassF.position.set(gx, yMid + 0.06 * S, fd * 0.5 + 0.12 * S);
            animGroup.add(glassF);

            const glassB = makeMesh(`mall_glass_rear_${fi + 1}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(frontGlassW, glassH, 0.12 * S, 0.03 * S, 1, 2.4), matGlass, false);
            glassB.position.set(gx, yMid + 0.06 * S, -(fd * 0.5 + 0.10 * S));
            animGroup.add(glassB);
        }

        // Left & Right Curtain Wall Glass Bays
        const sideGlassD = fd * 0.68;
        for (const sx of [-1, 1]) {
            const backingS = makeMesh(`mall_glow_back_s_${fi + 1}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, glassH - 0.24 * S, sideGlassD - 0.28 * S, 0.03 * S, 1, 2.4), matGlow, false);
            backingS.position.set(sx * (fw * 0.5 + 0.02 * S), yMid + 0.06 * S, 0);
            animGroup.add(backingS);

            const glassS = makeMesh(`mall_glass_side_${fi + 1}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.12 * S, glassH, sideGlassD, 0.03 * S, 1, 2.4), matGlass, false);
            glassS.position.set(sx * (fw * 0.5 + 0.12 * S), yMid + 0.06 * S, 0);
            animGroup.add(glassS);
        }

        // Architectural Pilasters (Front, Rear, Sides)
        for (const px of [-fw * 0.44, -fw * 0.12, fw * 0.12, fw * 0.44]) {
            const pf = makeMesh(`mall_pilaster_f_${fi + 1}_${px > 0 ? 'p' : 'n'}_${Math.abs(Math.round(px * 10))}`, pilFrontGeo, matDark);
            pf.position.set(px, yMid, fd * 0.5 + 0.14 * S);
            animGroup.add(pf);

            const pb = makeMesh(`mall_pilaster_b_${fi + 1}_${px > 0 ? 'p' : 'n'}_${Math.abs(Math.round(px * 10))}`, pilFrontGeo, matDark);
            pb.position.set(px, yMid, -(fd * 0.5 + 0.14 * S));
            animGroup.add(pb);
        }
        for (const pz of [-fd * 0.34, 0, fd * 0.34]) {
            for (const sx of [-1, 1]) {
                const ps = makeMesh(`mall_pilaster_s_${fi + 1}_${sx > 0 ? 'l' : 'r'}_${Math.round(pz * 10)}`, pilSideGeo, matDark);
                ps.position.set(sx * (fw * 0.5 + 0.14 * S), yMid, pz);
                animGroup.add(ps);
            }
        }
    }
    pilFrontGeo.dispose();
    pilSideGeo.dispose();

    // 3. Hero Recessed Front Vestibule (+Z) & Central Atrium Curtain Facade
    const entryVestibule = markNamedPart(makeMesh(
        'mall_entry_vestibule',
        makeRecessedPanel(5.4 * S, 3.6 * S, 1.35 * S, 0.42 * S, 0.95 * S, 0.06 * S),
        matDark
    ));
    entryVestibule.position.set(0, L.baseTopY + 1.80 * S, L.podiumD * 0.5 + 0.42 * S);
    animGroup.add(entryVestibule);

    const lobbyGlow = makeMesh('mall_entry_lobby_glow', makeRoundedBox(4.3 * S, 2.7 * S, 0.10 * S, 0.03 * S, 1, 2.4), matGlow, false);
    lobbyGlow.position.set(0, L.baseTopY + 1.65 * S, L.podiumD * 0.5 + 0.22 * S);
    animGroup.add(lobbyGlow);

    for (const sx of [-1, 1]) {
        const doorGlass = makeMesh(`mall_entry_door_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(1.85 * S, 2.65 * S, 0.12 * S, 0.03 * S, 1, 2.4), matGlass, false);
        doorGlass.position.set(sx * 1.05 * S, L.baseTopY + 1.62 * S, L.podiumD * 0.5 + 0.66 * S);
        animGroup.add(doorGlass);

        const col = markNamedPart(makeMesh(`mall_entry_column_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.76 * S, L.podiumH + 0.25 * S, 0.76 * S, 0.10 * S, 2, 2.45), matMetal));
        col.position.set(sx * 3.15 * S, L.baseTopY + L.podiumH * 0.5 + 0.10 * S, L.podiumD * 0.5 + 0.75 * S);
        animGroup.add(col);
    }

    const fasciaH = 1.45 * S;
    const mainFascia = markNamedPart(makeMesh(
        'mall_main_sign_fascia',
        makeRoundedBox(7.8 * S, fasciaH, 0.72 * S, 0.09 * S, 2, 2.45),
        matDark
    ));
    mainFascia.position.set(0, L.roofY + fasciaH * 0.42, L.podiumD * 0.5 + 0.55 * S);
    animGroup.add(mainFascia);

    const matMainSign = makeCanvasDecal('mat_mall_main_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAND GALLERIA', w * 0.5, h * 0.52, w - 64);
    }, {
        width: 512, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('mall_main_sign_decal', mainFascia, matMainSign, [6.8 * S, 1.05 * S], {
        face: '+z', surfaceOffset: 0.024 * S, parent: animGroup
    });

    // 4. Rear Service & Parking Loading Bay (-Z Back-3/4 Detail)
    const rearDock = markNamedPart(makeMesh(
        'mall_rear_loading_bay',
        makeRecessedPanel(4.8 * S, 3.1 * S, 0.90 * S, 0.36 * S, 0.62 * S, 0.05 * S, { face: '-z' }),
        matDark
    ));
    rearDock.position.set(-1.6 * S, L.baseTopY + 1.55 * S, -(L.podiumD * 0.5 + 0.25 * S));
    animGroup.add(rearDock);

    const rearHeader = makeMesh('mall_rear_parking_header', makeRoundedBox(4.8 * S, 0.82 * S, 0.42 * S, 0.06 * S, 1, 2.4), matDark);
    rearHeader.position.set(-1.6 * S, L.baseTopY + 3.55 * S, -(L.podiumD * 0.5 + 0.36 * S));
    animGroup.add(rearHeader);

    const matRearSign = makeCanvasDecal('mat_mall_rear_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#2F6FD6';
        ctx2d.fillRect(16, 16, 96, h - 32);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('P', 64, h * 0.52, 80);
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PARKING & SERVICE', w * 0.61, h * 0.52, w - 148);
    }, { width: 512, height: 128, transparent: false, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.15, nightEmissive: '#8FD3F4', nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('mall_rear_parking_sign', rearHeader, matRearSign, [4.2 * S, 0.64 * S], {
        face: '-z', surfaceOffset: 0.022 * S, parent: animGroup
    });

    // 5. Rooftop Parapets, Vaulted Glass Galleria Skylight & HVAC Modules (Top-Down Detail)
    const roofW = L.podiumW - 0.18 * S * (L.floors - 1);
    const roofD = L.podiumD - 0.18 * S * (L.floors - 1);
    const parapetH = 0.82 * S;
    const parapetT = 0.42 * S;

    const paraF = makeMesh('mall_parapet_front', makeRoundedBox(roofW, parapetH, parapetT, 0.06 * S, 1, 2.4), matStone);
    paraF.position.set(0, L.roofY + parapetH * 0.5 - 0.06 * S, roofD * 0.5 - parapetT * 0.5);
    const paraB = makeMesh('mall_parapet_rear', makeRoundedBox(roofW, parapetH, parapetT, 0.06 * S, 1, 2.4), matStone);
    paraB.position.set(0, L.roofY + parapetH * 0.5 - 0.06 * S, -(roofD * 0.5 - parapetT * 0.5));
    const paraL = makeMesh('mall_parapet_left', makeRoundedBox(parapetT, parapetH - 0.04 * S, roofD - parapetT * 2.15, 0.06 * S, 1, 2.4), matStone);
    paraL.position.set(roofW * 0.5 - parapetT * 0.5, L.roofY + parapetH * 0.5 - 0.08 * S, 0);
    const paraR = makeMesh('mall_parapet_right', makeRoundedBox(parapetT, parapetH - 0.04 * S, roofD - parapetT * 2.15, 0.06 * S, 1, 2.4), matStone);
    paraR.position.set(-(roofW * 0.5 - parapetT * 0.5), L.roofY + parapetH * 0.5 - 0.08 * S, 0);
    animGroup.add(paraF, paraB, paraL, paraR);

    const skylightCurb = markNamedPart(makeMesh('mall_skylight_curb', makeRoundedBox(L.skylightW + 0.55 * S, 0.72 * S, L.skylightD + 0.55 * S, 0.10 * S, 1, 2.45), matDark));
    skylightCurb.position.set(-1.2 * S, L.roofY + 0.30 * S, -0.3 * S);
    animGroup.add(skylightCurb);

    const skylightDome = markNamedPart(makeMesh(
        'mall_skylight_atrium',
        makeRoundedBox(L.skylightW, L.skylightH, L.skylightD, L.skylightH * 0.44, 3, 2.25, 0.84),
        matGlass,
        false
    ));
    skylightDome.position.set(-1.2 * S, L.roofY + 0.55 * S + L.skylightH * 0.44, -0.3 * S);
    animGroup.add(skylightDome);

    const atriumCoreGlow = makeMesh('mall_atrium_inner_glow', makeRoundedBox(L.skylightW * 0.72, 0.32 * S, L.skylightD * 0.62, 0.08 * S, 1, 2.4), matGlow, false);
    atriumCoreGlow.position.set(-1.2 * S, L.roofY + 0.65 * S, -0.3 * S);
    animGroup.add(atriumCoreGlow);

    const ribGeo = makeRoundedBox(0.32 * S, L.skylightH + 0.24 * S, L.skylightD + 0.32 * S, 0.12 * S, 2, 2.35, 0.84);
    for (let ri = 0; ri < 5; ri++) {
        const rx = -1.2 * S + (-0.42 + ri * 0.21) * L.skylightW;
        const rib = makeMesh(`mall_skylight_rib_${ri + 1}`, ribGeo, matMetal);
        rib.position.set(rx, L.roofY + 0.55 * S + L.skylightH * 0.44, -0.3 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const hvac1 = makeMesh('mall_roof_hvac_1', makeRoundedBox(2.4 * S, 1.15 * S, 1.8 * S, 0.10 * S, 1, 2.4), matDark);
    hvac1.position.set(-6.4 * S, L.roofY + 0.52 * S, -4.1 * S);
    const hvac2 = makeMesh('mall_roof_hvac_2', makeRoundedBox(1.8 * S, 0.95 * S, 1.5 * S, 0.09 * S, 1, 2.4), matTrim);
    hvac2.position.set(-3.8 * S, L.roofY + 0.42 * S, -4.3 * S);
    animGroup.add(hvac1, hvac2);

    // 6. Asymmetric Hero Anchor Media Tower & Spire (+X Front-Left Flank)
    const towerBaseY = L.roofY - 0.18 * S;
    const towerShaft = markNamedPart(makeMesh(
        'mall_anchor_tower_shaft',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerExtraH, L.towerD, 0.22 * S, 2, 2.5, 0.80)),
        matStone
    ));
    towerShaft.position.set(L.towerX, towerBaseY + L.towerExtraH * 0.5, L.towerZ);
    animGroup.add(towerShaft);

    const towerNodes = [towerShaft];
    for (let bi = 1; bi <= 2; bi++) {
        const t = bi / 3;
        const bw = L.towerW * (1 - 0.20 * t) + 0.34 * S;
        const bd = L.towerD * (1 - 0.20 * t) + 0.34 * S;
        const band = makeMesh(`mall_tower_band_${bi}`, makeRoundedBox(bw, 0.32 * S, bd, 0.07 * S, 1, 2.45), matMetal);
        band.position.set(L.towerX, towerBaseY + L.towerExtraH * t, L.towerZ);
        animGroup.add(band);
    }

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (L.towerW * 0.54) * (1 - 0.20 * t) + 0.14 * S,
        towerBaseY + 0.8 * S,
        towerBaseY + L.towerExtraH - 0.8 * S,
        { turns: 1.25, samples: 26, thickness: 0.14 * S, width: 0.34 * S, embed: 0.02 * S }
    );
    const towerRibbon = markNamedPart(makeMesh('mall_tower_ribbon', ribbonGeo, matMetal));
    towerRibbon.position.set(L.towerX, 0, L.towerZ);
    animGroup.add(towerRibbon);
    ribbonGeo.dispose();

    const towerTopY = towerBaseY + L.towerExtraH;
    const towerCrown = markNamedPart(makeMesh(
        'mall_tower_crown',
        makeRoundedBox(L.towerW * 0.72, 1.35 * S, L.towerD * 0.72, 0.14 * S, 2, 2.5, 0.72),
        matDark
    ));
    towerCrown.position.set(L.towerX, towerTopY + 0.58 * S, L.towerZ);
    animGroup.add(towerCrown);
    towerNodes.push(towerCrown);

    const spireMast = makeMesh('mall_tower_spire_mast', makeRoundedBox(0.34 * S, L.spireH, 0.34 * S, 0.08 * S, 1, 2.4, 0.32), matMetal);
    spireMast.position.set(L.towerX, towerTopY + 1.10 * S + L.spireH * 0.5, L.towerZ);
    animGroup.add(spireMast);

    const spireBeaconY = towerTopY + 1.10 * S + L.spireH + 0.22 * S;
    const spireBeacon = markNamedPart(makeMesh('mall_spire_beacon', new THREE.SphereGeometry(0.30 * S, 10, 8), matGlow, false));
    spireBeacon.position.set(L.towerX, spireBeaconY, L.towerZ);
    animGroup.add(spireBeacon);

    // 512px Digital Tower Billboard
    const billboardFrame = markNamedPart(makeMesh(
        'mall_tower_billboard_frame',
        makeRoundedBox(L.towerW * 0.88, L.towerExtraH * 0.52, 0.34 * S, 0.08 * S, 1, 2.45),
        matDark
    ));
    billboardFrame.position.set(L.towerX, towerBaseY + L.towerExtraH * 0.52, L.towerZ + L.towerD * 0.48 + 0.16 * S);
    animGroup.add(billboardFrame);

    const matBillboard = makeCanvasDecal('mat_mall_tower_billboard', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#162032');
        grad.addColorStop(1, '#2B3A55');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.34, 72, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FASHION', w * 0.5, h * 0.64, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('DINING · CINEMA', w * 0.5, h * 0.78, w - 64);
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('mall_tower_billboard_decal', billboardFrame, matBillboard, [L.towerW * 0.76, L.towerExtraH * 0.45], {
        face: '+z', surfaceOffset: 0.024 * S, parent: animGroup
    });

    // 7. Optional Plaza Canopy, Planters, Bollard Lamps & Rooftop Billboard
    if (hasPlazaCanopyAndBillboards) {
        const canopyY = L.baseTopY + 3.65 * S;
        const canopyZ = L.podiumD * 0.5 + 2.15 * S;
        const canopySlab = markNamedPart(makeMesh(
            'mall_entry_canopy',
            makeRoundedBox(7.2 * S, 0.32 * S, 3.1 * S, 0.08 * S, 2, 2.45),
            matMetal
        ));
        canopySlab.position.set(0, canopyY, canopyZ);
        animGroup.add(canopySlab);

        const canopyGlass = makeMesh('mall_entry_canopy_glass', makeRoundedBox(6.2 * S, 0.14 * S, 2.3 * S, 0.04 * S, 1, 2.4), matGlass, false);
        canopyGlass.position.set(0, canopyY + 0.16 * S, canopyZ);
        animGroup.add(canopyGlass);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `mall_canopy_tie_rod_${sx > 0 ? 'l' : 'r'}`,
                [sx * 2.85 * S, canopyY + 1.95 * S, L.podiumD * 0.5 + 0.15 * S],
                [sx * 2.85 * S, canopyY + 0.08 * S, canopyZ + 1.05 * S],
                0.08 * S,
                matMetal,
                { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
            );
        }

        // Plaza Planters & Bollard Lamps seated strictly on plinth via placeOnPlinth
        const planterGeo = makeRoundedBox(1.85 * S, 0.72 * S, 1.85 * S, 0.10 * S, 1, 2.45);
        const shrubGeo = makeSmoothBlob(0.76 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.2, scaleY: 0.82, seed: 42 });
        const lampPostGeo = makeRoundedBox(0.32 * S, 1.15 * S, 0.32 * S, 0.05 * S, 1, 2.4);
        const lampHeadGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);

        for (const [pi, pxRatio, pzRatio] of [
            [1, -0.82, 0.84],
            [2, 0.82, 0.84],
            [3, -0.82, -0.84],
            [4, 0.82, -0.84]
        ]) {
            const planter = makeMesh(`mall_plaza_planter_${pi}`, planterGeo, matStone);
            placeOnPlinth(planter, plinth, { xRatio: pxRatio, zRatio: pzRatio, margin: 0.35 * S, embed: 0.04 * S });
            animGroup.add(planter);

            const shrub = makeMesh(`mall_plaza_shrub_${pi}`, shrubGeo, matFoliage);
            shrub.position.set(planter.position.x, planter.position.y + 0.64 * S, planter.position.z);
            animGroup.add(shrub);

            const bollard = makeMesh(`mall_plaza_bollard_${pi}`, lampPostGeo, matDark);
            bollard.position.set(planter.position.x * 0.80, L.plinthH + 0.54 * S, planter.position.z);
            animGroup.add(bollard);

            const bulb = makeMesh(`mall_plaza_lamp_${pi}`, lampHeadGeo, matGlow, false);
            bulb.position.set(bollard.position.x, bollard.position.y + 0.64 * S, bollard.position.z);
            animGroup.add(bulb);
        }
        planterGeo.dispose();
        shrubGeo.dispose();
        lampPostGeo.dispose();
        lampHeadGeo.dispose();

        // Rooftop Secondary Billboard Sign (-X Wing)
        const roofBoard = markNamedPart(makeMesh(
            'mall_roof_billboard_board',
            makeRoundedBox(4.8 * S, 2.1 * S, 0.34 * S, 0.08 * S, 1, 2.4),
            matDark
        ));
        roofBoard.position.set(-5.8 * S, L.roofY + 2.35 * S, roofD * 0.5 - 1.1 * S);
        animGroup.add(roofBoard);

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `mall_roof_billboard_leg_${sx > 0 ? 'l' : 'r'}`,
                [-5.8 * S + sx * 1.65 * S, L.roofY - 0.05 * S, roofD * 0.5 - 1.1 * S],
                [-5.8 * S + sx * 1.65 * S, L.roofY + 1.45 * S, roofD * 0.5 - 1.1 * S],
                0.14 * S,
                matMetal,
                { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const roofSignStrip = makeMesh('mall_roof_billboard_glow', makeRoundedBox(4.1 * S, 1.45 * S, 0.08 * S, 0.03 * S, 1, 2.4), matGlow, false);
        roofSignStrip.position.set(-5.8 * S, L.roofY + 2.35 * S, roofD * 0.5 - 0.90 * S);
        animGroup.add(roofSignStrip);
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.baseTopY, L.podiumD * 0.5 + 1.35 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [L.towerX, spireBeaconY + 0.45 * S, L.towerZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('wall_mount', animGroup, [-5.8 * S, L.baseTopY + L.floorH * 0.72, L.podiumD * 0.5 + 0.35 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(podiumNodes, { name: 'col_mall_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerNodes, { name: 'col_mall_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(skylightDome, { name: 'col_mall_atrium', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}