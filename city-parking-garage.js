// Asset: city_parking_garage | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center
// Blueprint: Multi-deck urban parking structure + glass stair tower + boom barriers + rooftop solar canopy

export const meta = {
    id: 'city_parking_garage',
    name: 'City Multi-Level Parking Garage',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'parking_structure', 'night_beacon', 'articulated_barrier'],
    sceneTags: ['parking', 'garage', 'city', 'building', 'landmark', 'architecture', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_concrete', options: ['civic_concrete', 'metro_slate', 'terracotta_plaza'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLevels: { type: 'number', group: 'proportion', default: 6, min: 5, max: 7, step: 1 },
        hasRooftopCanopy: { type: 'boolean', group: 'structure', default: true },
        barrierOpen: { type: 'number', group: 'state', default: 0.25, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.05, step: 0.01 }
    },
    presets: {
        default_hero: { label: 'Civic Concrete Garage', values: { colorway: 'civic_concrete', accentColor: '', deckLevels: 6, hasRooftopCanopy: true, barrierOpen: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 5-Deck Lot', values: { colorway: 'civic_concrete', accentColor: '', deckLevels: 5, hasRooftopCanopy: false, barrierOpen: 0.0, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand 7-Deck Hub', values: { colorway: 'metro_slate', accentColor: '', deckLevels: 7, hasRooftopCanopy: true, barrierOpen: 0.85, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'Night Neon Parkade', values: { colorway: 'metro_slate', accentColor: '#00E5FF', deckLevels: 6, hasRooftopCanopy: true, barrierOpen: 0.65, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Open-Roof Terracotta', values: { colorway: 'terracotta_plaza', accentColor: '#FF9E2C', deckLevels: 6, hasRooftopCanopy: false, barrierOpen: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_city_asphalt_road', 'golden_patrol_cruiser', 'golden_solar_obelisk', 'golden_steam_turbine_gear'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['civic_concrete', 'metro_slate', 'terracotta_plaza'], 'civic_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLevels = clampInt(options.deckLevels, 5, 7, 6);
    const hasRooftopCanopy = options.hasRooftopCanopy !== undefined ? Boolean(options.hasRooftopCanopy) : true;
    const barrierOpen = clamp(options.barrierOpen, 0, 1, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.05, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLevels, hasRooftopCanopy, barrierOpen, nightMode, scale: S });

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
        civic_concrete: { concrete: '#D8D4CC', trim: '#2F6FD6', dark: '#3A414A', asphalt: '#2E333B', safety: '#E6A82E', glow: '#FF9E2C', signBg: '#1D5BB8' },
        metro_slate: { concrete: '#5E6673', trim: '#2A3342', dark: '#232830', asphalt: '#262B33', safety: '#D4A24C', glow: '#00E5FF', signBg: '#163A5F' },
        terracotta_plaza: { concrete: '#D9C2A8', trim: '#B8543C', dark: '#463E3B', asphalt: '#32353B', safety: '#E8B63E', glow: '#FF9E2C', signBg: '#963A28' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deckLevels,
        plinthW: 17.6 * S, plinthH: 0.80 * S, plinthD: 14.4 * S,
        bodyW: 14.8 * S, bodyD: 11.6 * S,
        groundH: 4.0 * S, deckH: 3.05 * S, slabThick: 0.42 * S, parapetH: 1.08 * S,
        towerW: 3.1 * S, towerD: 4.6 * S, penthouseH: 4.4 * S, pylonH: 4.8 * S,
        rBeacon: 0.28 * S,
        rBollard: 0.16 * S,
        barrierLen: 3.35 * S
    });

    const upperDecks = L.deckLevels - 1;
    const deckBaseY = L.plinthH + L.groundH;
    const roofDeckY = deckBaseY + upperDecks * L.deckH;
    const towerX = L.bodyW * 0.5 + L.towerW * 0.36;
    const towerZ = L.bodyD * 0.24;
    const towerTotalH = L.groundH + upperDecks * L.deckH + L.penthouseH;
    const towerTopY = L.plinthH + towerTotalH;

    const matConcrete = makeMat('mat_garage_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matAsphalt = makeMat('mat_garage_asphalt', 'stone_mineral', {
        color: pal.asphalt, roughness: 0.90, metalness: 0.02
    });
    const matTrim = makeMat('mat_garage_trim', 'primary_surface', {
        color: pal.trim, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines'
    });
    const matDarkMetal = makeMat('mat_garage_steel', 'metal_hardware', {
        color: pal.dark, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrightSteel = makeMat('mat_garage_bright_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSafety = makeMat('mat_garage_safety', 'secondary_trim', {
        color: pal.safety, roughness: 0.42, metalness: 0.06
    });
    const matBarrierRed = makeMat('mat_garage_barrier_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_garage_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.62, depthWrite: false, side: THREE.FrontSide
    });
    const matSolar = makeMat('mat_garage_solar', 'secondary_trim', {
        color: '#1E324A', roughness: 0.22, metalness: 0.38, microKind: 'panel_lines'
    });
    const matGlow = makeMat('mat_garage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeaconRed = makeMat('mat_garage_beacon', 'emissive_core', {
        color: '#FF3B4B', roughness: 0.12, metalness: 0.06,
        emissive: '#FF3B4B', emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: '#FF3B4B', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FF3B4B', nightEmissiveIntensity: 1.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_garage_concrete) matByName.mat_garage_concrete.color.set(p.concrete);
        if (matByName.mat_garage_trim) matByName.mat_garage_trim.color.set(p.trim);
        if (matByName.mat_garage_steel) matByName.mat_garage_steel.color.set(p.dark);
        if (matByName.mat_garage_asphalt) matByName.mat_garage_asphalt.color.set(p.asphalt);
        if (matByName.mat_garage_safety) matByName.mat_garage_safety.color.set(p.safety);
        if (matByName.mat_garage_glow) {
            matByName.mat_garage_glow.color.set(g);
            setDayEmissive(matByName.mat_garage_glow, g, 0.28);
            setNightEmissive(matByName.mat_garage_glow, g, 1.55);
        }
    });

    const plinth = markNamedPart(makeMesh('garage_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.45), matDarkMetal));
    plinth.position.set(0.6 * S, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const driveApron = makeMesh('garage_drive_apron', makeRoundedBox(L.bodyW - 0.8 * S, 0.12 * S, 2.2 * S, 0.04 * S, 1, 2.5), matAsphalt);
    driveApron.position.set(0, L.plinthH + 0.04 * S, L.bodyD * 0.5 + 0.65 * S);
    animGroup.add(driveApron);

    const groundCore = markNamedPart(makeMesh('garage_ground_podium', makeRoundedBox(L.bodyW - 0.16 * S, L.groundH, L.bodyD - 0.16 * S, 0.10 * S, 2, 2.5), matConcrete));
    groundCore.position.set(0, L.plinthH + L.groundH * 0.5 - 0.04 * S, 0);
    animGroup.add(groundCore);

    const portalW = 4.6 * S;
    const portalH = 3.15 * S;
    const portalD = 0.86 * S;
    const portalGeo = makeRecessedPanel(portalW, portalH, portalD, 0.34 * S, 0.62 * S, 0.04 * S);
    for (const [label, px] of [['in', -3.65 * S], ['out', 3.65 * S]]) {
        const portal = markNamedPart(makeMesh(`garage_portal_${label}`, portalGeo, matDarkMetal));
        portal.position.set(px, L.plinthH + portalH * 0.5 - 0.02 * S, L.bodyD * 0.5 + 0.12 * S);
        animGroup.add(portal);

        const interiorBay = makeMesh(`garage_portal_bay_${label}`, makeRoundedBox(portalW - 0.72 * S, portalH - 0.68 * S, 0.08 * S, 0.02 * S, 1, 2.6), matAsphalt);
        interiorBay.position.set(px, L.plinthH + portalH * 0.5 - 0.02 * S, L.bodyD * 0.5 - 0.08 * S);
        animGroup.add(interiorBay);
    }
    portalGeo.dispose();

    const boothH = 2.65 * S;
    const ticketBooth = markNamedPart(makeMesh('garage_ticket_booth', makeRoundedBox(2.05 * S, boothH, 1.85 * S, 0.08 * S, 2, 2.5), matTrim));
    ticketBooth.position.set(0, L.plinthH + boothH * 0.5 - 0.03 * S, L.bodyD * 0.5 + 0.48 * S);
    animGroup.add(ticketBooth);

    const boothGlass = makeMesh('garage_booth_window', makeRoundedBox(1.68 * S, 1.08 * S, 1.52 * S, 0.05 * S, 1, 2.5), matGlass, false);
    boothGlass.position.set(0, L.plinthH + 1.72 * S, L.bodyD * 0.5 + 0.68 * S);
    animGroup.add(boothGlass);

    const boothRoof = makeMesh('garage_booth_canopy', makeRoundedBox(2.45 * S, 0.24 * S, 2.25 * S, 0.06 * S, 2, 2.5), matDarkMetal);
    boothRoof.position.set(0, L.plinthH + boothH + 0.08 * S, L.bodyD * 0.5 + 0.54 * S);
    animGroup.add(boothRoof);

    const entryFascia = markNamedPart(makeMesh('garage_entry_fascia', makeRoundedBox(L.bodyW + 0.42 * S, 0.88 * S, 0.72 * S, 0.08 * S, 2, 2.5), matTrim));
    entryFascia.position.set(0, L.plinthH + L.groundH - 0.34 * S, L.bodyD * 0.5 + 0.32 * S);
    animGroup.add(entryFascia);

    const matEntrySign = makeCanvasDecal('mat_garage_entry_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.safety;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PARKING  •  OPEN', w * 0.42, h * 0.52, w * 0.72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('2.2M', w * 0.86, h * 0.52, w * 0.20);
    }, {
        width: 512, height: 128, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('garage_entry_marquee', entryFascia, matEntrySign, [6.4 * S, 0.68 * S], {
        face: '+z', surfaceOffset: 0.018 * S, parent: animGroup
    });

    const barrierBoxGeo = makeRoundedBox(0.56 * S, 1.18 * S, 0.56 * S, 0.06 * S, 2, 2.5);
    const barrierArmGeo = makeRoundedBox(L.barrierLen, 0.14 * S, 0.12 * S, 0.03 * S, 1, 2.5);
    const barrierStripeGeo = makeRoundedBox(0.42 * S, 0.16 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    const openAngleRad = barrierOpen * (76 * Math.PI / 180);

    for (const [bName, bx, dirX] of [['in', -1.28 * S, -1], ['out', 1.28 * S, 1]]) {
        const bBox = markNamedPart(makeMesh(`barrier_box_${bName}`, barrierBoxGeo, matSafety));
        bBox.position.set(bx, L.plinthH + 0.56 * S, L.bodyD * 0.5 + 1.12 * S);
        animGroup.add(bBox);

        const bPivot = mountPivotAtLocal(`barrier_${bName}_pivot`, animGroup, [bx + dirX * 0.18 * S, L.plinthH + 0.96 * S, L.bodyD * 0.5 + 1.12 * S], {
            role: 'barrier_gate',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: dirX < 0 ? [-82, 0] : [0, 82] }
        });
        const bOffset = makeOffsetGroup(bPivot, `barrier_${bName}_offset`, { rot: [0, 0, dirX < 0 ? -openAngleRad : openAngleRad] });
        const arm = makeMesh(`barrier_arm_${bName}`, barrierArmGeo, matConcrete);
        arm.position.set(dirX * (L.barrierLen * 0.5), 0, 0);
        bOffset.add(arm);

        for (let si = 0; si < 3; si++) {
            const stripe = makeMesh(`barrier_stripe_${bName}_${si + 1}`, barrierStripeGeo, matBarrierRed);
            stripe.position.set(dirX * (0.65 * S + si * 0.96 * S), 0, 0);
            bOffset.add(stripe);
        }
    }
    barrierBoxGeo.dispose();
    barrierArmGeo.dispose();
    barrierStripeGeo.dispose();

    const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.34 * S, L.slabThick, L.bodyD + 0.34 * S, 0.08 * S, 2, 2.5));
    const deckFloorGeo = makeRoundedBox(L.bodyW - 0.40 * S, 0.08 * S, L.bodyD - 0.40 * S, 0.02 * S, 1, 2.6);
    const frontParaGeo = makeRoundedBox(L.bodyW + 0.16 * S, L.parapetH, 0.34 * S, 0.06 * S, 2, 2.5);
    const sideParaGeo = makeRoundedBox(0.34 * S, L.parapetH, L.bodyD - 0.54 * S, 0.06 * S, 2, 2.5);
    const trimBandGeo = makeRoundedBox(L.bodyW + 0.26 * S, 0.22 * S, 0.12 * S, 0.03 * S, 1, 2.5);
    const railGeo = makeRoundedBox(L.bodyW - 0.24 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5);
    const colGeo = makeRoundedBox(0.68 * S, L.deckH + 0.08 * S, 0.68 * S, 0.07 * S, 1, 2.5);
    const rampGeo = makeRoundedBox(3.4 * S, 0.26 * S, 6.4 * S, 0.05 * S, 1, 2.5);
    const lightStripGeo = makeRoundedBox(4.2 * S, 0.08 * S, 0.18 * S, 0.02 * S, 1, 2.5);

    const colXs = [-L.bodyW * 0.46, -L.bodyW * 0.16, L.bodyW * 0.16, L.bodyW * 0.46];
    const colZs = [-L.bodyD * 0.46, L.bodyD * 0.46];

    for (let i = 0; i <= upperDecks; i++) {
        const ySlab = deckBaseY + i * L.deckH;
        const slab = markNamedPart(makeMesh(`garage_deck_slab_${i + 1}`, slabGeo, matConcrete));
        slab.position.set(0, ySlab, 0);
        animGroup.add(slab);

        const asphaltDeck = makeMesh(`garage_deck_asphalt_${i + 1}`, deckFloorGeo, matAsphalt);
        asphaltDeck.position.set(0, ySlab + L.slabThick * 0.5 + 0.02 * S, 0);
        animGroup.add(asphaltDeck);

        const paraY = ySlab + L.slabThick * 0.5 + L.parapetH * 0.5 - 0.04 * S;
        for (const sz of [-1, 1]) {
            const fp = makeMesh(`garage_parapet_z_${i + 1}_${sz > 0 ? 'f' : 'b'}`, frontParaGeo, matConcrete);
            fp.position.set(0, paraY, sz * (L.bodyD * 0.5 - 0.02 * S));
            animGroup.add(fp);

            const tb = makeMesh(`garage_trim_band_${i + 1}_${sz > 0 ? 'f' : 'b'}`, trimBandGeo, i === upperDecks ? matSafety : matTrim);
            tb.position.set(0, ySlab + 0.04 * S, sz * (L.bodyD * 0.5 + 0.16 * S));
            animGroup.add(tb);

            const guardRail = makeMesh(`garage_guard_rail_${i + 1}_${sz > 0 ? 'f' : 'b'}`, railGeo, matBrightSteel);
            guardRail.position.set(0, paraY + L.parapetH * 0.5 + 0.24 * S, sz * (L.bodyD * 0.5 - 0.02 * S));
            animGroup.add(guardRail);
        }

        for (const sx of [-1, 1]) {
            const sp = makeMesh(`garage_parapet_x_${i + 1}_${sx > 0 ? 'l' : 'r'}`, sideParaGeo, matConcrete);
            sp.position.set(sx * (L.bodyW * 0.5 - 0.02 * S), paraY, 0);
            animGroup.add(sp);
        }

        if (i < upperDecks) {
            for (const [ci, cx] of colXs.entries()) {
                for (const sz of colZs) {
                    const col = makeMesh(`garage_col_${i + 1}_${ci + 1}_${sz > 0 ? 'f' : 'b'}`, colGeo, matConcrete);
                    col.position.set(cx, ySlab + L.deckH * 0.5, sz);
                    animGroup.add(col);
                }
            }

            const ramp = makeMesh(`garage_interior_ramp_${i + 1}`, rampGeo, matAsphalt);
            const rampSign = i % 2 === 0 ? 1 : -1;
            ramp.position.set(-2.2 * S, ySlab + L.deckH * 0.5, 0);
            ramp.rotation.x = rampSign * 0.44;
            animGroup.add(ramp);

            const lightF = makeMesh(`garage_deck_light_${i + 1}_f`, lightStripGeo, matGlow, false);
            lightF.position.set(0, ySlab + L.deckH - L.slabThick * 0.5 - 0.06 * S, L.bodyD * 0.5 - 0.72 * S);
            const lightB = makeMesh(`garage_deck_light_${i + 1}_b`, lightStripGeo, matGlow, false);
            lightB.position.set(0, ySlab + L.deckH - L.slabThick * 0.5 - 0.06 * S, -(L.bodyD * 0.5 - 0.72 * S));
            animGroup.add(lightF, lightB);
        }
    }
    slabGeo.dispose();
    deckFloorGeo.dispose();
    frontParaGeo.dispose();
    sideParaGeo.dispose();
    trimBandGeo.dispose();
    railGeo.dispose();
    colGeo.dispose();
    rampGeo.dispose();
    lightStripGeo.dispose();

    const towerShell = markNamedPart(makeMesh('garage_stair_tower', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, towerTotalH, L.towerD, 0.12 * S, 2, 2.5)), matConcrete));
    towerShell.position.set(towerX, L.plinthH + towerTotalH * 0.5 - 0.04 * S, towerZ);
    animGroup.add(towerShell);

    const towerGlassH = towerTotalH - 2.2 * S;
    const towerGlassRecess = markNamedPart(makeMesh('garage_stair_curtain_frame', makeRecessedPanel(L.towerW - 0.64 * S, towerGlassH, 0.48 * S, 0.22 * S, 0.30 * S, 0.04 * S), matDarkMetal));
    towerGlassRecess.position.set(towerX, L.plinthH + towerTotalH * 0.5 - 0.12 * S, towerZ + L.towerD * 0.5 + 0.04 * S);
    animGroup.add(towerGlassRecess);

    const towerGlass = makeMesh('garage_stair_glass_front', makeRoundedBox(L.towerW - 1.06 * S, towerGlassH - 0.46 * S, 0.08 * S, 0.02 * S, 1, 2.6), matGlass, false);
    towerGlass.position.set(towerX, L.plinthH + towerTotalH * 0.5 - 0.12 * S, towerZ + L.towerD * 0.5 + 0.14 * S);
    animGroup.add(towerGlass);

    const towerGlowCore = makeMesh('garage_stair_glow_core', makeRoundedBox(0.36 * S, towerGlassH - 1.2 * S, 0.12 * S, 0.04 * S, 1, 2.5), matGlow, false);
    towerGlowCore.position.set(towerX, L.plinthH + towerTotalH * 0.5 - 0.12 * S, towerZ + L.towerD * 0.5 - 0.02 * S);
    animGroup.add(towerGlowCore);

    const towerSideFinGeo = makeRoundedBox(0.24 * S, towerTotalH - 0.6 * S, 0.42 * S, 0.05 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const fin = makeMesh(`garage_tower_fin_${sz > 0 ? 'f' : 'b'}`, towerSideFinGeo, matTrim);
        fin.position.set(towerX + L.towerW * 0.5 + 0.06 * S, L.plinthH + towerTotalH * 0.5, towerZ + sz * (L.towerD * 0.32));
        animGroup.add(fin);
    }
    towerSideFinGeo.dispose();

    const towerCrown = markNamedPart(makeMesh('garage_penthouse_crown', makeRoundedBox(L.towerW + 0.44 * S, 0.56 * S, L.towerD + 0.44 * S, 0.08 * S, 2, 2.5), matDarkMetal));
    towerCrown.position.set(towerX, towerTopY + 0.18 * S, towerZ);
    animGroup.add(towerCrown);

    const pylonMast = markNamedPart(makeMesh('garage_sign_pylon', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, L.pylonH, 0.86 * S, 0.08 * S, 2, 2.5)), matDarkMetal));
    pylonMast.position.set(towerX, towerTopY + L.pylonH * 0.5 + 0.28 * S, towerZ);
    animGroup.add(pylonMast);

    const signBox = markNamedPart(makeMesh('garage_p_sign_box', bakeConvexEdgeHighlight(makeRoundedBox(2.95 * S, 2.95 * S, 0.58 * S, 0.14 * S, 2, 2.45)), matTrim));
    signBox.position.set(towerX, towerTopY + L.pylonH * 0.58 + 0.28 * S, towerZ + 0.42 * S);
    animGroup.add(signBox);

    const matPSign = makeCanvasDecal('mat_garage_p_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.signBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 24;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 310px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('P', w * 0.5, h * 0.54, w * 0.72);
    }, {
        width: 512, height: 512, transparent: false,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#D8EEFF', nightEmissiveIntensity: 1.10
    });
    mountSurfaceDecal('garage_p_sign_front', signBox, matPSign, [2.56 * S, 2.56 * S], { face: '+z', surfaceOffset: 0.018 * S, parent: animGroup });
    mountSurfaceDecal('garage_p_sign_back', signBox, matPSign, [2.56 * S, 2.56 * S], { face: '-z', surfaceOffset: 0.018 * S, parent: animGroup });

    const beaconTopY = towerTopY + L.pylonH + 0.42 * S;
    const beaconStem = makeMesh('garage_beacon_stem', makeRoundedBox(0.24 * S, 0.55 * S, 0.24 * S, 0.04 * S, 1, 2.5), matBrightSteel);
    beaconStem.position.set(towerX, beaconTopY - 0.04 * S, towerZ);
    const beaconOrb = makeMesh('garage_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeaconRed, false);
    beaconOrb.position.set(towerX, beaconTopY + L.rBeacon + 0.16 * S, towerZ);
    animGroup.add(beaconStem, beaconOrb);

    const ventH = upperDecks * L.deckH + 1.8 * S;
    const ventX = -(L.bodyW * 0.5 + 0.58 * S);
    const ventZ = -L.bodyD * 0.28;
    const ventShaft = markNamedPart(makeMesh('garage_vent_shaft', makeRoundedBox(0.96 * S, ventH, 1.48 * S, 0.08 * S, 2, 2.5), matBrightSteel));
    ventShaft.position.set(ventX, deckBaseY + ventH * 0.5 - 0.15 * S, ventZ);
    animGroup.add(ventShaft);

    const ventIntake = makeMesh('garage_vent_intake', makeRecessedPanel(0.42 * S, 1.35 * S, 1.12 * S, 0.14 * S, 0.24 * S, 0.03 * S, { upAxis: '-x' }), matDarkMetal);
    ventIntake.position.set(ventX - 0.44 * S, deckBaseY + ventH - 1.15 * S, ventZ);
    animGroup.add(ventIntake);

    for (const vyFrac of [0.22, 0.55, 0.85]) {
        const by = deckBaseY + ventH * vyFrac;
        makeStrutBetween(`garage_vent_brace_${Math.round(vyFrac * 100)}`, [ventX + 0.36 * S, by, ventZ], [-(L.bodyW * 0.48), by, ventZ], 0.10 * S, matDarkMetal, { parent: animGroup, embed: 0.06 * S });
    }

    const matRoofMarkings = makeCanvasDecal('mat_garage_roof_markings', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8EEF5';
        ctx2d.lineWidth = 10;
        for (let col = 1; col <= 4; col++) {
            const x = (w / 5) * col;
            ctx2d.beginPath();
            ctx2d.moveTo(x, 24);
            ctx2d.lineTo(x, h * 0.34);
            ctx2d.moveTo(x, h * 0.66);
            ctx2d.lineTo(x, h - 24);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = pal.safety;
        ctx2d.lineWidth = 12;
        ctx2d.setLineDash([28, 18]);
        ctx2d.beginPath();
        ctx2d.moveTo(32, h * 0.5);
        ctx2d.lineTo(w - 32, h * 0.5);
        ctx2d.stroke();
    }, { width: 512, height: 384, roughness: 0.84, metalness: 0.02 });
    const topDeckMesh = animGroup.getObjectByName(`garage_deck_asphalt_${upperDecks + 1}`);
    if (topDeckMesh) {
        mountSurfaceDecal('garage_roof_stall_lines', topDeckMesh, matRoofMarkings, [L.bodyW - 1.4 * S, L.bodyD - 1.4 * S], {
            face: '+y', surfaceOffset: 0.018 * S, parent: animGroup
        });
    }

    if (hasRooftopCanopy) {
        const canopyW = 9.4 * S;
        const canopyD = 4.4 * S;
        const canopyY = roofDeckY + 3.25 * S;
        const canopyX = -1.4 * S;
        const canopyZ = -2.4 * S;

        const canopyPanel = markNamedPart(makeMesh('garage_solar_canopy', bakeConvexEdgeHighlight(makeRoundedBox(canopyW, 0.24 * S, canopyD, 0.06 * S, 2, 2.5)), matSolar));
        canopyPanel.position.set(canopyX, canopyY, canopyZ);
        canopyPanel.rotation.x = 0.14;
        animGroup.add(canopyPanel);

        const canopyFrame = makeMesh('garage_solar_frame', makeRoundedBox(canopyW + 0.22 * S, 0.16 * S, canopyD + 0.22 * S, 0.05 * S, 1, 2.5), matDarkMetal);
        canopyFrame.position.set(canopyX, canopyY - 0.14 * S, canopyZ);
        canopyFrame.rotation.x = 0.14;
        animGroup.add(canopyFrame);

        for (const sx of [-3.4 * S, 0, 3.4 * S]) {
            const px = canopyX + sx;
            makeStrutBetween(`canopy_post_${Math.round(sx * 10)}`, [px, roofDeckY + 0.18 * S, canopyZ], [px, canopyY - 0.10 * S, canopyZ], 0.16 * S, matDarkMetal, { parent: animGroup, embed: 0.08 * S });
            makeStrutBetween(`canopy_strut_f_${Math.round(sx * 10)}`, [px, canopyY - 1.15 * S, canopyZ], [px, canopyY - 0.24 * S, canopyZ + 1.35 * S], 0.09 * S, matBrightSteel, { parent: animGroup, embed: 0.06 * S });
            makeStrutBetween(`canopy_strut_b_${Math.round(sx * 10)}`, [px, canopyY - 1.15 * S, canopyZ], [px, canopyY + 0.06 * S, canopyZ - 1.35 * S], 0.09 * S, matBrightSteel, { parent: animGroup, embed: 0.06 * S });
        }

        const hvacGeo = makeRoundedBox(2.05 * S, 1.18 * S, 1.48 * S, 0.08 * S, 2, 2.5);
        const fanGeo = new THREE.CylinderGeometry(0.42 * S, 0.42 * S, 0.16 * S, 10);
        for (const [hi, hx, hz] of [[1, -4.6 * S, 2.8 * S], [2, -2.1 * S, 2.8 * S]]) {
            const unit = markNamedPart(makeMesh(`garage_hvac_unit_${hi}`, hvacGeo, matBrightSteel));
            unit.position.set(hx, roofDeckY + L.slabThick * 0.5 + 0.56 * S, hz);
            animGroup.add(unit);
            const fan = makeMesh(`garage_hvac_fan_${hi}`, fanGeo, matDarkMetal);
            fan.position.set(hx, roofDeckY + L.slabThick * 0.5 + 1.16 * S, hz);
            animGroup.add(fan);
        }
        hvacGeo.dispose();
        fanGeo.dispose();

        const evGeo = makeRoundedBox(0.46 * S, 1.45 * S, 0.34 * S, 0.05 * S, 1, 2.5);
        const evLedGeo = makeRoundedBox(0.32 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, 2.5);
        for (const [ei, ex] of [[1, -3.6 * S], [2, 0.4 * S]]) {
            const charger = makeMesh(`garage_ev_charger_${ei}`, evGeo, matTrim);
            charger.position.set(ex, roofDeckY + L.slabThick * 0.5 + 0.70 * S, canopyZ - 1.25 * S);
            const led = makeMesh(`garage_ev_led_${ei}`, evLedGeo, matGlow, false);
            led.position.set(ex, roofDeckY + L.slabThick * 0.5 + 1.24 * S, canopyZ - 1.08 * S);
            animGroup.add(charger, led);
        }
        evGeo.dispose();
        evLedGeo.dispose();
    }

    const bollardGeo = new THREE.CylinderGeometry(L.rBollard, L.rBollard * 1.1, 0.88 * S, 8);
    for (const [bi, bx, bz] of [
        [1, -6.2 * S, L.bodyD * 0.5 + 1.05 * S],
        [2, 6.2 * S, L.bodyD * 0.5 + 1.05 * S],
        [3, -0.78 * S, L.bodyD * 0.5 + 1.48 * S],
        [4, 0.78 * S, L.bodyD * 0.5 + 1.48 * S]
    ]) {
        const bollard = makeMesh(`garage_safety_bollard_${bi}`, bollardGeo, matSafety);
        bollard.position.set(bx, L.plinthH + 0.40 * S, bz);
        animGroup.add(bollard);
    }
    bollardGeo.dispose();

    addSocket('front_entry', animGroup, [-3.65 * S, L.plinthH + 0.04 * S, L.bodyD * 0.5 + 1.65 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofDeckY + L.slabThick * 0.5 + 0.08 * S, 2.4 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.plinthH + L.groundH - 0.34 * S, L.bodyD * 0.5 + 0.72 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, groundCore], { name: 'col_garage_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerShell, towerCrown, pylonMast], { name: 'col_garage_stair_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_garage_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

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