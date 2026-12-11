// Asset: customs_auto_shop | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi stylized customs auto shop with articulated tilt-up service bay door,
// recessed lift alcove, showroom office wing, rooftop tire-and-wrench marquee, and 4-view detail.

export const meta = {
    id: 'customs_auto_shop',
    name: 'Customs Auto Shop',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'articulated_bay_door', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'garage', 'auto_shop', 'customs', 'tuner', 'workshop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'midnight_tuner', options: ['midnight_tuner', 'rally_crimson', 'chrome_retro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.4, min: 4.8, max: 6.0, step: 0.3 },
        hasRooftopSignAndRack: { type: 'boolean', group: 'structure', default: true },
        bayDoorOpen: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Midnight Tuner Garage',
            values: { colorway: 'midnight_tuner', accentColor: '', footprintWidth: 5.4, hasRooftopSignAndRack: true, bayDoorOpen: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Retro Bay',
            values: { colorway: 'chrome_retro', accentColor: '', footprintWidth: 4.8, hasRooftopSignAndRack: false, bayDoorOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Rally Customs',
            values: { colorway: 'rally_crimson', accentColor: '', footprintWidth: 6.0, hasRooftopSignAndRack: true, bayDoorOpen: 0.75, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Neon Night Shift',
            values: { colorway: 'midnight_tuner', accentColor: '#00E5FF', footprintWidth: 5.4, hasRooftopSignAndRack: true, bayDoorOpen: 0.65, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Clean Workshop',
            values: { colorway: 'rally_crimson', accentColor: '#FF9E2C', footprintWidth: 5.7, hasRooftopSignAndRack: false, bayDoorOpen: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tuner_sports_coupe', 'hydraulic_car_lift', 'rolling_mechanic_toolchest', 'street_tire_display_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['midnight_tuner', 'rally_crimson', 'chrome_retro'], 'midnight_tuner');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.8, 6.0, 5.4);
    const hasRooftopSignAndRack = options.hasRooftopSignAndRack !== undefined ? Boolean(options.hasRooftopSignAndRack) : true;
    const bayDoorOpen = clamp(options.bayDoorOpen, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasRooftopSignAndRack, bayDoorOpen, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        midnight_tuner: { wall: '#DCE2EB', trim: '#2563EB', stripe: '#F59E0B', roof: '#465060', drum: '#2563EB', glow: '#00E5FF' },
        rally_crimson: { wall: '#EFE9DE', trim: '#C93B4B', stripe: '#F2B84B', roof: '#4A515C', drum: '#C93B4B', glow: '#FF9E2C' },
        chrome_retro: { wall: '#E5EFEA', trim: '#2A8C7A', stripe: '#E86A42', roof: '#525B66', drum: '#E86A42', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.midnight_tuner;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.45) * S,
        plinthH: 0.22 * S,
        plinthD: 5.25 * S,
        wallW: footprintWidth * S,
        wallH: 2.95 * S,
        wallD: 3.55 * S,
        wallTaper: 0.94,
        parapetH: 0.44 * S,
        bayW: 2.48 * S,
        bayH: 2.08 * S,
        bayD: 0.62 * S,
        bayRecess: 0.48 * S,
        bayX: -0.78 * S,
        officeX: (footprintWidth * 0.5 - 1.12) * S,
        rBollard: 0.085 * S,
        rTire: 0.56 * S,
        rRim: 0.30 * S,
        rDrum: 0.21 * S
    });

    const wallBaseY = L.plinthH - 0.02 * S;
    const roofDeckY = wallBaseY + L.wallH;
    const taperAtY = (y) => 1 - (1 - L.wallTaper) * Math.max(0, Math.min(1, (y - wallBaseY) / L.wallH));

    const matAsphalt = makeMat('mat_shop_asphalt', 'stone_mineral', {
        color: '#343A44', roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matConcrete = makeMat('mat_shop_concrete', 'stone_mineral', {
        color: '#7E8692', roughness: 0.86, metalness: 0.02
    });
    const matWall = makeMat('mat_shop_wall', 'primary_surface', {
        color: pal.wall, roughness: 0.72, metalness: 0.03
    });
    const matTrim = makeMat('mat_shop_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.08
    });
    const matStripe = makeMat('mat_shop_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.46, metalness: 0.06
    });
    const matRoofMetal = makeMat('mat_shop_metal', 'metal_hardware', {
        color: pal.roof, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_shop_chrome', 'metal_hardware', {
        color: '#C6D1DC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matDarkIron = makeMat('mat_shop_iron', 'metal_hardware', {
        color: '#363C46', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_shop_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matDrum = makeMat('mat_shop_drum', 'secondary_trim', {
        color: pal.drum, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.45
    });
    const matGlass = makeMat('mat_shop_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.68, depthWrite: false
    });
    const matGlow = makeMat('mat_shop_neon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matWarmGlow = makeMat('mat_shop_interior_glow', 'emissive_core', {
        color: '#FFD27A', roughness: 0.18, metalness: 0.04,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.35
    });

    const matMarqueeDecal = makeCanvasDecal('mat_shop_marquee_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        const sq = 22;
        for (let i = 0; i < Math.ceil(w / sq); i++) {
            ctx.fillStyle = i % 2 === 0 ? '#F4F6FA' : '#252A33';
            ctx.fillRect(i * sq, 0, sq, 20);
            ctx.fillStyle = i % 2 === 1 ? '#F4F6FA' : '#252A33';
            ctx.fillRect(i * sq, h - 20, sq, 20);
        }
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 26, w - 20, h - 52);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CUSTOMS AUTO', w * 0.5, h * 0.44, w - 56);
        ctx.fillStyle = glowHex;
        ctx.font = '700 24px sans-serif';
        ctx.fillText('TUNING  ·  BODYWORK  ·  SPEED', w * 0.5, h * 0.72, w - 72);
    }, {
        width: 512, height: 192, roughness: 0.34, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matBayBadge = makeCanvasDecal('mat_shop_bay_badge', (ctx, w, h) => {
        ctx.fillStyle = '#202630';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(0, 0, 22, h);
        ctx.fillRect(w - 22, 0, 22, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY 01 · LIFT', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 128, roughness: 0.38, metalness: 0.14 });

    const matServiceDecal = makeCanvasDecal('mat_shop_service_panel', (ctx, w, h) => {
        ctx.fillStyle = '#2C323C';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(16, 16, w - 32, 36);
        ctx.fillStyle = '#1B1F26';
        ctx.font = '800 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HIGH VOLTAGE', w * 0.5, 34, w - 48);
        ctx.strokeStyle = '#9AA5B4';
        ctx.lineWidth = 4;
        ctx.strokeRect(24, 68, w - 48, h - 88);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.midnight_tuner;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shop_wall) matByName.mat_shop_wall.color.set(p.wall);
        if (matByName.mat_shop_trim) matByName.mat_shop_trim.color.set(p.trim);
        if (matByName.mat_shop_stripe) matByName.mat_shop_stripe.color.set(p.stripe);
        if (matByName.mat_shop_metal) matByName.mat_shop_metal.color.set(p.roof);
        if (matByName.mat_shop_drum) matByName.mat_shop_drum.color.set(p.drum);
        if (matByName.mat_shop_neon) {
            matByName.mat_shop_neon.color.set(g);
            setDayEmissive(matByName.mat_shop_neon, g, 0.28);
            setNightEmissive(matByName.mat_shop_neon, g, 1.55);
        }
        if (matByName.mat_shop_marquee_decal) {
            setDayEmissive(matByName.mat_shop_marquee_decal, g, 0.18);
            setNightEmissive(matByName.mat_shop_marquee_decal, g, 1.15);
        }
    });

    // 1. Plinth Tarmac Pad & Curb Apron
    const plinth = markNamedPart(makeMesh('shop_asphalt_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matAsphalt));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const concretePad = makeMesh('shop_foundation_pad', makeRoundedBox(L.wallW + 0.24 * S, 0.08 * S, L.wallD + 0.24 * S, 0.03 * S, 1, 2.5), matConcrete);
    concretePad.position.set(0, L.plinthH + 0.03 * S, -0.18 * S);
    animGroup.add(concretePad);

    const wheelStopGeo = makeRoundedBox(0.86 * S, 0.11 * S, 0.18 * S, 0.03 * S, 1, 2.4);
    for (const [idx, sx] of [-0.62 * S, 0.62 * S].entries()) {
        const stop = makeMesh(`bay_wheel_stop_${idx + 1}`, wheelStopGeo, matStripe);
        stop.position.set(L.bayX + sx, L.plinthH + 0.05 * S, L.plinthD * 0.5 - 0.36 * S);
        animGroup.add(stop);
    }
    wheelStopGeo.dispose();

    // 2. Main Tapered Workshop Massing, Dado, Racing Stripe & Pilasters
    const shopZ = -0.18 * S;
    const wallMesh = markNamedPart(makeMesh('shop_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, shopZ);
    animGroup.add(wallMesh);

    const dado = makeMesh('shop_concrete_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.52 * S, L.wallD + 0.10 * S, 0.04 * S, 2, 2.5), matConcrete);
    dado.position.set(0, wallBaseY + 0.26 * S, shopZ);
    animGroup.add(dado);

    const stripeY = wallBaseY + 2.38 * S;
    const stripeScale = taperAtY(stripeY);
    const racingStripe = markNamedPart(makeMesh('shop_racing_stripe', makeRoundedBox(L.wallW * stripeScale + 0.12 * S, 0.22 * S, L.wallD * stripeScale + 0.12 * S, 0.03 * S, 1, 2.5), matTrim));
    racingStripe.position.set(0, stripeY, shopZ);
    animGroup.add(racingStripe);

    const accentPinStripe = makeMesh('shop_accent_pinstripe', makeRoundedBox(L.wallW * stripeScale + 0.15 * S, 0.07 * S, L.wallD * stripeScale + 0.15 * S, 0.015 * S, 1, 2.5), matStripe);
    accentPinStripe.position.set(0, stripeY + 0.13 * S, shopZ);
    animGroup.add(accentPinStripe);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.04 * S, 0.24 * S, 0.035 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`shop_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matConcrete);
            pil.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, shopZ + sz * (L.wallD * 0.48));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    // 3. Stepped Parapet Roof, Corrugated Ribs, Skylight & Asymmetric HVAC
    const parapetW = L.wallW * L.wallTaper + 0.28 * S;
    const parapetD = L.wallD * L.wallTaper + 0.28 * S;
    const parapet = markNamedPart(makeMesh('shop_roof_parapet', makeRecessedPanel(parapetW, L.parapetH, parapetD, 0.24 * S, 0.24 * S, 0.035 * S, { upAxis: '+y' }), matTrim));
    parapet.position.set(0, roofDeckY + L.parapetH * 0.5 - 0.04 * S, shopZ);
    animGroup.add(parapet);

    const roofCoping = makeMesh('shop_roof_coping', makeRoundedBox(parapetW + 0.08 * S, 0.09 * S, parapetD + 0.08 * S, 0.025 * S, 1, 2.5), matChrome);
    roofCoping.position.set(0, roofDeckY + L.parapetH - 0.02 * S, shopZ);
    animGroup.add(roofCoping);

    const roofRibGeo = makeRoundedBox(parapetW - 0.56 * S, 0.06 * S, 0.16 * S, 0.015 * S, 1, 2.5);
    for (let ri = 0; ri < 5; ri++) {
        const rz = shopZ - (parapetD * 0.34) + ri * ((parapetD * 0.68) / 4);
        const rib = makeMesh(`roof_corrugation_${ri + 1}`, roofRibGeo, matRoofMetal);
        rib.position.set(0, roofDeckY + 0.18 * S, rz);
        animGroup.add(rib);
    }
    roofRibGeo.dispose();

    const skylightFrame = markNamedPart(makeMesh('roof_skylight_frame', makeRoundedBox(1.55 * S, 0.22 * S, 0.92 * S, 0.04 * S, 2, 2.4), matDarkIron));
    skylightFrame.position.set(0.95 * S, roofDeckY + 0.26 * S, shopZ - 0.25 * S);
    const skylightGlass = makeMesh('roof_skylight_glass', makeRoundedBox(1.36 * S, 0.08 * S, 0.74 * S, 0.02 * S, 1, 2.5), matGlass, false);
    skylightGlass.position.set(0.95 * S, roofDeckY + 0.36 * S, shopZ - 0.25 * S);
    animGroup.add(skylightFrame, skylightGlass);

    const hvacX = -L.wallW * 0.26, hvacZ = shopZ - L.wallD * 0.22;
    const hvacUnit = markNamedPart(makeMesh('roof_hvac_unit', makeRecessedPanel(1.12 * S, 0.62 * S, 0.86 * S, 0.10 * S, 0.12 * S, 0.025 * S, { upAxis: '-z' }), matRoofMetal));
    hvacUnit.position.set(hvacX, roofDeckY + 0.44 * S, hvacZ);
    animGroup.add(hvacUnit);

    const exhaustPipeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.52 * S], [0.15 * S, 0.58 * S], [0.15 * S, 0.66 * S], [0, 0.66 * S]
    ], 12);
    const exhaustPipe = makeMesh('roof_exhaust_stack', exhaustPipeGeo, matChrome);
    exhaustPipe.position.set(hvacX + 0.68 * S, roofDeckY + 0.14 * S, hvacZ);
    animGroup.add(exhaustPipe);
    exhaustPipeGeo.dispose();

    // 4. Recessed Service Bay Alcove + Articulated Tilt-Up Garage Door
    const frontWallZ = shopZ + L.wallD * 0.5;
    const bayAlcove = markNamedPart(makeMesh('shop_bay_alcove', makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.14 * S, L.bayRecess, 0.025 * S, { upAxis: '+z' }), matDarkIron));
    bayAlcove.position.set(L.bayX, wallBaseY + L.bayH * 0.5, frontWallZ + 0.08 * S);
    animGroup.add(bayAlcove);

    const bayFrontZ = frontWallZ + 0.08 * S + L.bayD * 0.5;
    const liftRampGeo = makeRoundedBox(0.36 * S, 0.08 * S, 0.42 * S, 0.015 * S, 1, 2.5);
    for (const [li, dx] of [-0.56 * S, 0.56 * S].entries()) {
        const ramp = makeMesh(`bay_lift_ramp_${li + 1}`, liftRampGeo, matStripe);
        ramp.position.set(L.bayX + dx, wallBaseY + 0.08 * S, bayFrontZ - L.bayRecess * 0.55);
        animGroup.add(ramp);
    }
    liftRampGeo.dispose();

    const bayLight = makeMesh('bay_overhead_light', makeRoundedBox(1.52 * S, 0.08 * S, 0.12 * S, 0.02 * S, 1, 2.5), matWarmGlow, false);
    bayLight.position.set(L.bayX, wallBaseY + L.bayH - 0.18 * S, bayFrontZ - L.bayRecess * 0.45);
    animGroup.add(bayLight);

    const bayDoorPivot = mountPivotAtLocal('bay_door_pivot', animGroup, [L.bayX, wallBaseY + L.bayH - 0.12 * S, bayFrontZ - 0.04 * S], {
        role: 'garage_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-82, 0] }
    });
    const bayDoorOffset = makeOffsetGroup(bayDoorPivot, 'bay_door_offset', { rot: [-bayDoorOpen * 1.28, 0, 0] });

    const doorPanelH = L.bayH - 0.24 * S;
    const doorPanelW = L.bayW - 0.28 * S;
    const bayDoorPanel = markNamedPart(makeMesh('bay_door_panel', makeRoundedBox(doorPanelW, doorPanelH, 0.08 * S, 0.02 * S, 2, 2.5), matRoofMetal));
    bayDoorPanel.position.set(0, -doorPanelH * 0.5, 0);
    bayDoorOffset.add(bayDoorPanel);

    const doorRibGeo = makeRoundedBox(doorPanelW - 0.08 * S, 0.07 * S, 0.11 * S, 0.015 * S, 1, 2.5);
    for (let di = 0; di < 3; di++) {
        const rib = makeMesh(`bay_door_rib_${di + 1}`, doorRibGeo, matDarkIron);
        rib.position.set(0, -doorPanelH * (0.28 + di * 0.26), 0.01 * S);
        bayDoorOffset.add(rib);
    }
    doorRibGeo.dispose();

    const doorWinGeo = makeRoundedBox(0.56 * S, 0.28 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    for (const [wi, wx] of [-0.52 * S, 0.52 * S].entries()) {
        const dw = makeMesh(`bay_door_window_${wi + 1}`, doorWinGeo, matGlass, false);
        dw.position.set(wx, -0.32 * S, 0.04 * S);
        bayDoorOffset.add(dw);
    }
    doorWinGeo.dispose();

    const doorHandle = makeMesh('bay_door_handle', makeRoundedBox(0.32 * S, 0.06 * S, 0.09 * S, 0.02 * S, 1, 2.5), matChrome);
    doorHandle.position.set(0, -doorPanelH + 0.16 * S, 0.06 * S);
    bayDoorOffset.add(doorHandle);

    const bayHeader = makeMesh('bay_header_fascia', makeRoundedBox(L.bayW + 0.12 * S, 0.34 * S, 0.16 * S, 0.03 * S, 1, 2.5), matDarkIron);
    bayHeader.position.set(L.bayX, wallBaseY + L.bayH + 0.18 * S, frontWallZ + 0.12 * S);
    animGroup.add(bayHeader);
    mountSurfaceDecal('bay_header_sign_decal', bayHeader, matBayBadge, [1.85 * S, 0.26 * S], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    // Safety Bollards Flanking Service Bay
    const bollardGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 1.15, 0], [L.rBollard * 1.15, 0.08 * S],
        [L.rBollard, 0.10 * S], [L.rBollard, 0.64 * S], [L.rBollard * 0.65, 0.72 * S], [0, 0.74 * S]
    ], 10);
    for (const [bi, sx] of [-1, 1].entries()) {
        const bx = L.bayX + sx * (L.bayW * 0.5 + 0.16 * S);
        const bol = makeMesh(`bay_safety_bollard_${bi + 1}`, bollardGeo, matStripe);
        bol.position.set(bx, L.plinthH - 0.01 * S, frontWallZ + 0.48 * S);
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 5. Customer Showroom Office Wing, Striped Awning & Neon Trim
    const officeWinY = wallBaseY + 1.38 * S;
    const officeWinZ = shopZ + L.wallD * 0.5 * taperAtY(officeWinY) + 0.06 * S;
    const officeWinFrame = markNamedPart(makeMesh('office_showroom_window', makeRecessedPanel(1.36 * S, 1.12 * S, 0.24 * S, 0.10 * S, 0.16 * S, 0.02 * S, { upAxis: '+z' }), matDarkIron));
    officeWinFrame.position.set(L.officeX, officeWinY, officeWinZ);
    animGroup.add(officeWinFrame);

    const officeBackGlow = makeMesh('office_window_glow', makeRoundedBox(1.12 * S, 0.88 * S, 0.04 * S, 0.01 * S, 1, 2.5), matWarmGlow, false);
    officeBackGlow.position.set(L.officeX, officeWinY, officeWinZ - 0.02 * S);
    const officeGlass = makeMesh('office_window_glass', makeRoundedBox(1.12 * S, 0.88 * S, 0.03 * S, 0.01 * S, 1, 2.5), matGlass, false);
    officeGlass.position.set(L.officeX, officeWinY, officeWinZ + 0.05 * S);
    animGroup.add(officeBackGlow, officeGlass);

    const officeAwning = markNamedPart(makeMesh('office_canopy_awning', makeRoundedBox(1.64 * S, 0.14 * S, 0.78 * S, 0.035 * S, 2, 2.4), matTrim));
    officeAwning.position.set(L.officeX, wallBaseY + 2.12 * S, frontWallZ + 0.36 * S);
    officeAwning.rotation.x = 0.26;
    animGroup.add(officeAwning);

    const awningNeon = makeMesh('office_awning_neon', makeRoundedBox(1.56 * S, 0.055 * S, 0.055 * S, 0.015 * S, 1, 2.5), matGlow, false);
    awningNeon.position.set(L.officeX, wallBaseY + 2.02 * S, frontWallZ + 0.72 * S);
    animGroup.add(awningNeon);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`awning_brace_${sgn > 0 ? 'l' : 'r'}`,
            [L.officeX + sgn * 0.64 * S, wallBaseY + 1.66 * S, frontWallZ],
            [L.officeX + sgn * 0.64 * S, wallBaseY + 2.04 * S, frontWallZ + 0.62 * S],
            0.036 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S });
    }

    // 6. Side & Rear Architectural Polish (Back-3/4 + Side Walls)
    const rearWallZ = shopZ - L.wallD * 0.5;
    const rearDoor = markNamedPart(makeMesh('shop_rear_service_door', makeRecessedPanel(0.96 * S, 1.88 * S, 0.24 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matDarkIron));
    rearDoor.position.set(-0.95 * S, wallBaseY + 0.94 * S, rearWallZ - 0.04 * S);
    animGroup.add(rearDoor);

    const rearVentGeo = makeRecessedPanel(0.76 * S, 0.56 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.018 * S, { upAxis: '-z' });
    for (const [vi, vx] of [0.55 * S, 1.52 * S].entries()) {
        const vent = makeMesh(`rear_exhaust_vent_${vi + 1}`, rearVentGeo, matRoofMetal);
        vent.position.set(vx, wallBaseY + 1.72 * S, rearWallZ - 0.03 * S);
        animGroup.add(vent);
    }
    rearVentGeo.dispose();

    const breakerBox = markNamedPart(makeMesh('rear_breaker_box', makeRoundedBox(0.58 * S, 0.74 * S, 0.22 * S, 0.03 * S, 1, 2.5), matRoofMetal));
    breakerBox.position.set(0.95 * S, wallBaseY + 0.95 * S, rearWallZ - 0.08 * S);
    animGroup.add(breakerBox);
    mountSurfaceDecal('rear_breaker_decal', breakerBox, matServiceDecal, [0.44 * S, 0.56 * S], {
        face: '-z', surfaceOffset: 0.01 * S, parent: animGroup
    });

    makeStrutBetween('rear_conduit_pipe',
        [0.95 * S, wallBaseY + 1.30 * S, rearWallZ - 0.08 * S],
        [0.95 * S, roofDeckY + 0.10 * S, rearWallZ - 0.08 * S],
        0.035 * S, matChrome, { parent: animGroup, embed: 0.03 * S });

    // Right (+X) Side Entry Door & Wall Sconce
    const rightWallX = L.wallW * 0.5;
    const sideDoor = markNamedPart(makeMesh('shop_side_entry_door', makeRecessedPanel(0.24 * S, 1.88 * S, 0.96 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '+x' }), matTrim));
    sideDoor.position.set(rightWallX + 0.04 * S, wallBaseY + 0.94 * S, shopZ + 0.55 * S);
    animGroup.add(sideDoor);

    const sideLamp = makeMesh('side_entry_sconce', makeRoundedBox(0.16 * S, 0.18 * S, 0.22 * S, 0.03 * S, 1, 2.5), matWarmGlow, false);
    sideLamp.position.set(rightWallX + 0.10 * S, wallBaseY + 2.02 * S, shopZ + 0.55 * S);
    animGroup.add(sideLamp);

    // Left (-X) Side Air Compressor Unit
    const leftWallX = -L.wallW * 0.5;
    const compTankGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.04 * S], [0.22 * S, 0.14 * S], [0.22 * S, 0.72 * S], [0.16 * S, 0.82 * S], [0, 0.86 * S]
    ], 12);
    const compTank = markNamedPart(makeMesh('side_air_compressor', compTankGeo, matDrum));
    compTank.rotation.x = Math.PI * 0.5;
    compTank.position.set(leftWallX - 0.28 * S, L.plinthH + 0.28 * S, shopZ - 0.55 * S);
    animGroup.add(compTank);
    compTankGeo.dispose();

    const compBase = makeMesh('side_compressor_base', makeRoundedBox(0.46 * S, 0.12 * S, 0.86 * S, 0.02 * S, 1, 2.5), matDarkIron);
    compBase.position.set(leftWallX - 0.28 * S, L.plinthH + 0.05 * S, shopZ - 0.12 * S);
    animGroup.add(compBase);

    // 7. Structure Toggle: Rooftop Tire-and-Wrench Marquee Sign + Side Tire Rack & Oil Drums
    if (hasRooftopSignAndRack) {
        const signBaseY = roofDeckY + L.parapetH;
        const signZ = shopZ + parapetD * 0.42;

        // Wide Illuminated Marquee Signboard
        const marqueeW = 3.25 * S, marqueeH = 0.88 * S;
        const marqueeBox = markNamedPart(makeMesh('rooftop_marquee_box', makeRoundedBox(marqueeW, marqueeH, 0.26 * S, 0.05 * S, 2, 2.45), matDarkIron));
        marqueeBox.position.set(0.32 * S, signBaseY + 0.62 * S, signZ);
        animGroup.add(marqueeBox);

        mountSurfaceDecal('rooftop_marquee_face', marqueeBox, matMarqueeDecal, [marqueeW - 0.16 * S, marqueeH - 0.14 * S], {
            face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
        });

        const topNeonBar = makeMesh('rooftop_marquee_neon_top', makeRoundedBox(marqueeW + 0.06 * S, 0.07 * S, 0.07 * S, 0.02 * S, 1, 2.5), matGlow, false);
        topNeonBar.position.set(0.32 * S, signBaseY + 1.09 * S, signZ + 0.12 * S);
        animGroup.add(topNeonBar);

        for (const sx of [-1.15 * S, 0.32 * S, 1.78 * S]) {
            makeStrutBetween(`marquee_post_${sx > 0 ? 'r' : sx < 0 ? 'l' : 'c'}`,
                [sx, signBaseY - 0.04 * S, signZ],
                [sx, signBaseY + 0.24 * S, signZ],
                0.055 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`marquee_back_brace_${sx > 0 ? 'r' : sx < 0 ? 'l' : 'c'}`,
                [sx, signBaseY + 0.82 * S, signZ - 0.10 * S],
                [sx, signBaseY - 0.04 * S, signZ - 0.72 * S],
                0.038 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S });
        }

        // Giant Hero Tire + Alloy Rim + Crossed Chrome Wrench (Asymmetric Left Roof Anchor)
        const tireX = -L.wallW * 0.32;
        const tireY = signBaseY + L.rTire + 0.16 * S;
        const tireGeo = makeLatheProfile([
            [0, -0.18 * S], [L.rRim, -0.18 * S], [L.rTire * 0.94, -0.22 * S], [L.rTire, -0.14 * S],
            [L.rTire, 0.14 * S], [L.rTire * 0.94, 0.22 * S], [L.rRim, 0.18 * S], [0, 0.18 * S]
        ], 18);
        const heroTire = markNamedPart(makeMesh('rooftop_hero_tire', tireGeo, matRubber));
        heroTire.rotation.x = Math.PI * 0.5;
        heroTire.position.set(tireX, tireY, signZ + 0.04 * S);
        animGroup.add(heroTire);
        tireGeo.dispose();

        const rimGeo = makeLatheProfile([
            [0, -0.20 * S], [L.rRim * 0.96, -0.20 * S], [L.rRim * 0.96, 0.20 * S], [0, 0.20 * S]
        ], 14);
        const heroRim = makeMesh('rooftop_hero_rim', rimGeo, matChrome);
        heroRim.rotation.x = Math.PI * 0.5;
        heroRim.position.set(tireX, tireY, signZ + 0.04 * S);
        animGroup.add(heroRim);
        rimGeo.dispose();

        makeStrutBetween('hero_tire_pedestal',
            [tireX, signBaseY - 0.04 * S, signZ + 0.04 * S],
            [tireX, tireY - L.rTire + 0.06 * S, signZ + 0.04 * S],
            0.09 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S });

        const wrenchPts = [
            [-0.14 * S, -0.72 * S], [0.14 * S, -0.72 * S], [0.09 * S, -0.46 * S], [0.09 * S, 0.46 * S],
            [0.24 * S, 0.58 * S], [0.22 * S, 0.80 * S], [0.08 * S, 0.80 * S], [0.08 * S, 0.64 * S],
            [-0.08 * S, 0.64 * S], [-0.08 * S, 0.80 * S], [-0.22 * S, 0.80 * S], [-0.24 * S, 0.58 * S],
            [-0.09 * S, 0.46 * S], [-0.09 * S, -0.46 * S]
        ];
        const wrenchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wrenchPts, 0.09 * S, 0.02 * S, { cornerRadius: 0.015 * S }));
        const heroWrench = markNamedPart(makeMesh('rooftop_hero_wrench', wrenchGeo, matChrome));
        heroWrench.position.set(tireX + 0.04 * S, tireY + 0.08 * S, signZ + 0.26 * S);
        heroWrench.rotation.z = -0.58;
        animGroup.add(heroWrench);
        wrenchGeo.dispose();

        // Side Plinth Oil Drums & Tire Stack (Clamped Strictly Inside Plinth)
        const drumX = Math.max(-L.plinthW * 0.5 + L.rDrum + 0.14 * S, leftWallX - 0.34 * S);
        const drumGeo = makeLatheProfile([
            [0, 0], [L.rDrum, 0], [L.rDrum, 0.22 * S], [L.rDrum * 1.06, 0.25 * S], [L.rDrum, 0.28 * S],
            [L.rDrum, 0.50 * S], [L.rDrum * 1.06, 0.53 * S], [L.rDrum, 0.56 * S], [L.rDrum, 0.78 * S], [0, 0.78 * S]
        ], 14);
        for (const [di, dz] of [0.62 * S, 1.12 * S].entries()) {
            const drum = makeMesh(`side_oil_drum_${di + 1}`, drumGeo, di === 0 ? matDrum : matStripe);
            drum.position.set(drumX, L.plinthH - 0.01 * S, shopZ + dz);
            animGroup.add(drum);
        }
        drumGeo.dispose();

        const stackTireGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.27 * S, 0.05 * S], [0.27 * S, 0.15 * S], [0.24 * S, 0.20 * S], [0, 0.20 * S]
        ], 14);
        const stackX = Math.min(L.plinthW * 0.5 - 0.36 * S, rightWallX + 0.34 * S);
        for (let ti = 0; ti < 3; ti++) {
            const st = makeMesh(`side_tire_stack_${ti + 1}`, stackTireGeo, matRubber);
            st.position.set(stackX + (ti === 2 ? 0.03 * S : 0), L.plinthH - 0.01 * S + ti * 0.19 * S, shopZ - 0.65 * S);
            animGroup.add(st);
        }
        stackTireGeo.dispose();
    }

    // 8. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.bayX, L.plinthH, frontWallZ + 0.55 * S], [0, 0, 0], {
        accepts: ['character_driver', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, roofDeckY + 0.24 * S, shopZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.officeX, wallBaseY + 2.38 * S, frontWallZ + 0.16 * S], [0, 0, 0], {
        accepts: ['prop_small']
    });
    addSocket('vfx_exhaust', animGroup, [hvacX + 0.68 * S, roofDeckY + 0.80 * S, hvacZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([plinth], { name: 'col_shop_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallMesh, parapet, bayAlcove], { name: 'col_shop_building', type: 'box', parentNode: animGroup, layer: 'architecture' });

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