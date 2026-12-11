// Asset: retro_gas_station | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Standalone vinyl-chibi roadside gas station with convenience store, twin-pillar fuel canopy,
// articulated pump islands with hoses, and optional LED price totem sign.

export const meta = {
    id: 'retro_gas_station',
    name: 'Retro Corner Gas Station',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['gas_station', 'fuel', 'building', 'city', 'roadside', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red_teal', options: ['classic_red_teal', 'cobalt_yellow', 'emerald_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyWidth: { type: 'number', group: 'proportion', default: 6.4, min: 5.2, max: 7.6, step: 0.6 },
        pumpIslands: { type: 'number', group: 'structure', default: 2, min: 1, max: 2, step: 1 },
        hasTotemAndProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Red & Teal Station',
            values: { colorway: 'classic_red_teal', accentColor: '', canopyWidth: 6.4, pumpIslands: 2, hasTotemAndProps: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single-Island Stop',
            values: { colorway: 'cobalt_yellow', accentColor: '', canopyWidth: 5.2, pumpIslands: 1, hasTotemAndProps: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Highway Service Plaza',
            values: { colorway: 'classic_red_teal', accentColor: '', canopyWidth: 7.6, pumpIslands: 2, hasTotemAndProps: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Neon Pit Stop',
            values: { colorway: 'cobalt_yellow', accentColor: '#00E5FF', canopyWidth: 7.0, pumpIslands: 2, hasTotemAndProps: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Eco Corner Fuel & Mart',
            values: { colorway: 'emerald_cream', accentColor: '#FF9E2C', canopyWidth: 5.8, pumpIslands: 1, hasTotemAndProps: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['classic_sedan_car', 'highway_asphalt_road', 'ev_charging_kiosk', 'roadside_diner_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red_teal', 'cobalt_yellow', 'emerald_cream'], 'classic_red_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyWidth = clamp(options.canopyWidth, 5.2, 7.6, 6.4);
    const pumpIslands = clampInt(options.pumpIslands, 1, 2, 2);
    const hasTotemAndProps = options.hasTotemAndProps !== undefined ? Boolean(options.hasTotemAndProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, canopyWidth, pumpIslands, hasTotemAndProps, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_red_teal: {
            wall: '#F4EDE1', brand: '#C93B4B', trim: '#2E8A8A',
            bollard: '#F2B830', glow: '#FF9E2C', boardBg: '#1D2430'
        },
        cobalt_yellow: {
            wall: '#EEF2F7', brand: '#2B63C6', trim: '#F0B632',
            bollard: '#F0B632', glow: '#00E5FF', boardBg: '#1A2234'
        },
        emerald_cream: {
            wall: '#F3EFE4', brand: '#2E7D52', trim: '#E59B38',
            bollard: '#E59B38', glow: '#FFE066', boardBg: '#1C2824'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        pumpIslands,
        hasTotemAndProps,
        plinthW: (canopyWidth + 2.8) * S,
        plinthH: 0.22 * S,
        plinthD: 7.6 * S,
        apronW: (canopyWidth + 1.8) * S,
        apronH: 0.16 * S,
        apronD: 3.1 * S,
        apronZ: -2.15 * S,
        storeW: (canopyWidth - 0.5) * S,
        storeH: 2.75 * S,
        storeD: 2.45 * S,
        storeZ: -2.28 * S,
        canopyW: canopyWidth * S,
        canopyH: 0.60 * S,
        canopyD: 3.55 * S,
        canopyY: 3.75 * S,
        canopyZ: 1.55 * S,
        islandW: 1.05 * S,
        islandH: 0.16 * S,
        islandD: 2.35 * S,
        totemH: 5.75 * S,
        rBollard: 0.085 * S,
        rHose: 0.026 * S,
        rBush: 0.26 * S
    });

    const matAsphalt = makeMat('mat_gs_asphalt', 'stone_mineral', { color: '#333942', roughness: 0.90, metalness: 0.02 });
    const matConcrete = makeMat('mat_gs_concrete', 'stone_mineral', { color: '#C6C2B7', roughness: 0.86, metalness: 0.02 });
    const matWall = makeMat('mat_gs_wall', 'primary_surface', { color: pal.wall, roughness: 0.56, metalness: 0.02 });
    const matBrand = makeMat('mat_gs_brand', 'primary_surface', { color: pal.brand, roughness: 0.42, metalness: 0.06 });
    const matTrim = makeMat('mat_gs_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.06 });
    const matBollard = makeMat('mat_gs_bollard', 'secondary_trim', { color: pal.bollard, roughness: 0.40, metalness: 0.08 });
    const matSteel = makeMat('mat_gs_steel', 'metal_hardware', { color: '#BCC7D4', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_gs_dark_iron', 'metal_hardware', { color: '#383F49', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82 });
    const matRubber = makeMat('mat_gs_rubber', 'secondary_trim', { color: '#24282E', roughness: 0.82, metalness: 0.04, microKind: 'rubber' });
    const matGlass = makeMat('mat_gs_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.52, depthWrite: false });
    const matFoliage = makeMat('mat_gs_foliage', 'primary_surface', { color: '#4EA046', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_gs_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matShopGlow = makeMat('mat_gs_shop_glow', 'emissive_core', {
        color: '#FFE6B0', roughness: 0.16, metalness: 0.04,
        emissive: '#FFE6B0', emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: '#FFE6B0', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFE6B0', nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gs_wall) matByName.mat_gs_wall.color.set(p.wall);
        if (matByName.mat_gs_brand) matByName.mat_gs_brand.color.set(p.brand);
        if (matByName.mat_gs_trim) matByName.mat_gs_trim.color.set(p.trim);
        if (matByName.mat_gs_bollard) matByName.mat_gs_bollard.color.set(p.bollard);
        if (matByName.mat_gs_glow) {
            matByName.mat_gs_glow.color.set(g);
            setDayEmissive(matByName.mat_gs_glow, g, 0.28);
            setNightEmissive(matByName.mat_gs_glow, g, 1.55);
        }
    });

    // 1. Forecourt Plinth & Sidewalk Apron
    const plinth = markNamedPart(makeMesh('station_forecourt_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.45), matAsphalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronY = L.plinthH - 0.02 * S;
    const apron = markNamedPart(makeMesh('station_store_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.05 * S, 2, 2.45), matConcrete));
    apron.position.set(0, apronY + L.apronH * 0.5, L.apronZ);
    animGroup.add(apron);

    const curbGeo = makeRoundedBox(L.plinthW * 0.28, 0.11 * S, 0.18 * S, 0.03 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`forecourt_front_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matConcrete);
        curb.position.set(sgn * (L.plinthW * 0.30), L.plinthH + 0.04 * S, L.plinthD * 0.45);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 2. Convenience Store Building
    const storeBaseY = apronY + L.apronH - 0.02 * S;
    const storeBody = markNamedPart(makeMesh('station_mart_body', makeRoundedBox(L.storeW, L.storeH, L.storeD, 0.08 * S, 2, 2.45, 0.96), matWall));
    storeBody.position.set(0, storeBaseY + L.storeH * 0.5, L.storeZ);
    animGroup.add(storeBody);

    const storeDado = makeMesh('station_mart_dado', makeRoundedBox(L.storeW + 0.08 * S, 0.54 * S, L.storeD + 0.08 * S, 0.04 * S, 1, 2.5), matConcrete);
    storeDado.position.set(0, storeBaseY + 0.27 * S, L.storeZ);
    animGroup.add(storeDado);

    const roofTopY = storeBaseY + L.storeH - 0.03 * S;
    const parapet = markNamedPart(makeMesh('station_mart_parapet', bakeConvexEdgeHighlight(makeRoundedBox(L.storeW + 0.22 * S, 0.56 * S, L.storeD + 0.22 * S, 0.07 * S, 2, 2.45)), matBrand));
    parapet.position.set(0, roofTopY + 0.28 * S, L.storeZ);
    animGroup.add(parapet);

    const parapetStripe = makeMesh('station_mart_fascia_stripe', makeRoundedBox(L.storeW + 0.26 * S, 0.14 * S, L.storeD + 0.26 * S, 0.03 * S, 1, 2.5), matTrim);
    parapetStripe.position.set(0, roofTopY + 0.14 * S, L.storeZ);
    animGroup.add(parapetStripe);

    const roofDeck = makeMesh('station_mart_roof_deck', makeRoundedBox(L.storeW - 0.18 * S, 0.10 * S, L.storeD - 0.18 * S, 0.03 * S, 1, 2.5), matAsphalt);
    roofDeck.position.set(0, roofTopY + 0.55 * S, L.storeZ);
    animGroup.add(roofDeck);

    const skylight = makeMesh('station_mart_skylight', makeRecessedPanel(1.35 * S, 0.18 * S, 0.92 * S, 0.12 * S, 0.10 * S, 0.02 * S, { upAxis: '+y' }), matSteel);
    skylight.position.set(-L.storeW * 0.22, roofTopY + 0.64 * S, L.storeZ);
    animGroup.add(skylight);

    const skylightGlass = makeMesh('station_mart_skylight_glass', makeRoundedBox(1.06 * S, 0.05 * S, 0.64 * S, 0.01 * S, 1, 2.6), matGlass, false);
    skylightGlass.position.set(-L.storeW * 0.22, roofTopY + 0.67 * S, L.storeZ);
    animGroup.add(skylightGlass);

    // Front Storefront: Recessed Vestibule, Windows, Awning & 512px Sign
    const frontWallZ = L.storeZ + L.storeD * 0.5;
    const doorBay = markNamedPart(makeMesh('station_mart_entrance', makeRecessedPanel(1.38 * S, 2.02 * S, 0.30 * S, 0.11 * S, 0.22 * S, 0.02 * S), matSteel));
    doorBay.position.set(0, storeBaseY + 1.01 * S, frontWallZ + 0.04 * S);
    animGroup.add(doorBay);

    const doorGlow = makeMesh('station_mart_interior_glow', makeRoundedBox(1.12 * S, 1.76 * S, 0.06 * S, 0.01 * S, 1, 2.6), matShopGlow, false);
    doorGlow.position.set(0, storeBaseY + 1.01 * S, frontWallZ - 0.02 * S);
    animGroup.add(doorGlow);

    const doorGlass = makeMesh('station_mart_door_glass', makeRoundedBox(1.10 * S, 1.74 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlass, false);
    doorGlass.position.set(0, storeBaseY + 1.01 * S, frontWallZ + 0.07 * S);
    animGroup.add(doorGlass);

    const doorMullion = makeMesh('station_mart_door_mullion', makeRoundedBox(0.06 * S, 1.82 * S, 0.08 * S, 0.01 * S, 1, 2.5), matDarkIron);
    doorMullion.position.set(0, storeBaseY + 1.01 * S, frontWallZ + 0.09 * S);
    animGroup.add(doorMullion);

    const winW = Math.min(1.48 * S, (L.storeW - 2.1 * S) * 0.44);
    const winBayGeo = makeRecessedPanel(winW, 1.24 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.02 * S);
    const winGlowGeo = makeRoundedBox(winW - 0.22 * S, 1.02 * S, 0.05 * S, 0.01 * S, 1, 2.6);
    const winGlassGeo = makeRoundedBox(winW - 0.20 * S, 1.00 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(winW + 0.10 * S, 0.09 * S, 0.28 * S, 0.02 * S, 1, 2.5);
    const winOffX = L.storeW * 0.5 - winW * 0.5 - 0.28 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * winOffX;
        const wy = storeBaseY + 1.38 * S;
        const wb = makeMesh(`mart_win_bay_${tag}`, winBayGeo, matDarkIron);
        wb.position.set(wx, wy, frontWallZ + 0.03 * S);
        const wgl = makeMesh(`mart_win_glow_${tag}`, winGlowGeo, matShopGlow, false);
        wgl.position.set(wx, wy, frontWallZ - 0.01 * S);
        const wg = makeMesh(`mart_win_glass_${tag}`, winGlassGeo, matGlass, false);
        wg.position.set(wx, wy, frontWallZ + 0.06 * S);
        const ws = makeMesh(`mart_win_sill_${tag}`, winSillGeo, matConcrete);
        ws.position.set(wx, wy - 0.64 * S, frontWallZ + 0.06 * S);
        animGroup.add(wb, wgl, wg, ws);
    }
    winBayGeo.dispose(); winGlowGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();

    const awning = makeMesh('station_mart_awning', makeRoundedBox(1.88 * S, 0.12 * S, 0.68 * S, 0.03 * S, 1, 2.45), matTrim);
    awning.position.set(0, storeBaseY + 2.26 * S, frontWallZ + 0.34 * S);
    awning.rotation.x = 0.24;
    animGroup.add(awning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `mart_awning_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.78 * S, storeBaseY + 1.88 * S, frontWallZ],
            [sgn * 0.78 * S, storeBaseY + 2.20 * S, frontWallZ + 0.56 * S],
            0.032 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const matMartSign = makeCanvasDecal('mat_gs_mart_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.boardBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('24H MART', w * 0.5, h * 0.54, w - 64);
    }, {
        width: 512, height: 144, roughness: 0.28, metalness: 0.08,
        dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.25,
        nightEmissive: '#FFE8B8', nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('station_mart_sign_decal', parapet, matMartSign, [2.15 * S, 0.40 * S], {
        face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.014 * S, parent: animGroup
    });

    // Rear & Side Service Details (Back-3/4 Polish)
    const backWallZ = L.storeZ - L.storeD * 0.5;
    const rearDoor = makeMesh('station_rear_service_door', makeRecessedPanel(0.96 * S, 1.88 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matDarkIron);
    rearDoor.position.set(L.storeW * 0.22, storeBaseY + 0.94 * S, backWallZ - 0.03 * S);
    animGroup.add(rearDoor);

    const rearLamp = makeMesh('station_rear_safety_lamp', makeRoundedBox(0.32 * S, 0.14 * S, 0.18 * S, 0.03 * S, 1, 2.5), matGlow, false);
    rearLamp.position.set(L.storeW * 0.22, storeBaseY + 2.08 * S, backWallZ - 0.08 * S);
    animGroup.add(rearLamp);

    const meterBox = makeMesh('station_rear_meter_box', makeRoundedBox(0.58 * S, 0.72 * S, 0.24 * S, 0.03 * S, 1, 2.5), matSteel);
    meterBox.position.set(-L.storeW * 0.26, storeBaseY + 1.35 * S, backWallZ - 0.10 * S);
    animGroup.add(meterBox);
    for (const dx of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(
            `rear_conduit_${dx > 0 ? 'l' : 'r'}`,
            [-L.storeW * 0.26 + dx, storeBaseY, backWallZ - 0.10 * S],
            [-L.storeW * 0.26 + dx, storeBaseY + 1.10 * S, backWallZ - 0.10 * S],
            0.028 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // 3. Hero Fuel Canopy & Support Columns
    const canopyRoof = markNamedPart(makeMesh('station_fuel_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.09 * S, 2, 2.45)), matBrand));
    canopyRoof.position.set(0, L.canopyY, L.canopyZ);
    animGroup.add(canopyRoof);

    const canopyCap = makeMesh('station_canopy_top_cap', makeRoundedBox(L.canopyW - 0.32 * S, 0.14 * S, L.canopyD - 0.32 * S, 0.04 * S, 1, 2.5), matWall);
    canopyCap.position.set(0, L.canopyY + L.canopyH * 0.5 + 0.05 * S, L.canopyZ);
    animGroup.add(canopyCap);

    const canopyStripe = makeMesh('station_canopy_fascia_stripe', makeRoundedBox(L.canopyW + 0.05 * S, 0.15 * S, L.canopyD + 0.05 * S, 0.03 * S, 1, 2.5), matTrim);
    canopyStripe.position.set(0, L.canopyY - 0.14 * S, L.canopyZ);
    animGroup.add(canopyStripe);

    const matCanopyLogo = makeCanvasDecal('mat_gs_canopy_logo', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.brand;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, h * 0.74, w, h * 0.26);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 82px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FUEL STOP', w * 0.5, h * 0.40, w - 48);
    }, {
        width: 512, height: 144, roughness: 0.30, metalness: 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
        nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('station_canopy_front_logo', canopyRoof, matCanopyLogo, [2.75 * S, 0.44 * S], {
        face: '+z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.015 * S, parent: animGroup
    });

    const lightBayGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.54 * S, 0.02 * S, 1, 2.5);
    for (const [li, lx] of [-L.canopyW * 0.28, 0, L.canopyW * 0.28].entries()) {
        const bay = makeMesh(`canopy_led_bay_${li + 1}`, lightBayGeo, matGlow, false);
        bay.position.set(lx, L.canopyY - L.canopyH * 0.5 - 0.02 * S, L.canopyZ);
        animGroup.add(bay);
    }
    lightBayGeo.dispose();

    const colSpanX = L.pumpIslands === 2 ? L.canopyW * 0.27 : L.canopyW * 0.30;
    const colBotY = L.plinthH - 0.02 * S;
    const colTopY = L.canopyY - L.canopyH * 0.5 + 0.04 * S;
    const colH = colTopY - colBotY;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, colH, 0.36 * S, 0.05 * S, 2, 2.45));
    const colBaseGeo = makeRoundedBox(0.54 * S, 0.48 * S, 0.54 * S, 0.06 * S, 1, 2.5);
    const colCapGeo = makeRoundedBox(0.62 * S, 0.24 * S, 0.62 * S, 0.05 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * colSpanX;
        const col = markNamedPart(makeMesh(`canopy_column_${tag}`, colGeo, matWall));
        col.position.set(cx, colBotY + colH * 0.5, L.canopyZ);
        const cBase = makeMesh(`canopy_column_base_${tag}`, colBaseGeo, matBrand);
        cBase.position.set(cx, colBotY + 0.24 * S, L.canopyZ);
        const cCap = makeMesh(`canopy_column_cap_${tag}`, colCapGeo, matSteel);
        cCap.position.set(cx, colTopY - 0.12 * S, L.canopyZ);
        animGroup.add(col, cBase, cCap);
    }
    colGeo.dispose(); colBaseGeo.dispose(); colCapGeo.dispose();

    // 4. Fuel Pump Islands, Safety Bollards & Dispensers
    const islandXs = L.pumpIslands === 2 ? [-colSpanX, colSpanX] : [0];
    const curbIslandGeo = makeRoundedBox(L.islandW, L.islandH, L.islandD, 0.05 * S, 2, 2.45);
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard, 0], [L.rBollard, 0.62 * S],
        [L.rBollard * 0.72, 0.70 * S], [0, 0.72 * S]
    ], 10);
    const pumpBodyGeo = makeRoundedBox(0.56 * S, 1.28 * S, 0.40 * S, 0.06 * S, 2, 2.45);
    const pumpHeadGeo = makeRecessedPanel(0.46 * S, 0.42 * S, 0.10 * S, 0.04 * S, 0.05 * S, 0.015 * S);
    const pumpScreenGeo = makeRoundedBox(0.36 * S, 0.26 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const pumpCapGeo = makeRoundedBox(0.60 * S, 0.18 * S, 0.44 * S, 0.05 * S, 1, 2.5);
    const nozzleGeo = makeRoundedBox(0.08 * S, 0.18 * S, 0.12 * S, 0.02 * S, 1, 2.5);

    const islandTopY = L.plinthH + L.islandH - 0.02 * S;
    for (const [ii, ix] of islandXs.entries()) {
        const islNum = ii + 1;
        const curb = markNamedPart(makeMesh(`fuel_island_curb_${islNum}`, curbIslandGeo, matConcrete));
        curb.position.set(ix, L.plinthH + L.islandH * 0.5 - 0.02 * S, L.canopyZ);
        animGroup.add(curb);

        for (const sz of [-1, 1]) {
            const bol = makeMesh(`island_${islNum}_bollard_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matBollard);
            bol.position.set(ix, islandTopY - 0.02 * S, L.canopyZ + sz * (L.islandD * 0.42));
            animGroup.add(bol);
        }

        const pumpOffsetsZ = [-0.56 * S, 0.56 * S];
        for (const [pi, dz] of pumpOffsetsZ.entries()) {
            const pTag = `pump_${islNum}_${pi + 1}`;
            const pz = L.canopyZ + dz;
            const pBody = markNamedPart(makeMesh(`${pTag}_body`, pumpBodyGeo, matWall));
            pBody.position.set(ix, islandTopY + 0.64 * S, pz);
            const pCap = makeMesh(`${pTag}_cap`, pumpCapGeo, matBrand);
            pCap.position.set(ix, islandTopY + 1.32 * S, pz);
            const pHead = makeMesh(`${pTag}_display_frame`, pumpHeadGeo, matDarkIron);
            pHead.position.set(ix, islandTopY + 0.96 * S, pz + 0.19 * S);
            const pScr = makeMesh(`${pTag}_lcd`, pumpScreenGeo, matGlow, false);
            pScr.position.set(ix, islandTopY + 0.96 * S, pz + 0.21 * S);
            animGroup.add(pBody, pCap, pHead, pScr);

            const hoseSide = pi === 0 ? 1 : -1;
            const hoseGeo = makeTaperedTube([
                [ix + hoseSide * 0.25 * S, islandTopY + 1.06 * S, pz],
                [ix + hoseSide * 0.40 * S, islandTopY + 0.72 * S, pz + 0.05 * S],
                [ix + hoseSide * 0.36 * S, islandTopY + 0.42 * S, pz + 0.03 * S],
                [ix + hoseSide * 0.26 * S, islandTopY + 0.68 * S, pz]
            ], L.rHose, 10, 6);
            const hose = makeMesh(`${pTag}_hose`, hoseGeo, matRubber);
            hoseGeo.dispose();
            const nozzle = makeMesh(`${pTag}_nozzle`, nozzleGeo, matSteel);
            nozzle.position.set(ix + hoseSide * 0.29 * S, islandTopY + 0.74 * S, pz);
            animGroup.add(hose, nozzle);
        }
    }
    curbIslandGeo.dispose(); bollardGeo.dispose(); pumpBodyGeo.dispose();
    pumpHeadGeo.dispose(); pumpScreenGeo.dispose(); pumpCapGeo.dispose(); nozzleGeo.dispose();

    // 5. Optional Hero Asymmetry: Roadside LED Price Totem, Roof HVAC & Curbside Props
    if (L.hasTotemAndProps) {
        const totemX = L.plinthW * 0.5 - 0.88 * S;
        const totemZ = L.plinthD * 0.5 - 0.85 * S;
        const totemBase = makeMesh('station_totem_base', makeRoundedBox(1.24 * S, 0.38 * S, 0.72 * S, 0.06 * S, 1, 2.5), matConcrete);
        totemBase.position.set(totemX, L.plinthH + 0.17 * S, totemZ);
        animGroup.add(totemBase);

        for (const dx of [-0.36 * S, 0.36 * S]) {
            makeStrutBetween(
                `totem_post_${dx > 0 ? 'l' : 'r'}`,
                [totemX + dx, L.plinthH + 0.32 * S, totemZ],
                [totemX + dx, L.plinthH + 2.35 * S, totemZ],
                0.08 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S }
            );
        }

        const totemBoardH = 2.85 * S;
        const totemBoardY = L.plinthH + 2.20 * S + totemBoardH * 0.5;
        const totemMonolith = markNamedPart(makeMesh('station_price_totem', bakeConvexEdgeHighlight(makeRoundedBox(1.38 * S, totemBoardH, 0.36 * S, 0.06 * S, 2, 2.45)), matDarkIron));
        totemMonolith.position.set(totemX, totemBoardY, totemZ);
        animGroup.add(totemMonolith);

        const totemCrown = makeMesh('station_totem_crown', makeRoundedBox(1.48 * S, 0.58 * S, 0.42 * S, 0.06 * S, 1, 2.45), matBrand);
        totemCrown.position.set(totemX, totemBoardY + totemBoardH * 0.5 + 0.24 * S, totemZ);
        animGroup.add(totemCrown);

        const matPriceBoard = makeCanvasDecal('mat_gs_price_board', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.boardBg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.trim;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            const rows = [
                { label: 'REG', price: '2.89', color: '#FF5252' },
                { label: 'PLUS', price: '3.29', color: '#FFD740' },
                { label: 'DIESEL', price: '3.15', color: '#69F0AE' }
            ];
            rows.forEach((row, idx) => {
                const ry = 88 + idx * 155;
                ctx2d.fillStyle = '#FFFFFF';
                ctx2d.font = 'bold 42px sans-serif';
                ctx2d.textAlign = 'left';
                ctx2d.fillText(row.label, 30, ry, 140);
                ctx2d.fillStyle = row.color;
                ctx2d.font = 'bold 64px monospace';
                ctx2d.textAlign = 'right';
                ctx2d.fillText(row.price, w - 28, ry + 6, 175);
            });
        }, {
            width: 384, height: 512, roughness: 0.24, metalness: 0.06,
            dayEmissive: '#FFE4A0', dayEmissiveIntensity: 0.30,
            nightEmissive: '#FFE4A0', nightEmissiveIntensity: 1.45
        });
        mountSurfaceDecal('station_totem_prices_f', totemMonolith, matPriceBoard, [1.18 * S, 2.48 * S], {
            face: '+z', surfaceOffset: 0.014 * S, parent: animGroup
        });
        mountSurfaceDecal('station_totem_prices_b', totemMonolith, matPriceBoard, [1.18 * S, 2.48 * S], {
            face: '-z', surfaceOffset: 0.014 * S, parent: animGroup
        });

        // Rooftop HVAC Condenser Unit
        const hvac = markNamedPart(makeMesh('station_roof_hvac', makeRecessedPanel(1.08 * S, 0.56 * S, 0.88 * S, 0.09 * S, 0.08 * S, 0.02 * S, { upAxis: '+y' }), matSteel));
        hvac.position.set(L.storeW * 0.26, roofTopY + 0.84 * S, L.storeZ - 0.15 * S);
        animGroup.add(hvac);

        // Ice Chest & Tire Air Inflator on Apron
        const iceChest = makeMesh('station_ice_chest', makeRoundedBox(1.02 * S, 0.78 * S, 0.54 * S, 0.05 * S, 1, 2.45), matWall);
        iceChest.position.set(-L.storeW * 0.5 - 0.32 * S, storeBaseY + 0.39 * S, L.storeZ + 0.55 * S);
        const iceLid = makeMesh('station_ice_chest_lid', makeRoundedBox(1.06 * S, 0.10 * S, 0.58 * S, 0.03 * S, 1, 2.5), matTrim);
        iceLid.position.set(-L.storeW * 0.5 - 0.32 * S, storeBaseY + 0.81 * S, L.storeZ + 0.55 * S);
        animGroup.add(iceChest, iceLid);

        const airPost = makeMesh('station_air_water_post', makeRoundedBox(0.32 * S, 1.18 * S, 0.28 * S, 0.05 * S, 1, 2.45), matBollard);
        airPost.position.set(-L.plinthW * 0.5 + 0.62 * S, L.plinthH + 0.57 * S, L.plinthD * 0.5 - 0.85 * S);
        animGroup.add(airPost);

        // Corner Planter & Plump Vinyl Shrubs
        const planterX = L.storeW * 0.5 + 0.34 * S;
        const planterZ = L.storeZ + 0.58 * S;
        const planter = makeMesh('station_corner_planter', makeRoundedBox(0.56 * S, 0.42 * S, 1.12 * S, 0.04 * S, 1, 2.5), matConcrete);
        planter.position.set(planterX, storeBaseY + 0.21 * S, planterZ);
        animGroup.add(planter);

        const bushGeo = makeSmoothBlob(L.rBush, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.15 });
        for (const [bi, dz] of [-0.26 * S, 0.26 * S].entries()) {
            const bush = makeMesh(`station_planter_bush_${bi + 1}`, bushGeo, matFoliage);
            bush.position.set(planterX, storeBaseY + 0.50 * S, planterZ + dz);
            animGroup.add(bush);
        }
        bushGeo.dispose();
    }

    // 6. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, storeBaseY, frontWallZ + 0.35 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.62 * S, L.storeZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.canopyY, L.canopyZ + L.canopyD * 0.5 + 0.05 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(storeBody, { name: 'col_station_store', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(canopyRoof, { name: 'col_station_canopy', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_station_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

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