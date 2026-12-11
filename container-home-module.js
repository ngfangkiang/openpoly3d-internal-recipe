// Asset: container_home_module | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Modern modular shipping-container tiny home with cantilevered loft, cedar deck, solar array, and warm night lighting.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'container_home_module',
    name: 'Container Home Module',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 3.8,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'modular_stackable'],
    sceneTags: ['building', 'container_home', 'modular', 'architecture', 'tiny_house', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'nordic_teal',
            options: ['nordic_teal', 'terracotta_cedar', 'graphite_solar']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.4, max: 6.4, step: 0.5 },
        floors: { type: 'number', group: 'structure', default: 1, min: 1, max: 2, step: 1 },
        hasRoofDeckAndSolar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nordic Eco Module',
            values: {
                colorway: 'nordic_teal',
                accentColor: '',
                footprintWidth: 5.4,
                floors: 1,
                hasRoofDeckAndSolar: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Studio Box',
            values: {
                colorway: 'terracotta_cedar',
                accentColor: '',
                footprintWidth: 4.4,
                floors: 1,
                hasRoofDeckAndSolar: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Duplex Solar Villa',
            values: {
                colorway: 'graphite_solar',
                accentColor: '',
                footprintWidth: 6.4,
                floors: 2,
                hasRoofDeckAndSolar: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Warm Lit Loft',
            values: {
                colorway: 'nordic_teal',
                accentColor: '#FF9E2C',
                footprintWidth: 5.4,
                floors: 2,
                hasRoofDeckAndSolar: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Stacked Bare Loft',
            values: {
                colorway: 'terracotta_cedar',
                accentColor: '#00E5FF',
                footprintWidth: 5.9,
                floors: 2,
                hasRoofDeckAndSolar: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'solar_carport_canopy',
        'modular_rainwater_tank',
        'outdoor_cedar_lounge_set',
        'prefab_garden_greenhouse'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_teal', 'terracotta_cedar', 'graphite_solar'], 'nordic_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.4, 6.4, 5.4);
    const floors = clampInt(options.floors, 1, 2, 1);
    const hasRoofDeckAndSolar = options.hasRoofDeckAndSolar !== undefined ? Boolean(options.hasRoofDeckAndSolar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, accentColor, footprintWidth, floors, hasRoofDeckAndSolar, nightMode, scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nordic_teal: {
            container: '#2E6F7E',
            upper: '#DDE4E8',
            timber: '#B37A46',
            steel: '#343B44',
            stone: '#77808C',
            glow: '#FF9E2C'
        },
        terracotta_cedar: {
            container: '#B8543B',
            upper: '#EFE5D4',
            timber: '#8F5B32',
            steel: '#3A3E45',
            stone: '#7D7A74',
            glow: '#FFB347'
        },
        graphite_solar: {
            container: '#3E4652',
            upper: '#C98A42',
            timber: '#9C6B3F',
            steel: '#262B32',
            stone: '#6B727D',
            glow: '#FFE08A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const contW = footprintWidth * S;
    const contH = 2.65 * S;
    const contD = 2.55 * S;
    const plinthH = 0.24 * S;
    const pierH = 0.16 * S;
    const contBotY = plinthH + pierH - 0.03 * S;
    const contZ = -0.38 * S;
    const upperW = contW * 0.78;
    const upperH = 2.38 * S;
    const upperD = contD * 0.96;
    const upperOffsetX = -contW * 0.14;
    const upperBotY = contBotY + contH + 0.06 * S;
    const deckW = contW * 0.94;
    const deckD = 1.02 * S;
    const deckH = 0.16 * S;
    const deckZ = contZ + contD * 0.5 + deckD * 0.5 - 0.04 * S;

    const L = strictLayout({
        S,
        floors,
        plinthW: (footprintWidth + 1.35) * S,
        plinthH,
        plinthD: 4.15 * S,
        pierH,
        contW,
        contH,
        contD,
        contBotY,
        contZ,
        upperW,
        upperH,
        upperD,
        upperOffsetX,
        upperBotY,
        deckW,
        deckD,
        deckH,
        deckZ,
        deckTopY: plinthH + deckH - 0.02 * S,
        roofTopY: floors === 2 ? upperBotY + upperH : contBotY + contH,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPlinth = makeMat('mat_ch_plinth', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matContainer = makeMat('mat_ch_container', 'primary_surface', {
        color: pal.container, roughness: 0.56, metalness: 0.18, microKind: 'panel_lines'
    });
    const matUpper = makeMat('mat_ch_upper', 'secondary_trim', {
        color: pal.upper, roughness: 0.54, metalness: 0.16, microKind: 'panel_lines'
    });
    const matTimber = makeMat('mat_ch_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matSteel = makeMat('mat_ch_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSolar = makeMat('mat_ch_solar', 'glass_clear', {
        color: '#1C3552', roughness: 0.14, metalness: 0.36, hdrMetalness: 0.64
    });
    const matGlass = makeMat('mat_ch_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGrass = makeMat('mat_ch_foliage', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02
    });
    const matGlow = makeMat('mat_ch_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ch_container) matByName.mat_ch_container.color.set(p.container);
        if (matByName.mat_ch_upper) matByName.mat_ch_upper.color.set(p.upper);
        if (matByName.mat_ch_timber) matByName.mat_ch_timber.color.set(p.timber);
        if (matByName.mat_ch_steel) matByName.mat_ch_steel.color.set(p.steel);
        if (matByName.mat_ch_plinth) matByName.mat_ch_plinth.color.set(p.stone);
        if (matByName.mat_ch_window_glow) {
            matByName.mat_ch_window_glow.color.set(g);
            setDayEmissive(matByName.mat_ch_window_glow, g, 0.18);
            setNightEmissive(matByName.mat_ch_window_glow, g, 1.45);
        }
    });

    // 1. Plinth & Concrete Footing Piers
    const plinth = markNamedPart(makeMesh(
        'container_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, L.smooth),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, L.pierH + 0.04 * S, 0.36 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`footing_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matPlinth);
            pier.position.set(
                sx * (L.contW * 0.5 - 0.24 * S),
                L.plinthH + L.pierH * 0.5 - 0.01 * S,
                L.contZ + sz * (L.contD * 0.5 - 0.24 * S)
            );
            animGroup.add(pier);
        }
    }
    pierGeo.dispose();

    // 2. Ground Container Shell, ISO Corner Castings & Structural Rails
    const contHull = markNamedPart(makeMesh(
        'container_main_hull',
        makeRoundedBox(L.contW, L.contH, L.contD, 0.05 * S, 2, L.smooth),
        matContainer
    ));
    contHull.position.set(0, L.contBotY + L.contH * 0.5, L.contZ);
    animGroup.add(contHull);

    const isoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.24 * S, 0.025 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const iso = makeMesh(
                    `iso_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`,
                    isoGeo,
                    matSteel
                );
                iso.position.set(
                    sx * (L.contW * 0.5 - 0.07 * S),
                    L.contBotY + L.contH * 0.5 + sy * (L.contH * 0.5 - 0.07 * S),
                    L.contZ + sz * (L.contD * 0.5 - 0.07 * S)
                );
                animGroup.add(iso);
            }
        }
    }

    const longRailGeo = makeRoundedBox(L.contW - 0.30 * S, 0.14 * S, 0.12 * S, 0.02 * S, 1, 2.5);
    for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rail = makeMesh(`frame_rail_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, longRailGeo, matSteel);
            rail.position.set(
                0,
                L.contBotY + L.contH * 0.5 + sy * (L.contH * 0.5 - 0.04 * S),
                L.contZ + sz * (L.contD * 0.5 - 0.02 * S)
            );
            animGroup.add(rail);
        }
    }
    longRailGeo.dispose();

    // Corrugated steel ribs on back (-Z), front flanks (+Z), and left wall (+X)
    const ribH = L.contH - 0.34 * S;
    const ribGeo = makeRoundedBox(0.11 * S, ribH, 0.06 * S, 0.015 * S, 1, 2.5);
    const backRibCount = Math.max(8, Math.round(footprintWidth * 1.8));
    for (let i = 0; i < backRibCount; i++) {
        const u = (i + 0.5) / backRibCount;
        const rx = -L.contW * 0.45 + u * (L.contW * 0.90);
        const rib = makeMesh(`back_rib_${i}`, ribGeo, matContainer);
        rib.position.set(rx, L.contBotY + L.contH * 0.5, L.contZ - L.contD * 0.5 - 0.012 * S);
        animGroup.add(rib);
    }
    for (const sideIdx of [-1, 1]) {
        const startX = sideIdx > 0 ? L.contW * 0.32 : -L.contW * 0.44;
        for (let k = 0; k < 3; k++) {
            const fRib = makeMesh(`front_rib_${sideIdx > 0 ? 'l' : 'r'}_${k}`, ribGeo, matContainer);
            fRib.position.set(startX + k * 0.22 * S, L.contBotY + L.contH * 0.5, L.contZ + L.contD * 0.5 + 0.012 * S);
            animGroup.add(fRib);
        }
    }
    const sideRibGeo = makeRoundedBox(0.06 * S, ribH, 0.11 * S, 0.015 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const rz = L.contZ - L.contD * 0.38 + (i / 5) * (L.contD * 0.76);
        const sRib = makeMesh(`left_rib_${i}`, sideRibGeo, matContainer);
        sRib.position.set(L.contW * 0.5 + 0.012 * S, L.contBotY + L.contH * 0.5, rz);
        animGroup.add(sRib);
    }
    ribGeo.dispose();
    sideRibGeo.dispose();

    // 3. Front Panoramic Sliding Door Bay & Accent Window (+Z)
    const doorBayW = L.contW * 0.48;
    const doorBayH = L.contH * 0.78;
    const doorBayX = -0.18 * S;
    const doorBayY = L.contBotY + 0.12 * S + doorBayH * 0.5;
    const frontWallZ = L.contZ + L.contD * 0.5;

    const doorFrame = markNamedPart(makeMesh(
        'panoramic_door_frame',
        makeRecessedPanel(doorBayW, doorBayH, 0.22 * S, 0.10 * S, 0.16 * S, 0.02 * S),
        matSteel
    ));
    doorFrame.position.set(doorBayX, doorBayY, frontWallZ + 0.04 * S);
    animGroup.add(doorFrame);

    const doorGlow = makeMesh(
        'panoramic_door_glow',
        makeRoundedBox(doorBayW - 0.22 * S, doorBayH - 0.22 * S, 0.03 * S, 0.01 * S, 1, 2.5),
        matGlow,
        false
    );
    doorGlow.position.set(doorBayX, doorBayY, frontWallZ + 0.02 * S);
    animGroup.add(doorGlow);

    const doorGlass = makeMesh(
        'panoramic_door_glass',
        makeRoundedBox(doorBayW - 0.22 * S, doorBayH - 0.22 * S, 0.02 * S, 0.008 * S, 1, 2.5),
        matGlass,
        false
    );
    doorGlass.position.set(doorBayX, doorBayY, frontWallZ + 0.095 * S);
    animGroup.add(doorGlass);

    const doorMullion = makeMesh(
        'panoramic_door_mullion',
        makeRoundedBox(0.08 * S, doorBayH - 0.18 * S, 0.08 * S, 0.012 * S, 1, 2.5),
        matSteel
    );
    doorMullion.position.set(doorBayX, doorBayY, frontWallZ + 0.09 * S);
    animGroup.add(doorMullion);

    const doorHandle = makeMesh(
        'sliding_door_handle',
        makeRoundedBox(0.035 * S, 0.34 * S, 0.05 * S, 0.01 * S, 1, 2.5),
        matTimber
    );
    doorHandle.position.set(doorBayX + 0.12 * S, doorBayY - 0.08 * S, frontWallZ + 0.14 * S);
    animGroup.add(doorHandle);

    // Front-right tall narrow window
    const tallWinX = L.contW * 0.34;
    const tallWinY = L.contBotY + L.contH * 0.56;
    const tallWinW = 0.78 * S;
    const tallWinH = 1.38 * S;
    const tallWinFrame = makeMesh(
        'front_accent_win_frame',
        makeRecessedPanel(tallWinW, tallWinH, 0.18 * S, 0.07 * S, 0.12 * S, 0.016 * S),
        matSteel
    );
    tallWinFrame.position.set(tallWinX, tallWinY, frontWallZ + 0.03 * S);
    const tallWinGlow = makeMesh(
        'front_accent_win_glow',
        makeRoundedBox(tallWinW - 0.16 * S, tallWinH - 0.16 * S, 0.025 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    tallWinGlow.position.set(tallWinX, tallWinY, frontWallZ + 0.02 * S);
    const tallWinGlass = makeMesh(
        'front_accent_win_glass',
        makeRoundedBox(tallWinW - 0.16 * S, tallWinH - 0.16 * S, 0.018 * S, 0.006 * S, 1, 2.5),
        matGlass,
        false
    );
    tallWinGlass.position.set(tallWinX, tallWinY, frontWallZ + 0.08 * S);
    const tallWinSill = makeMesh(
        'front_accent_win_sill',
        makeRoundedBox(tallWinW + 0.10 * S, 0.08 * S, 0.22 * S, 0.016 * S, 1, 2.5),
        matTimber
    );
    tallWinSill.position.set(tallWinX, tallWinY - tallWinH * 0.5 - 0.02 * S, frontWallZ + 0.05 * S);
    animGroup.add(tallWinFrame, tallWinGlow, tallWinGlass, tallWinSill);

    // 4. Cedar Front Porch Deck, Step & Warm Wall Sconces
    const deckBase = markNamedPart(makeMesh(
        'cedar_porch_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.45),
        matTimber
    ));
    deckBase.position.set(0, L.plinthH + L.deckH * 0.5 - 0.02 * S, L.deckZ);
    animGroup.add(deckBase);

    const deckStep = makeMesh(
        'porch_entry_step',
        makeRoundedBox(1.55 * S, L.deckH * 0.55, 0.34 * S, 0.02 * S, 1, 2.45),
        matTimber
    );
    deckStep.position.set(doorBayX, L.plinthH + L.deckH * 0.25 - 0.01 * S, L.deckZ + L.deckD * 0.5 + 0.14 * S);
    animGroup.add(deckStep);

    const sconceHoodGeo = makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    const sconceBulbGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.03 });
    for (const [si, sx] of [[1, doorBayX - doorBayW * 0.5 - 0.16 * S], [2, doorBayX + doorBayW * 0.5 + 0.16 * S]]) {
        const hood = makeMesh(`porch_sconce_hood_${si}`, sconceHoodGeo, matSteel);
        hood.position.set(sx, L.contBotY + L.contH * 0.72, frontWallZ + 0.07 * S);
        const bulb = makeMesh(`porch_sconce_bulb_${si}`, sconceBulbGeo, matGlow, false);
        bulb.position.set(sx, L.contBotY + L.contH * 0.72 - 0.09 * S, frontWallZ + 0.09 * S);
        animGroup.add(hood, bulb);
    }
    sconceHoodGeo.dispose();
    sconceBulbGeo.dispose();

    // 5. Right Wall (-X) Cargo Lock Bars & Left Wall (+X) Side Planter + Window
    const rightWallX = -L.contW * 0.5;
    for (const [ri, rz] of [[1, L.contZ - 0.52 * S], [2, L.contZ - 0.18 * S], [3, L.contZ + 0.18 * S], [4, L.contZ + 0.52 * S]]) {
        makeStrutBetween(
            `cargo_lock_rod_${ri}`,
            [rightWallX - 0.045 * S, L.contBotY + 0.24 * S, rz],
            [rightWallX - 0.045 * S, L.contBotY + L.contH - 0.24 * S, rz],
            0.024 * S,
            matSteel,
            { parent: animGroup, embed: 0.015 * S }
        );
    }
    const cargoSeam = makeMesh(
        'cargo_door_center_seam',
        makeRoundedBox(0.05 * S, L.contH - 0.28 * S, 0.09 * S, 0.01 * S, 1, 2.5),
        matSteel
    );
    cargoSeam.position.set(rightWallX - 0.015 * S, L.contBotY + L.contH * 0.5, L.contZ);
    animGroup.add(cargoSeam);

    const leftWallX = L.contW * 0.5;
    const sideWinFrame = makeMesh(
        'side_clerestory_frame',
        makeRecessedPanel(0.18 * S, 0.74 * S, 1.32 * S, 0.07 * S, 0.11 * S, 0.016 * S, { upAxis: '+x' }),
        matSteel
    );
    sideWinFrame.position.set(leftWallX + 0.03 * S, L.contBotY + L.contH * 0.64, L.contZ);
    const sideWinGlow = makeMesh(
        'side_clerestory_glow',
        makeRoundedBox(0.025 * S, 0.58 * S, 1.16 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    sideWinGlow.position.set(leftWallX + 0.02 * S, L.contBotY + L.contH * 0.64, L.contZ);
    const sideWinGlass = makeMesh(
        'side_clerestory_glass',
        makeRoundedBox(0.018 * S, 0.58 * S, 1.16 * S, 0.006 * S, 1, 2.5),
        matGlass,
        false
    );
    sideWinGlass.position.set(leftWallX + 0.08 * S, L.contBotY + L.contH * 0.64, L.contZ);
    animGroup.add(sideWinFrame, sideWinGlow, sideWinGlass);

    // 6. Back Wall (-Z) Clerestory Window & Utility Breaker Box
    const backWallZ = L.contZ - L.contD * 0.5;
    const backWinW = L.contW * 0.36;
    const backWinH = 0.68 * S;
    const backWinFrame = makeMesh(
        'back_clerestory_frame',
        makeRecessedPanel(backWinW, backWinH, 0.18 * S, 0.07 * S, 0.11 * S, 0.016 * S, { upAxis: '-z' }),
        matSteel
    );
    backWinFrame.position.set(L.contW * 0.14, L.contBotY + L.contH * 0.68, backWallZ - 0.03 * S);
    const backWinGlow = makeMesh(
        'back_clerestory_glow',
        makeRoundedBox(backWinW - 0.16 * S, backWinH - 0.16 * S, 0.025 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    backWinGlow.position.set(L.contW * 0.14, L.contBotY + L.contH * 0.68, backWallZ - 0.02 * S);
    const backWinGlass = makeMesh(
        'back_clerestory_glass',
        makeRoundedBox(backWinW - 0.16 * S, backWinH - 0.16 * S, 0.018 * S, 0.006 * S, 1, 2.5),
        matGlass,
        false
    );
    backWinGlass.position.set(L.contW * 0.14, L.contBotY + L.contH * 0.68, backWallZ - 0.08 * S);
    animGroup.add(backWinFrame, backWinGlow, backWinGlass);

    const breakerBox = makeMesh(
        'rear_utility_breaker',
        makeRecessedPanel(0.56 * S, 0.72 * S, 0.20 * S, 0.06 * S, 0.08 * S, 0.015 * S, { upAxis: '-z' }),
        matSteel
    );
    breakerBox.position.set(-L.contW * 0.32, L.contBotY + 1.15 * S, backWallZ - 0.07 * S);
    animGroup.add(breakerBox);
    makeStrutBetween(
        'rear_utility_conduit',
        [-L.contW * 0.32, L.plinthH, backWallZ - 0.09 * S],
        [-L.contW * 0.32, L.contBotY + 0.84 * S, backWallZ - 0.09 * S],
        0.028 * S,
        matSteel,
        { parent: animGroup, embed: 0.02 * S }
    );

    // 7. 512px Shipping Container Serial & Module Stencil Decals
    const stencilMat = makeCanvasDecal('mat_ch_serial_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = 'rgba(20, 26, 32, 0.78)';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#F4D35E';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MOD-01', w * 0.5, h * 0.36, w - 80);
        ctx2d.fillStyle = '#F4D35E';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.fillText('ISO 20-HC ECO', w * 0.5, h * 0.72, w - 80);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

    mountSurfaceDecal('front_serial_badge', contHull, stencilMat, [0.88 * S, 0.44 * S], {
        face: '+z',
        offsetUV: [-L.contW * 0.36, L.contH * 0.30],
        surfaceOffset: 0.048 * S,
        parent: animGroup
    });
    mountSurfaceDecal('back_serial_badge', contHull, stencilMat, [0.96 * S, 0.48 * S], {
        face: '-z',
        offsetUV: [-L.contW * 0.30, L.contH * 0.28],
        surfaceOffset: 0.048 * S,
        parent: animGroup
    });

    // 8. Optional Second Floor Cantilevered Loft Module (floors === 2)
    let upperHull = null;
    if (L.floors === 2) {
        const tieBeam = makeMesh(
            'loft_interlock_frame',
            makeRoundedBox(L.upperW - 0.12 * S, 0.14 * S, L.upperD - 0.12 * S, 0.02 * S, 1, 2.5),
            matSteel
        );
        tieBeam.position.set(L.upperOffsetX, L.contBotY + L.contH + 0.03 * S, L.contZ);
        animGroup.add(tieBeam);

        upperHull = markNamedPart(makeMesh(
            'container_upper_loft',
            makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.05 * S, 2, L.smooth),
            matUpper
        ));
        upperHull.position.set(L.upperOffsetX, L.upperBotY + L.upperH * 0.5, L.contZ);
        animGroup.add(upperHull);

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const uIso = makeMesh(
                        `upper_iso_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`,
                        isoGeo,
                        matSteel
                    );
                    uIso.position.set(
                        L.upperOffsetX + sx * (L.upperW * 0.5 - 0.07 * S),
                        L.upperBotY + L.upperH * 0.5 + sy * (L.upperH * 0.5 - 0.07 * S),
                        L.contZ + sz * (L.upperD * 0.5 - 0.07 * S)
                    );
                    animGroup.add(uIso);
                }
            }
        }

        const upperWinW = L.upperW * 0.54;
        const upperWinH = L.upperH * 0.62;
        const upperFrontZ = L.contZ + L.upperD * 0.5;
        const upperWinY = L.upperBotY + L.upperH * 0.52;
        const uWinFrame = makeMesh(
            'upper_loft_win_frame',
            makeRecessedPanel(upperWinW, upperWinH, 0.20 * S, 0.08 * S, 0.14 * S, 0.018 * S),
            matSteel
        );
        uWinFrame.position.set(L.upperOffsetX + 0.14 * S, upperWinY, upperFrontZ + 0.03 * S);
        const uWinGlow = makeMesh(
            'upper_loft_win_glow',
            makeRoundedBox(upperWinW - 0.18 * S, upperWinH - 0.18 * S, 0.025 * S, 0.008 * S, 1, 2.5),
            matGlow,
            false
        );
        uWinGlow.position.set(L.upperOffsetX + 0.14 * S, upperWinY, upperFrontZ + 0.02 * S);
        const uWinGlass = makeMesh(
            'upper_loft_win_glass',
            makeRoundedBox(upperWinW - 0.18 * S, upperWinH - 0.18 * S, 0.018 * S, 0.006 * S, 1, 2.5),
            matGlass,
            false
        );
        uWinGlass.position.set(L.upperOffsetX + 0.14 * S, upperWinY, upperFrontZ + 0.085 * S);
        animGroup.add(uWinFrame, uWinGlow, uWinGlass);

        // Rooftop terrace deck & guardrail on exposed ground-roof terrace (+X side)
        const terraceW = Math.max(1.15 * S, L.contW * 0.5 - (L.upperOffsetX + L.upperW * 0.5));
        const terraceCenterX = L.contW * 0.5 - terraceW * 0.5 - 0.08 * S;
        const terraceY = L.contBotY + L.contH + 0.06 * S;
        const terraceDeck = makeMesh(
            'upper_terrace_deck',
            makeRoundedBox(terraceW, 0.10 * S, L.contD - 0.24 * S, 0.02 * S, 1, 2.5),
            matTimber
        );
        terraceDeck.position.set(terraceCenterX, terraceY, L.contZ);
        animGroup.add(terraceDeck);

        const railTopY = terraceY + 0.88 * S;
        const railOuterX = terraceCenterX + terraceW * 0.5 - 0.06 * S;
        const railFrontZ = L.contZ + L.contD * 0.5 - 0.18 * S;
        const railBackZ = L.contZ - L.contD * 0.5 + 0.18 * S;
        const postCoords = [
            [railOuterX, railFrontZ],
            [railOuterX, L.contZ],
            [railOuterX, railBackZ],
            [terraceCenterX - terraceW * 0.5 + 0.08 * S, railFrontZ]
        ];
        for (const [pi, [px, pz]] of postCoords.entries()) {
            makeStrutBetween(
                `terrace_rail_post_${pi}`,
                [px, terraceY, pz],
                [px, railTopY, pz],
                0.028 * S,
                matSteel,
                { parent: animGroup, embed: 0.02 * S }
            );
        }
        makeStrutBetween(
            'terrace_top_rail_side',
            [railOuterX, railTopY, railBackZ],
            [railOuterX, railTopY, railFrontZ],
            0.03 * S,
            matSteel,
            { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            'terrace_top_rail_front',
            [terraceCenterX - terraceW * 0.5 + 0.08 * S, railTopY, railFrontZ],
            [railOuterX, railTopY, railFrontZ],
            0.03 * S,
            matSteel,
            { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            'terrace_mid_rail_side',
            [railOuterX, terraceY + 0.46 * S, railBackZ],
            [railOuterX, terraceY + 0.46 * S, railFrontZ],
            0.018 * S,
            matSteel,
            { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            'terrace_mid_rail_front',
            [terraceCenterX - terraceW * 0.5 + 0.08 * S, terraceY + 0.46 * S, railFrontZ],
            [railOuterX, terraceY + 0.46 * S, railFrontZ],
            0.018 * S,
            matSteel,
            { parent: animGroup, embed: 0.02 * S }
        );
    }
    isoGeo.dispose();

    // 9. Optional Rooftop Solar Array, AC Condenser, Planter & Front Pergola Awning
    if (hasRoofDeckAndSolar) {
        const solarCenterX = L.floors === 2 ? L.upperOffsetX - 0.35 * S : -L.contW * 0.14;
        const solarSpanW = L.floors === 2 ? L.upperW * 0.48 : L.contW * 0.44;
        const solarPanelW = solarSpanW * 0.46;
        const solarPanelD = 1.25 * S;
        const solarY = L.roofTopY + 0.34 * S;

        for (const [pi, sgn] of [[1, -1], [2, 1]]) {
            const px = solarCenterX + sgn * (solarPanelW * 0.55);
            const panelFrame = markNamedPart(makeMesh(
                `solar_panel_frame_${pi}`,
                makeRoundedBox(solarPanelW, 0.07 * S, solarPanelD, 0.015 * S, 1, 2.5),
                matSteel
            ));
            panelFrame.position.set(px, solarY, L.contZ);
            panelFrame.rotation.x = 0.24;
            const panelCells = makeMesh(
                `solar_panel_cells_${pi}`,
                makeRoundedBox(solarPanelW - 0.10 * S, 0.025 * S, solarPanelD - 0.10 * S, 0.006 * S, 1, 2.5),
                matSolar
            );
            panelCells.position.set(px, solarY + 0.036 * S, L.contZ + 0.01 * S);
            panelCells.rotation.x = 0.24;
            animGroup.add(panelFrame, panelCells);

            makeStrutBetween(
                `solar_leg_front_${pi}`,
                [px, L.roofTopY, L.contZ + 0.38 * S],
                [px, solarY - 0.08 * S, L.contZ + 0.38 * S],
                0.03 * S,
                matSteel,
                { parent: animGroup, embed: 0.025 * S }
            );
            makeStrutBetween(
                `solar_leg_back_${pi}`,
                [px, L.roofTopY, L.contZ - 0.38 * S],
                [px, solarY + 0.06 * S, L.contZ - 0.38 * S],
                0.03 * S,
                matSteel,
                { parent: animGroup, embed: 0.025 * S }
            );
        }

        // Rooftop HVAC condenser unit
        const acX = L.floors === 2 ? L.upperOffsetX + L.upperW * 0.30 : L.contW * 0.30;
        const acZ = L.contZ - 0.42 * S;
        const acUnit = markNamedPart(makeMesh(
            'rooftop_ac_unit',
            makeRecessedPanel(0.74 * S, 0.56 * S, 0.46 * S, 0.08 * S, 0.10 * S, 0.018 * S),
            matUpper
        ));
        acUnit.position.set(acX, L.roofTopY + 0.30 * S, acZ);
        const acGrille = makeMesh(
            'rooftop_ac_grille',
            makeRoundedBox(0.52 * S, 0.36 * S, 0.03 * S, 0.008 * S, 1, 2.5),
            matSteel
        );
        acGrille.position.set(acX, L.roofTopY + 0.30 * S, acZ + 0.16 * S);
        animGroup.add(acUnit, acGrille);

        // Rooftop cedar planter with cloud-puff vinyl shrubs
        const planX = acX;
        const planZ = L.contZ + 0.46 * S;
        const planter = makeMesh(
            'rooftop_cedar_planter',
            makeRoundedBox(0.92 * S, 0.32 * S, 0.56 * S, 0.03 * S, 1, 2.45),
            matTimber
        );
        planter.position.set(planX, L.roofTopY + 0.15 * S, planZ);
        animGroup.add(planter);

        const roofBushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.2, scaleY: 0.86, scaleZ: 1.05 });
        for (const [bi, dx] of [[1, -0.22 * S], [2, 0.22 * S]]) {
            const rb = makeMesh(`rooftop_planter_bush_${bi}`, roofBushGeo, matGrass);
            rb.position.set(planX + dx, L.roofTopY + 0.36 * S, planZ);
            animGroup.add(rb);
        }
        roofBushGeo.dispose();

        // Front cedar pergola awning over ground porch
        const pergW = doorBayW + 0.62 * S;
        const pergY = L.contBotY + L.contH - 0.16 * S;
        const pergFrontZ = L.deckZ + L.deckD * 0.42;
        const pergHeader = markNamedPart(makeMesh(
            'porch_pergola_header',
            makeRoundedBox(pergW, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.5),
            matSteel
        ));
        pergHeader.position.set(doorBayX, pergY, pergFrontZ);
        animGroup.add(pergHeader);

        for (const sgn of [-1, 1]) {
            const px = doorBayX + sgn * (pergW * 0.5 - 0.08 * S);
            makeStrutBetween(
                `pergola_post_${sgn > 0 ? 'l' : 'r'}`,
                [px, L.deckTopY, pergFrontZ],
                [px, pergY, pergFrontZ],
                0.048 * S,
                matSteel,
                { parent: animGroup, embed: 0.03 * S }
            );
        }
        const slatGeo = makeRoundedBox(0.08 * S, 0.10 * S, pergFrontZ - frontWallZ + 0.06 * S, 0.015 * S, 1, 2.5);
        for (let i = 0; i < 6; i++) {
            const sx = doorBayX - pergW * 0.44 + (i / 5) * (pergW * 0.88);
            const slat = makeMesh(`pergola_louver_${i}`, slatGeo, matTimber);
            slat.position.set(sx, pergY + 0.05 * S, (frontWallZ + pergFrontZ) * 0.5);
            animGroup.add(slat);
        }
        slatGeo.dispose();
    }

    // 10. Ground Plinth Vinyl Foliage Accents (clamped inside plinth footprint)
    const groundBushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.25, scaleY: 0.82, scaleZ: 1.1 });
    const clampX = L.plinthW * 0.5 - 0.44 * S;
    const clampZ = L.plinthD * 0.5 - 0.44 * S;
    for (const [gi, gx, gz] of [
        [1, clampX, clampZ - 0.10 * S],
        [2, -clampX, clampZ - 0.18 * S]
    ]) {
        const gb = makeMesh(`plinth_shrub_${gi}`, groundBushGeo, matGrass);
        gb.position.set(gx, L.plinthH + 0.18 * S, gz);
        animGroup.add(gb);
    }
    groundBushGeo.dispose();

    // 11. Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [doorBayX, L.deckTopY, L.deckZ + L.deckD * 0.5 + 0.25 * S], [0, 0, 0], {
        accepts: ['character_npc', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + 0.04 * S, L.contZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [tallWinX, L.contBotY + L.contH * 0.22, frontWallZ + 0.04 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider([plinth, contHull, deckBase], {
        name: 'col_container_ground',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    if (upperHull) {
        addAutoCollider(upperHull, {
            name: 'col_container_loft',
            type: 'box',
            parentNode: animGroup,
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