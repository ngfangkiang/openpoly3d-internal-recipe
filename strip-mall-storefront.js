// Asset: strip_mall_storefront | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Standalone vinyl-chibi 3-bay strip mall storefront diorama with 512px fascia signs, recessed display windows, rooftop HVAC & night glow.

export const meta = {
    id: 'strip_mall_storefront',
    name: 'Strip Mall Storefront',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'storefront', 'strip_mall', 'retail', 'shop', 'commercial', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'suburban_sun', options: ['suburban_sun', 'retro_mint', 'brick_bistro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        storefrontWidth: { type: 'number', group: 'proportion', default: 7.8, min: 6.6, max: 9.0, step: 0.6 },
        hasRooftopHvacAndAwning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Suburban Sun Plaza', values: { colorway: 'suburban_sun', accentColor: '', storefrontWidth: 7.8, hasRooftopHvacAndAwning: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Corner Strip', values: { colorway: 'suburban_sun', accentColor: '', storefrontWidth: 6.6, hasRooftopHvacAndAwning: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brick Promenade', values: { colorway: 'brick_bistro', accentColor: '', storefrontWidth: 9.0, hasRooftopHvacAndAwning: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Neon Night Plaza', values: { colorway: 'retro_mint', accentColor: '#00E5FF', storefrontWidth: 8.4, hasRooftopHvacAndAwning: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Brick Facade', values: { colorway: 'brick_bistro', accentColor: '#FF9E2C', storefrontWidth: 7.2, hasRooftopHvacAndAwning: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['suburban_parking_meter_post', 'retail_checkout_counter', 'street_sidewalk_vending_machine', 'plaza_monument_sign_pylon'],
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

    const colorway = pick(options.colorway, ['suburban_sun', 'retro_mint', 'brick_bistro'], 'suburban_sun');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const storefrontWidth = clamp(options.storefrontWidth, 6.6, 9.0, 7.8);
    const hasRooftopHvacAndAwning = options.hasRooftopHvacAndAwning !== undefined ? Boolean(options.hasRooftopHvacAndAwning) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, storefrontWidth, hasRooftopHvacAndAwning, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        suburban_sun: {
            stucco: '#F2E7D3', brick: '#B86B4B', fascia: '#3B5C78', awning: '#D64545',
            concrete: '#B8BDC4', roof: '#525964', metal: '#B8C4D0', wood: '#9C6B3F',
            glow: '#FF9E2C', signGlow: '#FFBE42'
        },
        retro_mint: {
            stucco: '#E9F2EE', brick: '#7C8B96', fascia: '#2C7A7B', awning: '#E86A58',
            concrete: '#BCC3C9', roof: '#46505A', metal: '#C4D0DC', wood: '#8F643D',
            glow: '#FFBE42', signGlow: '#00E5FF'
        },
        brick_bistro: {
            stucco: '#E6D8C3', brick: '#8E3E36', fascia: '#2F3A48', awning: '#2E6F40',
            concrete: '#AEB3BA', roof: '#434A54', metal: '#A8B4C0', wood: '#7D512D',
            glow: '#FF9E2C', signGlow: '#FF8A42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.suburban_sun;
    const glowHex = resolveHex(accentColor, pal.glow);
    const signGlowHex = resolveHex(accentColor, pal.signGlow);

    const L = strictLayout({
        S,
        plinthW: (storefrontWidth + 1.35) * S,
        plinthH: 0.24 * S,
        plinthD: 6.1 * S,
        wallW: storefrontWidth * S,
        wallH: 3.15 * S,
        wallD: 4.05 * S,
        parapetH: 1.08 * S,
        canopyD: 1.02 * S,
        canopyH: 0.16 * S,
        baySpanX: (storefrontWidth * 0.305) * S,
        rCol: 0.075 * S,
        rPipe: 0.032 * S,
        rLamp: 0.095 * S
    });

    const matStucco = makeMat('mat_mall_stucco', 'primary_surface', { color: pal.stucco, roughness: 0.86, metalness: 0.02 });
    const matBrick = makeMat('mat_mall_brick', 'stone_mineral', { color: pal.brick, roughness: 0.88, metalness: 0.02 });
    const matFascia = makeMat('mat_mall_fascia', 'secondary_trim', { color: pal.fascia, roughness: 0.48, metalness: 0.06 });
    const matAwning = makeMat('mat_mall_awning', 'cloth_accent', { color: pal.awning, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matConcrete = makeMat('mat_mall_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.90, metalness: 0.02 });
    const matAsphalt = makeMat('mat_mall_asphalt', 'stone_mineral', { color: '#2E333B', roughness: 0.92, metalness: 0.02 });
    const matRoof = makeMat('mat_mall_roof', 'secondary_trim', { color: pal.roof, roughness: 0.86, metalness: 0.02 });
    const matMetal = makeMat('mat_mall_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_mall_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85 });
    const matWood = makeMat('mat_mall_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matFoliage = makeMat('mat_mall_foliage', 'primary_surface', { color: '#4F9E43', roughness: 0.82, metalness: 0.02 });
    const matGlass = makeMat('mat_mall_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matInteriorGlow = makeMat('mat_mall_interior_glow', 'emissive_core', {
        color: glowHex, roughness: 0.22, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSignGlow = makeMat('mat_mall_sign_glow', 'emissive_core', {
        color: signGlowHex, roughness: 0.16, metalness: 0.06,
        emissive: signGlowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: signGlowHex, dayEmissiveIntensity: 0.28, nightEmissive: signGlowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.suburban_sun;
        const g = rHex(applied.accentColor, p.glow);
        const sg = rHex(applied.accentColor, p.signGlow);
        if (matByName.mat_mall_stucco) matByName.mat_mall_stucco.color.set(p.stucco);
        if (matByName.mat_mall_brick) matByName.mat_mall_brick.color.set(p.brick);
        if (matByName.mat_mall_fascia) matByName.mat_mall_fascia.color.set(p.fascia);
        if (matByName.mat_mall_awning) matByName.mat_mall_awning.color.set(p.awning);
        if (matByName.mat_mall_interior_glow) {
            matByName.mat_mall_interior_glow.color.set(g);
            setDayEmissive(matByName.mat_mall_interior_glow, g, 0.20);
            setNightEmissive(matByName.mat_mall_interior_glow, g, 1.35);
        }
        if (matByName.mat_mall_sign_glow) {
            matByName.mat_mall_sign_glow.color.set(sg);
            setDayEmissive(matByName.mat_mall_sign_glow, sg, 0.28);
            setNightEmissive(matByName.mat_mall_sign_glow, sg, 1.55);
        }
    });

    // Sidewalk plinth, front asphalt apron & parking wheel stops
    const plinth = markNamedPart(makeMesh('mall_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0.35 * S);
    animGroup.add(plinth);

    const apron = makeMesh('mall_parking_apron', makeRoundedBox(L.plinthW - 0.16 * S, 0.08 * S, 0.92 * S, 0.025 * S, 1, 2.5), matAsphalt);
    apron.position.set(0, L.plinthH + 0.02 * S, L.plinthD * 0.5 + 0.35 * S - 0.56 * S);
    animGroup.add(apron);

    const curb = makeMesh('mall_front_curb', makeRoundedBox(L.plinthW - 0.18 * S, 0.11 * S, 0.16 * S, 0.03 * S, 1, 2.5), matConcrete);
    curb.position.set(0, L.plinthH + 0.055 * S, L.plinthD * 0.5 + 0.35 * S - 1.04 * S);
    animGroup.add(curb);

    const wheelStopGeo = makeRoundedBox(1.15 * S, 0.10 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    for (const [wi, wx] of [[1, -L.baySpanX], [2, L.baySpanX]]) {
        const ws = makeMesh(`mall_wheel_stop_${wi}`, wheelStopGeo, matConcrete);
        ws.position.set(wx, L.plinthH + 0.08 * S, L.plinthD * 0.5 + 0.35 * S - 0.42 * S);
        animGroup.add(ws);
    }
    wheelStopGeo.dispose();

    // Primary commercial building massing
    const wallBaseY = L.plinthH - 0.02 * S;
    const bodyZ = -0.38 * S;
    const mainBody = markNamedPart(makeMesh('mall_main_body', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.5, 0.97), matStucco));
    mainBody.position.set(0, wallBaseY + L.wallH * 0.5, bodyZ);
    animGroup.add(mainBody);

    const brickDado = markNamedPart(makeMesh('mall_brick_dado', makeRoundedBox(L.wallW + 0.08 * S, 0.62 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matBrick));
    brickDado.position.set(0, wallBaseY + 0.31 * S, bodyZ);
    animGroup.add(brickDado);

    // Parapet fascia, coping & sunken roof deck
    const parapetBaseY = wallBaseY + L.wallH - 0.06 * S;
    const parapet = markNamedPart(makeMesh('mall_parapet_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.18 * S, L.parapetH, L.wallD + 0.18 * S, 0.06 * S, 2, 2.5)), matFascia));
    parapet.position.set(0, parapetBaseY + L.parapetH * 0.5, bodyZ);
    animGroup.add(parapet);

    const coping = makeMesh('mall_parapet_coping', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.30 * S, 0.16 * S, L.wallD + 0.30 * S, 0.04 * S, 2, 2.5)), matStucco);
    coping.position.set(0, parapetBaseY + L.parapetH + 0.05 * S, bodyZ);
    animGroup.add(coping);

    const roofDeckY = parapetBaseY + L.parapetH + 0.14 * S;
    const roofDeck = makeMesh('mall_roof_deck', makeRoundedBox(L.wallW - 0.22 * S, 0.08 * S, L.wallD - 0.22 * S, 0.02 * S, 1, 2.5), matRoof);
    roofDeck.position.set(0, roofDeckY - 0.02 * S, bodyZ);
    animGroup.add(roofDeck);

    // Front architectural pilasters framing the 3 retail bays
    const frontWallZ = bodyZ + L.wallD * 0.5;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.wallH + 0.02 * S, 0.28 * S, 0.04 * S, 1, 2.5));
    const pilasterXs = [-L.wallW * 0.48, -L.wallW * 0.165, L.wallW * 0.165, L.wallW * 0.48];
    for (const [pi, px] of pilasterXs.entries()) {
        const pil = makeMesh(`mall_pilaster_${pi + 1}`, pilasterGeo, matBrick);
        pil.position.set(px, wallBaseY + L.wallH * 0.5, frontWallZ + 0.02 * S);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    // Cantilevered walkway canopy, columns & soffit downlights
    const canopyY = wallBaseY + L.wallH - 0.18 * S;
    const canopy = markNamedPart(makeMesh('mall_front_canopy', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.28 * S, L.canopyH, L.canopyD, 0.04 * S, 2, 2.5)), matFascia));
    canopy.position.set(0, canopyY, frontWallZ + L.canopyD * 0.5 - 0.06 * S);
    animGroup.add(canopy);

    const canopyAccentBar = makeMesh('mall_canopy_trim_strip', makeRoundedBox(L.wallW + 0.32 * S, 0.055 * S, 0.06 * S, 0.015 * S, 1, 2.5), matSignGlow, false);
    canopyAccentBar.position.set(0, canopyY, frontWallZ + L.canopyD - 0.05 * S);
    animGroup.add(canopyAccentBar);

    const colGeo = new THREE.CylinderGeometry(L.rCol, L.rCol * 1.08, canopyY - L.plinthH + 0.06 * S, 10);
    const colBaseGeo = makeRoundedBox(0.24 * S, 0.26 * S, 0.24 * S, 0.03 * S, 1, 2.5);
    for (const [ci, cx] of [[1, -L.wallW * 0.46], [2, L.wallW * 0.46]]) {
        const cz = frontWallZ + L.canopyD - 0.22 * S;
        const col = makeMesh(`mall_canopy_col_${ci}`, colGeo, matMetal);
        col.position.set(cx, L.plinthH + (canopyY - L.plinthH) * 0.5, cz);
        const cb = makeMesh(`mall_canopy_col_base_${ci}`, colBaseGeo, matBrick);
        cb.position.set(cx, L.plinthH + 0.12 * S, cz);
        animGroup.add(col, cb);
    }
    colGeo.dispose(); colBaseGeo.dispose();

    const lampGeo = new THREE.CylinderGeometry(L.rLamp, L.rLamp * 0.85, 0.05 * S, 10);
    for (const [li, lx] of [[1, -L.baySpanX], [2, 0], [3, L.baySpanX]]) {
        const lamp = makeMesh(`mall_soffit_lamp_${li}`, lampGeo, matInteriorGlow, false);
        lamp.position.set(lx, canopyY - L.canopyH * 0.5 - 0.015 * S, frontWallZ + L.canopyD * 0.48);
        animGroup.add(lamp);
    }
    lampGeo.dispose();

    // Left & Right Bay Recessed Storefront Display Windows
    const bayWinW = L.wallW * 0.265;
    const bayWinH = 1.82 * S;
    const winCenterY = wallBaseY + 1.56 * S;
    const winFrameGeo = makeRecessedPanel(bayWinW, bayWinH, 0.22 * S, 0.09 * S, 0.14 * S, 0.018 * S);
    const winBackGeo = makeRoundedBox(bayWinW - 0.22 * S, bayWinH - 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winGlassGeo = makeRoundedBox(bayWinW - 0.20 * S, bayWinH - 0.20 * S, 0.03 * S, 0.01 * S, 1, 2.6);
    const mullionGeo = makeRoundedBox(0.05 * S, bayWinH - 0.14 * S, 0.06 * S, 0.01 * S, 1, 2.5);

    for (const [bi, bx] of [[1, -L.baySpanX], [3, L.baySpanX]]) {
        const wf = makeMesh(`mall_win_frame_${bi}`, winFrameGeo, matMetal);
        wf.position.set(bx, winCenterY, frontWallZ + 0.05 * S);
        const wb = makeMesh(`mall_win_glow_${bi}`, winBackGeo, matInteriorGlow, false);
        wb.position.set(bx, winCenterY, frontWallZ + 0.035 * S);
        const wg = makeMesh(`mall_win_glass_${bi}`, winGlassGeo, matGlass, false);
        wg.position.set(bx, winCenterY, frontWallZ + 0.095 * S);
        const wm = makeMesh(`mall_win_mullion_${bi}`, mullionGeo, matMetal);
        wm.position.set(bx, winCenterY, frontWallZ + 0.125 * S);
        animGroup.add(wf, wb, wg, wm);
    }
    winFrameGeo.dispose(); winBackGeo.dispose(); winGlassGeo.dispose(); mullionGeo.dispose();

    // Center Bay Recessed Double Entrance Vestibule
    const doorW = Math.min(1.68 * S, L.wallW * 0.25);
    const doorH = 2.18 * S;
    const doorFrame = markNamedPart(makeMesh('mall_center_door_frame', makeRecessedPanel(doorW, doorH, 0.30 * S, 0.10 * S, 0.22 * S, 0.02 * S), matMetal));
    doorFrame.position.set(0, wallBaseY + doorH * 0.5 + 0.02 * S, frontWallZ + 0.06 * S);
    const doorGlow = makeMesh('mall_center_door_glow', makeRoundedBox(doorW - 0.24 * S, doorH - 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.6), matInteriorGlow, false);
    doorGlow.position.set(0, wallBaseY + doorH * 0.5 + 0.02 * S, frontWallZ + 0.015 * S);
    const doorGlass = makeMesh('mall_center_door_glass', makeRoundedBox(doorW - 0.22 * S, doorH - 0.22 * S, 0.03 * S, 0.01 * S, 1, 2.6), matGlass, false);
    doorGlass.position.set(0, wallBaseY + doorH * 0.5 + 0.02 * S, frontWallZ + 0.11 * S);
    const doorCenterBar = makeMesh('mall_door_mullion', makeRoundedBox(0.06 * S, doorH - 0.16 * S, 0.07 * S, 0.01 * S, 1, 2.5), matMetal);
    doorCenterBar.position.set(0, wallBaseY + doorH * 0.5 + 0.02 * S, frontWallZ + 0.145 * S);
    animGroup.add(doorFrame, doorGlow, doorGlass, doorCenterBar);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `mall_door_handle_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.11 * S, wallBaseY + 0.88 * S, frontWallZ + 0.185 * S],
            [sx * 0.11 * S, wallBaseY + 1.24 * S, frontWallZ + 0.185 * S],
            0.018 * S, matDarkIron, { parent: animGroup, embed: 0.01 * S }
        );
    }

    const matThreshold = makeMesh('mall_entry_mat', makeRoundedBox(doorW * 0.85, 0.04 * S, 0.55 * S, 0.015 * S, 1, 2.5), matDarkIron);
    matThreshold.position.set(0, L.plinthH + 0.018 * S, frontWallZ + 0.36 * S);
    animGroup.add(matThreshold);

    // 512px Commercial Fascia Signboards on Parapet
    const signDefs = [
        { key: 'cafe', x: -L.baySpanX, title: 'CAFE & BAKERY', sub: 'FRESH ROAST', bg: '#3E2723', fg: '#FFF6E5', border: '#FFBE42' },
        { key: 'market', x: 0, title: 'PLAZA MARKET', sub: 'OPEN 24 HRS', bg: '#1F3A52', fg: '#FFFFFF', border: signGlowHex },
        { key: 'tech', x: L.baySpanX, title: 'TECH & GAMES', sub: 'REPAIR · GEAR', bg: '#222834', fg: '#E0F7FA', border: '#00E5FF' }
    ];
    for (const sd of signDefs) {
        const signMat = makeCanvasDecal(`mat_mall_sign_${sd.key}`, (ctx2d, w, h) => {
            ctx2d.fillStyle = sd.bg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = sd.border;
            ctx2d.lineWidth = 12;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = sd.fg;
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(sd.title, w * 0.5, h * 0.42, w - 48);
            ctx2d.fillStyle = sd.border;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText(sd.sub, w * 0.5, h * 0.74, w - 64);
        }, {
            width: 512, height: 160, transparent: false, roughness: 0.28, metalness: 0.08,
            dayEmissive: sd.border, dayEmissiveIntensity: 0.14, nightEmissive: sd.border, nightEmissiveIntensity: 1.05
        });
        mountSurfaceDecal(`mall_fascia_sign_${sd.key}`, parapet, signMat, [L.wallW * 0.275, 0.68 * S], {
            face: '+z', offsetUV: [sd.x, 0.02 * S], surfaceOffset: 0.016 * S, parent: animGroup
        });
    }

    // Back 3/4 & Side Architectural Detail (Service Door, Utility Meter, Downspout, Side Vents)
    const backWallZ = bodyZ - L.wallD * 0.5;
    const rearDoor = markNamedPart(makeMesh('mall_rear_service_door', makeRecessedPanel(1.06 * S, 2.02 * S, 0.20 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '-z' }), matDarkIron));
    rearDoor.position.set(L.wallW * 0.22, wallBaseY + 1.01 * S, backWallZ - 0.04 * S);
    const rearStep = makeMesh('mall_rear_step', makeRoundedBox(1.26 * S, 0.14 * S, 0.52 * S, 0.03 * S, 1, 2.5), matConcrete);
    rearStep.position.set(L.wallW * 0.22, L.plinthH + 0.06 * S, backWallZ - 0.30 * S);
    const rearLamp = makeMesh('mall_rear_lamp', makeRoundedBox(0.28 * S, 0.14 * S, 0.18 * S, 0.03 * S, 1, 2.5), matInteriorGlow, false);
    rearLamp.position.set(L.wallW * 0.22, wallBaseY + 2.24 * S, backWallZ - 0.10 * S);
    animGroup.add(rearDoor, rearStep, rearLamp);

    const meterBox = makeMesh('mall_utility_meter', makeRoundedBox(0.56 * S, 0.68 * S, 0.22 * S, 0.03 * S, 1, 2.5), matMetal);
    meterBox.position.set(-L.wallW * 0.20, wallBaseY + 1.38 * S, backWallZ - 0.08 * S);
    animGroup.add(meterBox);

    makeStrutBetween('mall_utility_conduit', [-L.wallW * 0.20, wallBaseY + 1.70 * S, backWallZ - 0.10 * S], [-L.wallW * 0.20, wallBaseY + L.wallH + 0.10 * S, backWallZ - 0.10 * S], L.rPipe, matDarkIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('mall_rear_downspout', [-L.wallW * 0.44, L.plinthH + 0.04 * S, backWallZ - 0.09 * S], [-L.wallW * 0.44, parapetBaseY + 0.24 * S, backWallZ - 0.09 * S], L.rPipe * 1.45, matMetal, { parent: animGroup, embed: 0.02 * S });

    const sideVentGeo = makeRecessedPanel(0.18 * S, 0.54 * S, 0.68 * S, 0.06 * S, 0.08 * S, 0.016 * S, { upAxis: '+x' });
    const sideVentL = makeMesh('mall_side_vent_l', sideVentGeo, matMetal);
    sideVentL.position.set(L.wallW * 0.5 + 0.03 * S, wallBaseY + 2.18 * S, bodyZ - 0.45 * S);
    const sideVentRGeo = makeRecessedPanel(0.18 * S, 0.54 * S, 0.68 * S, 0.06 * S, 0.08 * S, 0.016 * S, { upAxis: '-x' });
    const sideVentR = makeMesh('mall_side_vent_r', sideVentRGeo, matMetal);
    sideVentR.position.set(-L.wallW * 0.5 - 0.03 * S, wallBaseY + 2.18 * S, bodyZ - 0.45 * S);
    animGroup.add(sideVentL, sideVentR);
    sideVentGeo.dispose(); sideVentRGeo.dispose();

    // Toggleable Hero Asymmetry: Rooftop HVAC, Striped Cafe Awning, Pylon Fin & Sidewalk Props
    if (hasRooftopHvacAndAwning) {
        const hvacX = L.wallW * 0.24;
        const hvacZ = bodyZ - 0.35 * S;
        const hvacUnit = markNamedPart(makeMesh('mall_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.86 * S, 1.18 * S, 0.06 * S, 2, 2.5)), matMetal));
        hvacUnit.position.set(hvacX, roofDeckY + 0.42 * S, hvacZ);
        const hvacFanGrille = makeMesh('mall_hvac_fan_grille', makeRecessedPanel(0.64 * S, 0.14 * S, 0.64 * S, 0.08 * S, 0.07 * S, 0.018 * S, { upAxis: '+y' }), matDarkIron);
        hvacFanGrille.position.set(hvacX + 0.22 * S, roofDeckY + 0.86 * S, hvacZ);
        const hvacDuct = makeMesh('mall_hvac_duct', makeRoundedBox(0.95 * S, 0.32 * S, 0.38 * S, 0.04 * S, 1, 2.5), matMetal);
        hvacDuct.position.set(hvacX - 1.10 * S, roofDeckY + 0.28 * S, hvacZ);
        const roofSkylight = makeMesh('mall_roof_skylight', makeRoundedBox(1.32 * S, 0.22 * S, 0.92 * S, 0.05 * S, 2, 2.5, 0.86), matGlass, false);
        roofSkylight.position.set(-L.wallW * 0.22, roofDeckY + 0.11 * S, bodyZ + 0.25 * S);
        const skylightFrame = makeMesh('mall_roof_skylight_frame', makeRoundedBox(1.44 * S, 0.12 * S, 1.04 * S, 0.03 * S, 1, 2.5), matDarkIron);
        skylightFrame.position.set(-L.wallW * 0.22, roofDeckY + 0.04 * S, bodyZ + 0.25 * S);
        animGroup.add(hvacUnit, hvacFanGrille, hvacDuct, skylightFrame, roofSkylight);

        // Asymmetric vertical rooftop pylon fin on left corner
        const pylonFin = markNamedPart(makeMesh('mall_pylon_fin', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 1.48 * S, 0.86 * S, 0.04 * S, 2, 2.5)), matFascia));
        pylonFin.position.set(-L.wallW * 0.44, parapetBaseY + L.parapetH + 0.72 * S, frontWallZ - 0.32 * S);
        const pylonGlowStrip = makeMesh('mall_pylon_glow_strip', makeRoundedBox(0.32 * S, 1.16 * S, 0.10 * S, 0.02 * S, 1, 2.5), matSignGlow, false);
        pylonGlowStrip.position.set(-L.wallW * 0.44, parapetBaseY + L.parapetH + 0.72 * S, frontWallZ + 0.10 * S);
        animGroup.add(pylonFin, pylonGlowStrip);

        // Striped Cafe Awning over Left Bay
        const awningW = bayWinW + 0.26 * S;
        const cafeAwning = markNamedPart(makeMesh('mall_cafe_awning', makeRoundedBox(awningW, 0.14 * S, 0.78 * S, 0.04 * S, 2, 2.4), matAwning));
        cafeAwning.position.set(-L.baySpanX, wallBaseY + 2.58 * S, frontWallZ + 0.44 * S);
        cafeAwning.rotation.x = 0.34;
        animGroup.add(cafeAwning);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `mall_awning_brace_${sx > 0 ? 'l' : 'r'}`,
                [-L.baySpanX + sx * (awningW * 0.42), wallBaseY + 2.18 * S, frontWallZ + 0.02 * S],
                [-L.baySpanX + sx * (awningW * 0.42), wallBaseY + 2.48 * S, frontWallZ + 0.72 * S],
                0.022 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S }
            );
        }

        // Sidewalk Bench (right side, clamped inside plinth)
        const benchX = L.baySpanX + 0.05 * S;
        const benchZ = frontWallZ + 0.68 * S;
        const benchSeat = markNamedPart(makeMesh('mall_sidewalk_bench', makeRoundedBox(1.18 * S, 0.09 * S, 0.42 * S, 0.025 * S, 1, 2.5), matWood));
        benchSeat.position.set(benchX, L.plinthH + 0.42 * S, benchZ);
        const benchBack = makeMesh('mall_bench_back', makeRoundedBox(1.18 * S, 0.32 * S, 0.08 * S, 0.02 * S, 1, 2.5), matWood);
        benchBack.position.set(benchX, L.plinthH + 0.64 * S, benchZ - 0.16 * S);
        benchBack.rotation.x = -0.16;
        animGroup.add(benchSeat, benchBack);
        const legGeo = makeRoundedBox(0.08 * S, 0.42 * S, 0.36 * S, 0.02 * S, 1, 2.5);
        for (const [li, dx] of [[1, -0.46 * S], [2, 0.46 * S]]) {
            const leg = makeMesh(`mall_bench_leg_${li}`, legGeo, matDarkIron);
            leg.position.set(benchX + dx, L.plinthH + 0.21 * S, benchZ);
            animGroup.add(leg);
        }
        legGeo.dispose();

        // Sidewalk Planter Box & Cloud-Puff Bushes (left side, clamped inside plinth)
        const planX = -L.wallW * 0.38;
        const planZ = frontWallZ + 0.74 * S;
        const planter = markNamedPart(makeMesh('mall_planter_box', makeRoundedBox(0.86 * S, 0.42 * S, 0.46 * S, 0.04 * S, 2, 2.5), matWood));
        planter.position.set(planX, L.plinthH + 0.21 * S, planZ);
        const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.88, scaleZ: 1.05 });
        const bush1 = makeMesh('mall_planter_bush_1', bushGeo, matFoliage);
        bush1.position.set(planX - 0.18 * S, L.plinthH + 0.48 * S, planZ);
        const bush2 = makeMesh('mall_planter_bush_2', bushGeo, matFoliage);
        bush2.position.set(planX + 0.18 * S, L.plinthH + 0.45 * S, planZ);
        animGroup.add(planter, bush1, bush2);
        bushGeo.dispose();

        // Sidewalk Trash Bin
        const trashBin = makeMesh('mall_trash_bin', makeRoundedBox(0.36 * S, 0.66 * S, 0.36 * S, 0.06 * S, 2, 2.5, 0.92), matDarkIron);
        trashBin.position.set(L.wallW * 0.42, L.plinthH + 0.33 * S, frontWallZ + 0.74 * S);
        animGroup.add(trashBin);
    }

    // Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, frontWallZ + 0.58 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofDeckY + 0.06 * S, bodyZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.165, wallBaseY + 1.95 * S, frontWallZ + 0.18 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([mainBody, parapet], { name: 'col_mall_building', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_mall_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}