// Asset: gas_station_fuel_canopy | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Commercial Vinyl-Stylized Gas Station Fuel Canopy with Dispensers, Rooftop Solar/HVAC & Asymmetric Price Pylon
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'gas_station_fuel_canopy',
    name: 'Gas Station Fuel Canopy',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'fuel_service', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['gas_station', 'fuel_canopy', 'city', 'landmark', 'architecture', 'commercial', 'urban'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red_white', options: ['classic_red_white', 'metro_teal_amber', 'eco_cobalt_lime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyWidth: { type: 'number', group: 'proportion', default: 11.6, min: 9.6, max: 13.6, step: 1.0 },
        bayCount: { type: 'integer', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasPricePylon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Red Express', values: { colorway: 'classic_red_white', accentColor: '', canopyWidth: 11.6, bayCount: 2, hasPricePylon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Single-Bay', values: { colorway: 'eco_cobalt_lime', accentColor: '', canopyWidth: 9.6, bayCount: 1, hasPricePylon: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Highway Plaza', values: { colorway: 'classic_red_white', accentColor: '', canopyWidth: 13.6, bayCount: 2, hasPricePylon: true, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Midnight Neon Forecourt', values: { colorway: 'metro_teal_amber', accentColor: '#00E5FF', canopyWidth: 12.6, bayCount: 2, hasPricePylon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Eco Single-Bay Pylon', values: { colorway: 'eco_cobalt_lime', accentColor: '#FF9E2C', canopyWidth: 10.6, bayCount: 1, hasPricePylon: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['convenience_mini_mart', 'ev_fast_charger_hub', 'car_wash_tunnel_bay', 'highway_service_sign_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red_white', 'metro_teal_amber', 'eco_cobalt_lime'], 'classic_red_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyWidth = clamp(options.canopyWidth, 9.6, 13.6, 11.6);
    const bayCount = clampInt(options.bayCount, 1, 2, 2);
    const hasPricePylon = options.hasPricePylon !== undefined ? Boolean(options.hasPricePylon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, canopyWidth, bayCount, hasPricePylon, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_red_white: { body: '#F2F4F7', brand: '#D63638', brandDark: '#9A1F23', glow: '#FF9E2C', signTitle: 'OCTANE 98' },
        metro_teal_amber: { body: '#EAEFF2', brand: '#1B7F84', brandDark: '#125357', glow: '#00E5FF', signTitle: 'METRO FUEL' },
        eco_cobalt_lime: { body: '#F0F5F8', brand: '#2968C8', brandDark: '#1B458A', glow: '#6CE85A', signTitle: 'ECO DRIVE' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bayCount,
        hasPricePylon,
        padW: (canopyWidth + 2.8) * S,
        padD: 9.4 * S,
        padH: 0.24 * S,
        canopyW: canopyWidth * S,
        canopyD: 6.8 * S,
        clearH: 4.55 * S,
        fasciaH: 1.08 * S,
        canopyBaseY: (0.24 + 4.55) * S,
        canopyTopY: (0.24 + 4.55 + 1.08) * S,
        islandW: 1.38 * S,
        islandD: 4.65 * S,
        islandH: 0.22 * S,
        islandSpreadX: bayCount === 2 ? canopyWidth * 0.24 * S : 0,
        rCol: 0.22 * S,
        rBollard: 0.055 * S,
        rHose: 0.024 * S,
        pylonX: -((canopyWidth + 2.8) * 0.41) * S,
        pylonZ: (9.4 * 0.35) * S,
        pylonH: 7.4 * S
    });

    const matAsphalt = makeMat('mat_gs_asphalt', 'stone_mineral', {
        color: '#2E333B', roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matConcrete = makeMat('mat_gs_concrete', 'stone_mineral', {
        color: '#B6BDC6', roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matBody = makeMat('mat_gs_canopy_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.06, microKind: 'panel_lines'
    });
    const matBrand = makeMat('mat_gs_brand_trim', 'secondary_trim', {
        color: pal.brand, roughness: 0.36, metalness: 0.08
    });
    const matBrandDark = makeMat('mat_gs_brand_dark', 'secondary_trim', {
        color: pal.brandDark, roughness: 0.42, metalness: 0.10
    });
    const matSteel = makeMat('mat_gs_steel', 'metal_hardware', {
        color: '#A8B4C0', roughness: roleProfile.roughnessLadder.chromePiston || 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_gs_dark_iron', 'metal_hardware', {
        color: '#343A44', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matYellow = makeMat('mat_gs_safety_yellow', 'secondary_trim', {
        color: '#F0B429', roughness: 0.40, metalness: 0.08
    });
    const matGlass = makeMat('mat_gs_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.52, depthWrite: false
    });
    const matSolar = makeMat('mat_gs_solar', 'metal_hardware', {
        color: '#1E3252', roughness: 0.16, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matLedAccent = makeMat('mat_gs_led_accent', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matDownlight = makeMat('mat_gs_downlight', 'emissive_core', {
        color: '#FFF4DC', roughness: 0.12, metalness: 0.04,
        emissive: '#FFF4DC', emissiveIntensity: nightMode ? 1.48 : 0.24,
        dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.24,
        nightEmissive: '#FFF4DC', nightEmissiveIntensity: 1.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gs_canopy_body) matByName.mat_gs_canopy_body.color.set(p.body);
        if (matByName.mat_gs_brand_trim) matByName.mat_gs_brand_trim.color.set(p.brand);
        if (matByName.mat_gs_brand_dark) matByName.mat_gs_brand_dark.color.set(p.brandDark);
        if (matByName.mat_gs_led_accent) {
            matByName.mat_gs_led_accent.color.set(g);
            setDayEmissive(matByName.mat_gs_led_accent, g, 0.28);
            setNightEmissive(matByName.mat_gs_led_accent, g, 1.55);
        }
    });

    // ---- 1. Forecourt Pad & Curbs ----
    const forecourtPad = markNamedPart(makeMesh('forecourt_pad', makeRoundedBox(L.padW, L.padH, L.padD, 0.08 * S, 2, 2.45), matAsphalt));
    forecourtPad.position.set(0, L.padH * 0.5, 0);
    animGroup.add(forecourtPad);

    const curbStep = markNamedPart(makeMesh('forecourt_curb_skirt', makeRoundedBox(L.padW + 0.28 * S, L.padH * 0.62, L.padD + 0.28 * S, 0.06 * S, 2, 2.5), matConcrete));
    curbStep.position.set(0, L.padH * 0.31, 0);
    animGroup.add(curbStep);

    const laneStripeGeo = makeRoundedBox(0.16 * S, 0.025 * S, L.padD - 0.85 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const stripe = makeMesh(`forecourt_lane_stripe_${sx > 0 ? 'l' : 'r'}`, laneStripeGeo, matYellow);
        stripe.position.set(sx * (L.padW * 0.45), L.padH + 0.006 * S, 0);
        animGroup.add(stripe);
    }
    laneStripeGeo.dispose();

    // ---- 2. Overhead Canopy Deck, Fascia & Soffit Downlights ----
    const canopyDeck = markNamedPart(makeMesh('canopy_deck_main', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.fasciaH, L.canopyD, 0.14 * S, 2, 2.45)), matBody));
    canopyDeck.position.set(0, L.canopyBaseY + L.fasciaH * 0.5, 0);
    animGroup.add(canopyDeck);

    const fasciaBrand = markNamedPart(makeMesh('canopy_fascia_brand', makeRoundedBox(L.canopyW + 0.09 * S, L.fasciaH * 0.48, L.canopyD + 0.09 * S, 0.10 * S, 2, 2.5), matBrand));
    fasciaBrand.position.set(0, L.canopyBaseY + L.fasciaH * 0.64, 0);
    animGroup.add(fasciaBrand);

    const soffitTrim = makeMesh('canopy_soffit_trim', makeRoundedBox(L.canopyW - 0.36 * S, 0.10 * S, L.canopyD - 0.36 * S, 0.04 * S, 1, 2.5), matDarkIron);
    soffitTrim.position.set(0, L.canopyBaseY - 0.02 * S, 0);
    animGroup.add(soffitTrim);

    const ledFrontBackGeo = makeRoundedBox(L.canopyW + 0.14 * S, 0.11 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const ledSideGeo = makeRoundedBox(0.08 * S, 0.11 * S, L.canopyD + 0.14 * S, 0.02 * S, 1, 2.5);
    const ledY = L.canopyBaseY + L.fasciaH * 0.26;
    for (const sz of [-1, 1]) {
        const strip = makeMesh(`canopy_led_${sz > 0 ? 'front' : 'back'}`, ledFrontBackGeo, matLedAccent, false);
        strip.position.set(0, ledY, sz * (L.canopyD * 0.5 + 0.04 * S));
        animGroup.add(strip);
    }
    for (const sx of [-1, 1]) {
        const strip = makeMesh(`canopy_led_${sx > 0 ? 'l' : 'r'}`, ledSideGeo, matLedAccent, false);
        strip.position.set(sx * (L.canopyW * 0.5 + 0.04 * S), ledY, 0);
        animGroup.add(strip);
    }
    ledFrontBackGeo.dispose();
    ledSideGeo.dispose();

    const matFasciaDecal = makeCanvasDecal('mat_gs_fascia_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.brand;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(68, h * 0.5, 34, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.signTitle, w * 0.56, h * 0.52, w - 150);
    }, { width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.06, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.15, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95 });

    mountSurfaceDecal('canopy_brand_sign_front', fasciaBrand, matFasciaDecal, [4.2 * S, 0.44 * S], { face: '+z', surfaceOffset: 0.018 * S, parent: animGroup });
    mountSurfaceDecal('canopy_brand_sign_back', fasciaBrand, matFasciaDecal, [4.2 * S, 0.44 * S], { face: '-z', surfaceOffset: 0.018 * S, parent: animGroup });

    // Under-canopy recessed LED light panels
    const dlFrameGeo = makeRoundedBox(1.18 * S, 0.08 * S, 0.72 * S, 0.02 * S, 1, 2.5);
    const dlLensGeo = makeRoundedBox(1.02 * S, 0.04 * S, 0.56 * S, 0.01 * S, 1, 2.5);
    const lightCols = [-L.canopyW * 0.32, 0, L.canopyW * 0.32];
    const lightRows = [-L.canopyD * 0.24, L.canopyD * 0.24];
    for (let ci = 0; ci < lightCols.length; ci++) {
        for (let ri = 0; ri < lightRows.length; ri++) {
            const dlF = makeMesh(`canopy_dl_frame_${ci + 1}_${ri + 1}`, dlFrameGeo, matSteel);
            dlF.position.set(lightCols[ci], L.canopyBaseY - 0.04 * S, lightRows[ri]);
            const dlL = makeMesh(`canopy_dl_lens_${ci + 1}_${ri + 1}`, dlLensGeo, matDownlight, false);
            dlL.position.set(lightCols[ci], L.canopyBaseY - 0.075 * S, lightRows[ri]);
            animGroup.add(dlF, dlL);
        }
    }
    dlFrameGeo.dispose();
    dlLensGeo.dispose();

    // ---- 3. Rooftop Architectural Detail (Top-Down Polish) ----
    const roofParapet = markNamedPart(makeMesh('canopy_roof_parapet', makeRoundedBox(L.canopyW - 0.48 * S, 0.16 * S, L.canopyD - 0.48 * S, 0.05 * S, 1, 2.5), matDarkIron));
    roofParapet.position.set(0, L.canopyTopY + 0.05 * S, 0);
    animGroup.add(roofParapet);

    const hvacBody = markNamedPart(makeMesh('roof_hvac_unit', makeRoundedBox(1.55 * S, 0.68 * S, 1.15 * S, 0.06 * S, 2, 2.5), matSteel));
    hvacBody.position.set(L.canopyW * 0.26, L.canopyTopY + 0.44 * S, -L.canopyD * 0.18);
    animGroup.add(hvacBody);
    const hvacLouver = makeMesh('roof_hvac_louver', makeRecessedPanel(1.12 * S, 0.42 * S, 0.12 * S, 0.07 * S, 0.06 * S, 0.015 * S), matDarkIron);
    hvacLouver.position.set(L.canopyW * 0.26, L.canopyTopY + 0.44 * S, -L.canopyD * 0.18 + 0.56 * S);
    animGroup.add(hvacLouver);

    const solarGeo = makeRoundedBox(2.45 * S, 0.09 * S, 1.55 * S, 0.02 * S, 1, 2.5);
    for (let si = 0; si < 2; si++) {
        const sx = -L.canopyW * 0.26 + si * 2.85 * S;
        const sz = -L.canopyD * 0.16;
        const panel = markNamedPart(makeMesh(`roof_solar_panel_${si + 1}`, solarGeo, matSolar));
        panel.position.set(sx, L.canopyTopY + 0.36 * S, sz);
        panel.rotation.x = 0.22;
        animGroup.add(panel);
        for (const dx of [-0.95 * S, 0.95 * S]) {
            makeStrutBetween(`roof_solar_strut_${si + 1}_${dx > 0 ? 'l' : 'r'}`, [sx + dx, L.canopyTopY + 0.08 * S, sz - 0.55 * S], [sx + dx, L.canopyTopY + 0.46 * S, sz - 0.55 * S], 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        }
    }
    solarGeo.dispose();

    makeStrutBetween('roof_conduit_main', [-L.canopyW * 0.26, L.canopyTopY + 0.16 * S, -L.canopyD * 0.16], [L.canopyW * 0.26, L.canopyTopY + 0.16 * S, -L.canopyD * 0.18], 0.045 * S, matSteel, { parent: animGroup, embed: 0.04 * S });

    // ---- 4. Fuel Islands, Columns, Dispensers, Hoses & Bollards ----
    const matScreenDecal = makeCanvasDecal('mat_gs_dispenser_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#55FF99';
        ctx2d.font = 'bold 48px monospace';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('042.50', w - 24, h * 0.38, w - 48);
        ctx2d.fillStyle = '#FFCC44';
        ctx2d.font = 'bold 38px monospace';
        ctx2d.fillText('18.40 L', w - 24, h * 0.72, w - 48);
    }, { width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.05, dayEmissive: '#44DD88', dayEmissiveIntensity: 0.25, nightEmissive: '#55FF99', nightEmissiveIntensity: 1.15 });

    const islandXs = bayCount === 2 ? [-L.islandSpreadX, L.islandSpreadX] : [0];
    const colGeo = makeRoundedBox(L.rCol * 2, L.clearH + 0.16 * S, L.rCol * 2, 0.05 * S, 2, 2.5);
    const colBaseGeo = makeRoundedBox(L.rCol * 2.75, 0.28 * S, L.rCol * 2.75, 0.04 * S, 2, 2.5);
    const colCapGeo = makeRoundedBox(L.rCol * 2.9, 0.24 * S, L.rCol * 2.9, 0.04 * S, 2, 2.5);
    const dispBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 1.92 * S, 0.56 * S, 0.07 * S, 2, 2.45));
    const dispHeadGeo = makeRoundedBox(0.92 * S, 0.34 * S, 0.62 * S, 0.06 * S, 2, 2.5);
    const dispRecessGeo = makeRecessedPanel(0.18 * S, 0.78 * S, 0.34 * S, 0.04 * S, 0.09 * S, 0.015 * S, { upAxis: '+x' });
    const nozzleGeo = makeRoundedBox(0.08 * S, 0.22 * S, 0.14 * S, 0.02 * S, 1, 2.5);
    const binGeo = makeRoundedBox(0.46 * S, 0.86 * S, 0.46 * S, 0.05 * S, 2, 2.5);
    const binHoodGeo = makeRoundedBox(0.50 * S, 0.22 * S, 0.50 * S, 0.04 * S, 2, 2.5);
    const flangeGeo = makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.02 * S, 1, 2.5);

    const islandTopY = L.padH + L.islandH;
    const islandNodes = [];

    for (let bi = 0; bi < islandXs.length; bi++) {
        const ix = islandXs[bi];
        const bayIdx = bi + 1;

        const islBase = markNamedPart(makeMesh(`fuel_island_${bayIdx}`, makeRoundedBox(L.islandW, L.islandH, L.islandD, 0.10 * S, 2, 2.4), matConcrete));
        islBase.position.set(ix, L.padH + L.islandH * 0.5 - 0.01 * S, 0);
        animGroup.add(islBase);
        islandNodes.push(islBase);

        const islTrim = makeMesh(`fuel_island_bumper_${bayIdx}`, makeRoundedBox(L.islandW + 0.06 * S, 0.08 * S, L.islandD + 0.06 * S, 0.04 * S, 1, 2.5), matYellow);
        islTrim.position.set(ix, L.padH + 0.05 * S, 0);
        animGroup.add(islTrim);

        // Twin Steel Canopy Columns per island
        for (const sz of [-1, 1]) {
            const cz = sz * (L.islandD * 0.30);
            const cTag = sz > 0 ? 'f' : 'b';
            const col = markNamedPart(makeMesh(`canopy_col_${bayIdx}_${cTag}`, colGeo, matSteel));
            col.position.set(ix, islandTopY + L.clearH * 0.5 - 0.08 * S, cz);
            const cBase = makeMesh(`canopy_col_base_${bayIdx}_${cTag}`, colBaseGeo, matBrandDark);
            cBase.position.set(ix, islandTopY + 0.12 * S, cz);
            const cCap = makeMesh(`canopy_col_cap_${bayIdx}_${cTag}`, colCapGeo, matDarkIron);
            cCap.position.set(ix, L.canopyBaseY - 0.08 * S, cz);
            animGroup.add(col, cBase, cCap);

            if (sz < 0) {
                makeStrutBetween(`col_downspout_${bayIdx}`, [ix + L.rCol + 0.05 * S, L.canopyBaseY + 0.04 * S, cz], [ix + L.rCol + 0.05 * S, islandTopY - 0.02 * S, cz], 0.042 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S });
            }
        }

        // Fire Extinguisher Cabinet on first island rear column (Back-3/4 Polish)
        if (bi === 0) {
            const fireCab = markNamedPart(makeMesh('column_fire_cabinet', makeRecessedPanel(0.36 * S, 0.62 * S, 0.18 * S, 0.04 * S, 0.10 * S, 0.016 * S), matBrand));
            fireCab.position.set(ix, islandTopY + 1.35 * S, -L.islandD * 0.30 - L.rCol - 0.06 * S);
            fireCab.rotation.y = Math.PI;
            animGroup.add(fireCab);
        }

        // Overhead Bay Number Sign
        const baySignMat = makeCanvasDecal(`mat_gs_bay_num_${bayIdx}`, (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.brandDark;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FFFFFF';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 120px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(`0${bayIdx}`, w * 0.5, h * 0.54, w - 40);
        }, { width: 256, height: 256, transparent: false, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92 });

        const baySignBox = markNamedPart(makeMesh(`bay_sign_box_${bayIdx}`, makeRoundedBox(0.62 * S, 0.52 * S, 0.14 * S, 0.03 * S, 1, 2.5), matDarkIron));
        baySignBox.position.set(ix, L.canopyBaseY - 0.55 * S, L.islandD * 0.30 + L.rCol + 0.08 * S);
        animGroup.add(baySignBox);
        mountSurfaceDecal(`bay_sign_decal_${bayIdx}`, baySignBox, baySignMat, [0.48 * S, 0.42 * S], { face: '+z', surfaceOffset: 0.015 * S, parent: animGroup });

        // Twin Fuel Dispensers per island
        for (const dz of [-0.62 * S, 0.62 * S]) {
            const dTag = dz > 0 ? 'f' : 'b';
            const disp = markNamedPart(makeMesh(`fuel_dispenser_${bayIdx}_${dTag}`, dispBodyGeo, matBody));
            disp.position.set(ix, islandTopY + 0.94 * S, dz);
            const dHead = makeMesh(`fuel_dispenser_head_${bayIdx}_${dTag}`, dispHeadGeo, matBrand);
            dHead.position.set(ix, islandTopY + 1.82 * S, dz);
            const dRecess = makeMesh(`fuel_dispenser_holster_${bayIdx}_${dTag}`, dispRecessGeo, matDarkIron);
            dRecess.position.set(ix + 0.42 * S, islandTopY + 1.12 * S, dz);
            animGroup.add(disp, dHead, dRecess);

            mountSurfaceDecal(`disp_screen_f_${bayIdx}_${dTag}`, disp, matScreenDecal, [0.56 * S, 0.46 * S], { face: '+z', offsetUV: [0, 0.28 * S], surfaceOffset: 0.015 * S, parent: animGroup });
            mountSurfaceDecal(`disp_screen_b_${bayIdx}_${dTag}`, disp, matScreenDecal, [0.56 * S, 0.46 * S], { face: '-z', offsetUV: [0, 0.28 * S], surfaceOffset: 0.015 * S, parent: animGroup });

            // Sculpted Hose Loop & Nozzle on both +X and -X service sides
            for (const hx of [-1, 1]) {
                const hTag = hx > 0 ? 'l' : 'r';
                const hosePts = [
                    [ix + hx * 0.40 * S, islandTopY + 1.68 * S, dz],
                    [ix + hx * 0.56 * S, islandTopY + 1.36 * S, dz + 0.08 * S],
                    [ix + hx * 0.58 * S, islandTopY + 0.78 * S, dz + 0.10 * S],
                    [ix + hx * 0.46 * S, islandTopY + 1.06 * S, dz]
                ];
                const hoseGeo = makeTaperedTube(hosePts, L.rHose, 12, 7);
                animGroup.add(makeMesh(`fuel_hose_${bayIdx}_${dTag}_${hTag}`, hoseGeo, matDarkIron));
                hoseGeo.dispose();

                const nozzle = makeMesh(`fuel_nozzle_${bayIdx}_${dTag}_${hTag}`, nozzleGeo, matBrand);
                nozzle.position.set(ix + hx * 0.45 * S, islandTopY + 1.14 * S, dz);
                animGroup.add(nozzle);
            }
        }

        // Protective U-Shaped Crash Bollards & Service Bins at island ends
        for (const sz of [-1, 1]) {
            const endTag = sz > 0 ? 'f' : 'b';
            const bz = sz * (L.islandD * 0.47);
            const uPts = [
                [ix - 0.36 * S, islandTopY - 0.03 * S, bz],
                [ix - 0.36 * S, islandTopY + 0.76 * S, bz],
                [ix - 0.24 * S, islandTopY + 0.88 * S, bz],
                [ix + 0.24 * S, islandTopY + 0.88 * S, bz],
                [ix + 0.36 * S, islandTopY + 0.76 * S, bz],
                [ix + 0.36 * S, islandTopY - 0.03 * S, bz]
            ];
            const uGeo = makeTaperedTube(uPts, L.rBollard, 14, 8);
            animGroup.add(markNamedPart(makeMesh(`island_bollard_${bayIdx}_${endTag}`, uGeo, matYellow)));
            uGeo.dispose();

            for (const sx of [-0.36 * S, 0.36 * S]) {
                const fl = makeMesh(`bollard_flange_${bayIdx}_${endTag}_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matDarkIron);
                fl.position.set(ix + sx, islandTopY + 0.02 * S, bz);
                animGroup.add(fl);
            }

            const bin = makeMesh(`service_bin_${bayIdx}_${endTag}`, binGeo, matDarkIron);
            bin.position.set(ix, islandTopY + 0.42 * S, sz * (L.islandD * 0.39));
            const binHood = makeMesh(`service_bin_hood_${bayIdx}_${endTag}`, binHoodGeo, matBrand);
            binHood.position.set(ix, islandTopY + 0.90 * S, sz * (L.islandD * 0.39));
            animGroup.add(bin, binHood);
        }

        addSocket(`fuel_bay_${bayIdx}`, animGroup, [ix + (bayIdx === 1 ? -1.85 * S : 1.85 * S), L.padH, 0], [0, 0, 0], { accepts: ['prop_small', 'character_driver'] });
    }
    colGeo.dispose(); colBaseGeo.dispose(); colCapGeo.dispose();
    dispBodyGeo.dispose(); dispHeadGeo.dispose(); dispRecessGeo.dispose();
    nozzleGeo.dispose(); binGeo.dispose(); binHoodGeo.dispose(); flangeGeo.dispose();

    // ---- 5. Asymmetric Hero Accent: Roadside Price Pylon & Air/Water Kiosk ----
    let pylonNode = null;
    if (hasPricePylon) {
        const pylonPlinth = markNamedPart(makeMesh('price_pylon_plinth', makeRoundedBox(1.55 * S, 0.48 * S, 0.95 * S, 0.06 * S, 2, 2.5), matConcrete));
        pylonPlinth.position.set(L.pylonX, L.padH + 0.22 * S, L.pylonZ);
        animGroup.add(pylonPlinth);

        const pylonShaft = markNamedPart(makeMesh('price_pylon_shaft', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, L.pylonH, 0.56 * S, 0.08 * S, 2, 2.45, 0.92)), matDarkIron));
        pylonShaft.position.set(L.pylonX, L.padH + 0.40 * S + L.pylonH * 0.5, L.pylonZ);
        animGroup.add(pylonShaft);
        pylonNode = pylonShaft;

        const pylonCrown = markNamedPart(makeMesh('price_pylon_crown', makeRoundedBox(1.36 * S, 1.15 * S, 0.68 * S, 0.08 * S, 2, 2.5), matBrand));
        pylonCrown.position.set(L.pylonX, L.padH + 0.40 * S + L.pylonH - 0.52 * S, L.pylonZ);
        animGroup.add(pylonCrown);

        const pylonBeacon = makeMesh('price_pylon_beacon', makeRoundedBox(1.42 * S, 0.14 * S, 0.74 * S, 0.03 * S, 1, 2.5), matLedAccent, false);
        pylonBeacon.position.set(L.pylonX, L.padH + 0.40 * S + L.pylonH + 0.08 * S, L.pylonZ);
        animGroup.add(pylonBeacon);

        const matPylonPrices = makeCanvasDecal('mat_gs_pylon_prices', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brand;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            const rows = [
                ['95', '2.05', '#66FF99'],
                ['97', '3.18', '#FFCC44'],
                ['DSL', '2.85', '#44DDFF']
            ];
            for (let ri = 0; ri < rows.length; ri++) {
                const ry = 85 + ri * 145;
                ctx2d.fillStyle = '#FFFFFF';
                ctx2d.font = 'bold 44px sans-serif';
                ctx2d.textAlign = 'left';
                ctx2d.fillText(rows[ri][0], 24, ry, 84);
                ctx2d.fillStyle = rows[ri][2];
                ctx2d.font = 'bold 62px monospace';
                ctx2d.textAlign = 'right';
                ctx2d.fillText(rows[ri][1], w - 22, ry, w - 115);
            }
        }, { width: 256, height: 480, transparent: false, roughness: 0.18, metalness: 0.05, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.20 });

        mountSurfaceDecal('pylon_prices_front', pylonShaft, matPylonPrices, [0.96 * S, 3.65 * S], { face: '+z', offsetUV: [0, -0.25 * S], surfaceOffset: 0.018 * S, parent: animGroup });
        mountSurfaceDecal('pylon_prices_back', pylonShaft, matPylonPrices, [0.96 * S, 3.65 * S], { face: '-z', offsetUV: [0, -0.25 * S], surfaceOffset: 0.018 * S, parent: animGroup });

        // Opposite-corner Air & Water Service Kiosk
        const kx = L.padW * 0.40, kz = L.padD * 0.34;
        const kiosk = markNamedPart(makeMesh('air_water_kiosk', makeRoundedBox(0.62 * S, 1.38 * S, 0.48 * S, 0.06 * S, 2, 2.5), matBody));
        kiosk.position.set(kx, L.padH + 0.68 * S, kz);
        const kioskCap = makeMesh('air_water_kiosk_cap', makeRoundedBox(0.68 * S, 0.24 * S, 0.54 * S, 0.04 * S, 2, 2.5), matBrand);
        kioskCap.position.set(kx, L.padH + 1.42 * S, kz);
        const kioskGlass = makeMesh('air_water_kiosk_glass', makeRoundedBox(0.38 * S, 0.28 * S, 0.05 * S, 0.01 * S, 1, 2.5), matGlass, false);
        kioskGlass.position.set(kx, L.padH + 1.06 * S, kz + 0.23 * S);
        animGroup.add(kiosk, kioskCap, kioskGlass);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.padH, L.padD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.canopyTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(forecourtPad, { name: 'col_forecourt_pad', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(canopyDeck, { name: 'col_canopy_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    for (let i = 0; i < islandNodes.length; i++) {
        addAutoCollider(islandNodes[i], { name: `col_fuel_island_${i + 1}`, type: 'box', parentNode: animGroup, layer: 'architecture' });
    }
    if (pylonNode) {
        addAutoCollider(pylonNode, { name: 'col_price_pylon', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}