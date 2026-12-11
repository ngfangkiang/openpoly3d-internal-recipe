// Asset: corner_convenience_store | Pack: diorama_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi 24/7 neighborhood convenience store with recessed sliding doors, illuminated fascia signage, side planter, and optional rooftop HVAC + sidewalk vending corner.
// Rig: static_diorama | Pivot: bottom-center | Sockets: front_entry, roof_mount, wall_mount

export const meta = {
    id: 'corner_convenience_store',
    name: '24/7 Corner Convenience Store',
    pack: 'diorama_stage',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'convenience_store', 'shop', 'konbini', 'retail', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mint_orange', options: ['mint_orange', 'sky_blue', 'berry_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        hasRooftopHvacAndVending: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint & Orange 24H Mart', values: { colorway: 'mint_orange', accentColor: '', footprintWidth: 4.8, hasRooftopHvacAndVending: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Corner Kiosk', values: { colorway: 'sky_blue', accentColor: '', footprintWidth: 4.2, hasRooftopHvacAndVending: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Super Konbini', values: { colorway: 'berry_cream', accentColor: '', footprintWidth: 5.4, hasRooftopHvacAndVending: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Neon Mart', values: { colorway: 'mint_orange', accentColor: '#00E5FF', footprintWidth: 4.5, hasRooftopHvacAndVending: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Minimalist Shop', values: { colorway: 'sky_blue', accentColor: '#FF9E2C', footprintWidth: 5.1, hasRooftopHvacAndVending: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vending_machine_prop', 'street_lamp_modern', 'delivery_scooter', 'convenience_counter_shelf'],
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

    const colorway = pick(options.colorway, ['mint_orange', 'sky_blue', 'berry_cream'], 'mint_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const hasRooftopHvacAndVending = options.hasRooftopHvacAndVending !== undefined ? Boolean(options.hasRooftopHvacAndVending) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasRooftopHvacAndVending, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mint_orange: {
            wall: '#F6F1E6', dado: '#56606E', sidewalk: '#B7BFC9', curb: '#E3B448',
            stripeA: '#2D9B6E', stripeB: '#F27D32', fascia: '#FFF9EE',
            frame: '#3B424D', planter: '#9C6B3F', glow: '#FFF1C2', signGlow: '#FF9E2C'
        },
        sky_blue: {
            wall: '#F2F6FA', dado: '#4B586B', sidewalk: '#B2BCC7', curb: '#E6B94D',
            stripeA: '#2F6FD6', stripeB: '#E95B5B', fascia: '#FFFFFF',
            frame: '#333C4A', planter: '#8E623C', glow: '#E6F7FF', signGlow: '#00E5FF'
        },
        berry_cream: {
            wall: '#FAF0E8', dado: '#5B4E59', sidewalk: '#BDB7BE', curb: '#E0AC48',
            stripeA: '#C93B4B', stripeB: '#F2B84B', fascia: '#FFF7EC',
            frame: '#423844', planter: '#8A5B36', glow: '#FFEBC4', signGlow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mint_orange;
    const signGlowHex = resolveHex(accentColor, pal.signGlow);

    const wallW = footprintWidth * S;
    const wallD = 3.55 * S;
    const wallH = 2.65 * S;
    const plinthH = 0.22 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const fasciaH = 0.72 * S;
    const fasciaY = wallBaseY + wallH + fasciaH * 0.5 - 0.06 * S;
    const roofDeckY = wallBaseY + wallH + fasciaH - 0.14 * S;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH,
        plinthD: 5.15 * S,
        wallW,
        wallH,
        wallD,
        wallBaseY,
        fasciaW: wallW + 0.30 * S,
        fasciaH,
        fasciaD: wallD + 0.30 * S,
        fasciaY,
        roofDeckY,
        doorX: -0.68 * S,
        winX: 0.96 * S,
        wallTaper: 0.96
    });

    const matWall = makeMat('mat_store_wall', 'primary_surface', { color: pal.wall, roughness: 0.82, metalness: 0.02, microKind: 'panel_lines' });
    const matDado = makeMat('mat_store_dado', 'stone_mineral', { color: pal.dado, roughness: 0.88, metalness: 0.03 });
    const matSidewalk = makeMat('mat_store_sidewalk', 'stone_mineral', { color: pal.sidewalk, roughness: 0.90, metalness: 0.02 });
    const matCurb = makeMat('mat_store_curb', 'secondary_trim', { color: pal.curb, roughness: 0.68, metalness: 0.04 });
    const matFascia = makeMat('mat_store_fascia', 'primary_surface', { color: pal.fascia, roughness: 0.48, metalness: 0.05 });
    const matStripeA = makeMat('mat_store_stripe_a', 'secondary_trim', { color: pal.stripeA, roughness: 0.42, metalness: 0.08 });
    const matStripeB = makeMat('mat_store_stripe_b', 'cloth_accent', { color: pal.stripeB, roughness: 0.42, metalness: 0.08 });
    const matSteel = makeMat('mat_store_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matFrame = makeMat('mat_store_frame', 'metal_hardware', { color: pal.frame, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84 });
    const matWood = makeMat('mat_store_wood', 'wood_natural', { color: pal.planter, roughness: 0.74, metalness: 0.02 });
    const matFoliage = makeMat('mat_store_foliage', 'primary_surface', { color: '#4FA348', roughness: 0.84, metalness: 0.02 });
    const matMat = makeMat('mat_store_doormat', 'cloth_accent', { color: '#454C56', roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlass = makeMat('mat_store_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matWinGlow = makeMat('mat_store_win_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.20, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.35
    });
    const matAccentGlow = makeMat('mat_store_accent_glow', 'emissive_core', {
        color: signGlowHex, roughness: 0.16, metalness: 0.06,
        emissive: signGlowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: signGlowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: signGlowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mint_orange;
        const sg = rHex(applied.accentColor, p.signGlow);
        if (matByName.mat_store_wall) matByName.mat_store_wall.color.set(p.wall);
        if (matByName.mat_store_dado) matByName.mat_store_dado.color.set(p.dado);
        if (matByName.mat_store_sidewalk) matByName.mat_store_sidewalk.color.set(p.sidewalk);
        if (matByName.mat_store_fascia) matByName.mat_store_fascia.color.set(p.fascia);
        if (matByName.mat_store_stripe_a) matByName.mat_store_stripe_a.color.set(p.stripeA);
        if (matByName.mat_store_stripe_b) matByName.mat_store_stripe_b.color.set(p.stripeB);
        if (matByName.mat_store_frame) matByName.mat_store_frame.color.set(p.frame);
        if (matByName.mat_store_win_glow) {
            matByName.mat_store_win_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_store_win_glow, p.glow, 0.28);
            setNightEmissive(matByName.mat_store_win_glow, p.glow, 1.35);
        }
        if (matByName.mat_store_accent_glow) {
            matByName.mat_store_accent_glow.color.set(sg);
            setDayEmissive(matByName.mat_store_accent_glow, sg, 0.35);
            setNightEmissive(matByName.mat_store_accent_glow, sg, 1.55);
        }
    });

    // 1. Diorama sidewalk plinth & front tactile curb
    const plinth = markNamedPart(makeMesh('store_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matSidewalk));
    plinth.position.set(0, L.plinthH * 0.5, 0.12 * S);
    animGroup.add(plinth);

    const curbStrip = makeMesh('store_curb_strip', makeRoundedBox(L.plinthW - 0.36 * S, 0.045 * S, 0.20 * S, 0.014 * S, 1, 2.5), matCurb);
    curbStrip.position.set(0, L.plinthH + 0.015 * S, 0.12 * S + L.plinthD * 0.5 - 0.18 * S);
    animGroup.add(curbStrip);

    // 2. Main tapered building body, dado base & corner pilasters
    const mainBody = markNamedPart(makeMesh('store_main_body', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matWall));
    mainBody.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainBody);

    const dadoBase = makeMesh('store_dado_base', makeRoundedBox(L.wallW + 0.08 * S, 0.44 * S, L.wallD + 0.08 * S, 0.05 * S, 2, 2.5), matDado);
    dadoBase.position.set(0, L.wallBaseY + 0.22 * S, 0);
    animGroup.add(dadoBase);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH - 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`store_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matDado);
            pil.position.set(sx * (L.wallW * 0.485), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.485));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // 3. Upper fascia parapet, iconic dual brand stripes & rooftop deck
    const fasciaBox = markNamedPart(makeMesh('store_fascia_box', bakeConvexEdgeHighlight(makeRoundedBox(L.fasciaW, L.fasciaH, L.fasciaD, 0.07 * S, 2, 2.45)), matFascia));
    fasciaBox.position.set(0, L.fasciaY, 0);
    animGroup.add(fasciaBox);

    const stripeA = makeMesh('store_stripe_primary', makeRoundedBox(L.fasciaW + 0.04 * S, 0.16 * S, L.fasciaD + 0.04 * S, 0.025 * S, 1, 2.5), matStripeA);
    stripeA.position.set(0, L.fasciaY + 0.16 * S, 0);
    const stripeB = makeMesh('store_stripe_accent', makeRoundedBox(L.fasciaW + 0.05 * S, 0.11 * S, L.fasciaD + 0.05 * S, 0.02 * S, 1, 2.5), matStripeB);
    stripeB.position.set(0, L.fasciaY - 0.02 * S, 0);
    animGroup.add(stripeA, stripeB);

    const roofDeck = makeMesh('store_roof_deck', makeRoundedBox(L.fasciaW - 0.34 * S, 0.10 * S, L.fasciaD - 0.34 * S, 0.03 * S, 1, 2.5), matDado);
    roofDeck.position.set(0, L.roofDeckY, 0);
    animGroup.add(roofDeck);

    const skylightFrame = makeMesh('store_roof_skylight_frame', makeRoundedBox(1.15 * S, 0.16 * S, 0.85 * S, 0.03 * S, 1, 2.5), matFrame);
    skylightFrame.position.set(0.75 * S, L.roofDeckY + 0.10 * S, 0.22 * S);
    const skylightGlass = makeMesh('store_roof_skylight_glass', makeRoundedBox(0.95 * S, 0.06 * S, 0.66 * S, 0.015 * S, 1, 2.5), matWinGlow, false);
    skylightGlass.position.set(0.75 * S, L.roofDeckY + 0.18 * S, 0.22 * S);
    const roofHatch = makeMesh('store_roof_hatch', makeRoundedBox(0.72 * S, 0.18 * S, 0.72 * S, 0.03 * S, 1, 2.5), matSteel);
    roofHatch.position.set(-1.10 * S, L.roofDeckY + 0.11 * S, -0.72 * S);
    animGroup.add(skylightFrame, skylightGlass, roofHatch);

    // 4. Front overhanging canopy with struts & recessed downlights
    const canopyW = L.wallW * 0.86;
    const canopyY = L.wallBaseY + 2.18 * S;
    const canopyZ = L.wallD * 0.5 + 0.36 * S;
    const frontCanopy = markNamedPart(makeMesh('store_front_canopy', makeRoundedBox(canopyW, 0.14 * S, 0.82 * S, 0.03 * S, 2, 2.45), matFrame));
    frontCanopy.position.set(0, canopyY, canopyZ);
    frontCanopy.rotation.x = 0.06;
    animGroup.add(frontCanopy);

    for (const sx of [-1, 1]) {
        const bx = sx * (canopyW * 0.42);
        makeStrutBetween(`canopy_brace_${sx > 0 ? 'l' : 'r'}`, [bx, canopyY - 0.38 * S, L.wallD * 0.48], [bx, canopyY - 0.04 * S, canopyZ + 0.26 * S], 0.036 * S, matSteel, { parent: animGroup, embed: 0.025 * S });
    }
    const downLightGeo = new THREE.SphereGeometry(0.075 * S, 10, 6);
    for (const [li, lx] of [[1, -canopyW * 0.30], [2, 0], [3, canopyW * 0.30]]) {
        const dl = makeMesh(`canopy_light_${li}`, downLightGeo, matWinGlow, false);
        dl.scale.set(1, 0.45, 1);
        dl.position.set(lx, canopyY - 0.07 * S, canopyZ + 0.04 * S);
        animGroup.add(dl);
    }
    downLightGeo.dispose();

    // 5. Recessed automatic sliding door vestibule & welcome mat
    const doorW = 1.48 * S, doorH = 1.94 * S;
    const doorZ = L.wallD * 0.5 + 0.04 * S;
    const entryAlcove = markNamedPart(makeMesh('store_entry_alcove', makeRecessedPanel(doorW, doorH, 0.28 * S, 0.11 * S, 0.20 * S, 0.02 * S), matFrame));
    entryAlcove.position.set(L.doorX, L.wallBaseY + doorH * 0.5, doorZ);
    animGroup.add(entryAlcove);

    const entryBacking = makeMesh('store_entry_backing', makeRoundedBox(doorW - 0.24 * S, doorH - 0.22 * S, 0.04 * S, 0.01 * S, 1, 2.5), matWinGlow, false);
    entryBacking.position.set(L.doorX, L.wallBaseY + doorH * 0.5, doorZ - 0.04 * S);
    animGroup.add(entryBacking);

    const leafW = (doorW - 0.28 * S) * 0.48;
    const leafGeo = makeRoundedBox(leafW, doorH - 0.26 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const handleGeo = makeRoundedBox(0.035 * S, 0.34 * S, 0.05 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const leaf = makeMesh(`store_sliding_door_${tag}`, leafGeo, matGlass, false);
        leaf.position.set(L.doorX + sx * (leafW * 0.51), L.wallBaseY + doorH * 0.5, doorZ + 0.05 * S);
        const hdl = makeMesh(`store_door_handle_${tag}`, handleGeo, matSteel);
        hdl.position.set(L.doorX + sx * 0.08 * S, L.wallBaseY + 0.94 * S, doorZ + 0.08 * S);
        animGroup.add(leaf, hdl);
    }
    leafGeo.dispose();
    handleGeo.dispose();

    const welcomeMat = makeMesh('store_welcome_mat', makeRoundedBox(1.26 * S, 0.032 * S, 0.62 * S, 0.012 * S, 1, 2.5), matMat);
    welcomeMat.position.set(L.doorX, L.plinthH + 0.012 * S, doorZ + 0.44 * S);
    animGroup.add(welcomeMat);

    // 6. Front & left-side recessed display windows with interior glow + outer glass
    const fWinW = 1.68 * S, fWinH = 1.30 * S, fWinY = L.wallBaseY + 1.30 * S;
    const fWinFrame = markNamedPart(makeMesh('store_front_win_frame', makeRecessedPanel(fWinW, fWinH, 0.20 * S, 0.09 * S, 0.13 * S, 0.018 * S), matFrame));
    fWinFrame.position.set(L.winX, fWinY, doorZ);
    const fWinGlow = makeMesh('store_front_win_glow', makeRoundedBox(fWinW - 0.20 * S, fWinH - 0.20 * S, 0.03 * S, 0.008 * S, 1, 2.5), matWinGlow, false);
    fWinGlow.position.set(L.winX, fWinY, doorZ - 0.01 * S);
    const fWinGlass = makeMesh('store_front_win_glass', makeRoundedBox(fWinW - 0.20 * S, fWinH - 0.20 * S, 0.024 * S, 0.006 * S, 1, 2.5), matGlass, false);
    fWinGlass.position.set(L.winX, fWinY, doorZ + 0.045 * S);
    const fWinSill = makeMesh('store_front_win_sill', makeRoundedBox(fWinW + 0.12 * S, 0.09 * S, 0.26 * S, 0.02 * S, 1, 2.5), matDado);
    fWinSill.position.set(L.winX, fWinY - fWinH * 0.5 - 0.02 * S, doorZ + 0.04 * S);
    animGroup.add(fWinFrame, fWinGlow, fWinGlass, fWinSill);

    const sWinW = 1.44 * S, sWinH = 1.18 * S, sWinY = L.wallBaseY + 1.36 * S;
    const sideX = L.wallW * 0.5 + 0.02 * S;
    const sWinFrame = makeMesh('store_side_win_frame', makeRecessedPanel(0.20 * S, sWinH, sWinW, 0.09 * S, 0.13 * S, 0.018 * S, { upAxis: '+x' }), matFrame);
    sWinFrame.position.set(sideX, sWinY, 0.18 * S);
    const sWinGlow = makeMesh('store_side_win_glow', makeRoundedBox(0.03 * S, sWinH - 0.20 * S, sWinW - 0.20 * S, 0.008 * S, 1, 2.5), matWinGlow, false);
    sWinGlow.position.set(sideX - 0.01 * S, sWinY, 0.18 * S);
    const sWinGlass = makeMesh('store_side_win_glass', makeRoundedBox(0.024 * S, sWinH - 0.20 * S, sWinW - 0.20 * S, 0.006 * S, 1, 2.5), matGlass, false);
    sWinGlass.position.set(sideX + 0.045 * S, sWinY, 0.18 * S);
    animGroup.add(sWinFrame, sWinGlow, sWinGlass);

    // 7. Back-3/4 service door, overhang, utility meter box & conduit pipe
    const backZ = -(L.wallD * 0.5 + 0.03 * S);
    const backDoor = markNamedPart(makeMesh('store_back_door', makeRecessedPanel(0.96 * S, 1.82 * S, 0.22 * S, 0.09 * S, 0.14 * S, 0.018 * S, { upAxis: '-z' }), matSteel));
    backDoor.position.set(-0.65 * S, L.wallBaseY + 0.91 * S, backZ);
    const backCanopy = makeMesh('store_back_canopy', makeRoundedBox(1.26 * S, 0.10 * S, 0.52 * S, 0.025 * S, 1, 2.5), matFrame);
    backCanopy.position.set(-0.65 * S, L.wallBaseY + 1.94 * S, backZ - 0.22 * S);
    const meterBox = makeMesh('store_meter_box', makeRoundedBox(0.46 * S, 0.58 * S, 0.20 * S, 0.03 * S, 1, 2.5), matSteel);
    meterBox.position.set(0.92 * S, L.wallBaseY + 1.36 * S, backZ - 0.05 * S);
    animGroup.add(backDoor, backCanopy, meterBox);
    makeStrutBetween('store_conduit_pipe', [0.92 * S, L.wallBaseY + 0.12 * S, backZ - 0.06 * S], [0.92 * S, L.wallBaseY + 2.46 * S, backZ - 0.06 * S], 0.032 * S, matFrame, { parent: animGroup, embed: 0.02 * S });

    // 8. Hero asymmetric projecting 24H blade sign (+X corner) & side planter box
    const bladeX = L.wallW * 0.5 + 0.44 * S;
    const bladeY = L.wallBaseY + 2.10 * S;
    const bladeZ = L.wallD * 0.34;
    const bladeSign = markNamedPart(makeMesh('store_blade_sign', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 1.12 * S, 0.16 * S, 0.03 * S, 2, 2.45)), matFascia));
    bladeSign.position.set(bladeX, bladeY, bladeZ);
    animGroup.add(bladeSign);
    for (const dy of [-0.36 * S, 0.36 * S]) {
        makeStrutBetween(`blade_sign_strut_${dy > 0 ? 'top' : 'bot'}`, [L.wallW * 0.48, bladeY + dy, bladeZ], [bladeX - 0.22 * S, bladeY + dy, bladeZ], 0.028 * S, matFrame, { parent: animGroup, embed: 0.03 * S });
    }

    const planterX = Math.min(L.wallW * 0.5 + 0.36 * S, L.plinthW * 0.5 - 0.36 * S);
    const planterBox = makeMesh('store_planter_box', makeRoundedBox(0.48 * S, 0.42 * S, 1.24 * S, 0.04 * S, 2, 2.45), matWood);
    planterBox.position.set(planterX, L.plinthH + 0.19 * S, 0.18 * S);
    animGroup.add(planterBox);
    const shrubGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 0.88, scaleZ: 1.12 });
    for (const [si, dz] of [[1, -0.28 * S], [2, 0.28 * S]]) {
        const shrub = makeMesh(`store_shrub_${si}`, shrubGeo, matFoliage);
        shrub.position.set(planterX, L.plinthH + 0.46 * S, 0.18 * S + dz);
        animGroup.add(shrub);
    }
    shrubGeo.dispose();

    // 9. Crisp 512px storefront fascia sign, blade sign & window promo decals
    const mainSignMat = makeCanvasDecal('mat_store_main_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.fascia;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripeA;
        ctx2d.fillRect(0, 0, w, h * 0.18);
        ctx2d.fillStyle = pal.stripeB;
        ctx2d.fillRect(0, h * 0.82, w, h * 0.18);
        ctx2d.fillStyle = pal.stripeA;
        ctx2d.beginPath();
        ctx2d.roundRect(24, h * 0.24, 118, h * 0.52, 16);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('24H', 83, h * 0.51, 104);
        ctx2d.fillStyle = '#232A34';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CORNER MART', 160, h * 0.52, w - 180);
    }, {
        width: 512, height: 144, roughness: 0.34, metalness: 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
        nightEmissive: '#FFF4DA', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('store_main_sign_decal', fasciaBox, mainSignMat, [2.35 * S, 0.56 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.036 * S, parent: animGroup
    });

    const bladeSignMat = makeCanvasDecal('mat_store_blade_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.stripeA;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripeB;
        ctx2d.fillRect(14, 14, w - 28, 34);
        ctx2d.fillRect(14, h - 48, w - 28, 34);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 82px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('24', w * 0.5, h * 0.36, w - 28);
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.fillText('OPEN', w * 0.5, h * 0.66, w - 28);
    }, {
        width: 256, height: 512, roughness: 0.32, metalness: 0.08,
        dayEmissive: signGlowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: signGlowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('store_blade_decal_f', bladeSign, bladeSignMat, [0.42 * S, 0.98 * S], { face: '+z', surfaceOffset: 0.012 * S, parent: animGroup });
    mountSurfaceDecal('store_blade_decal_b', bladeSign, bladeSignMat, [0.42 * S, 0.98 * S], { face: '-z', surfaceOffset: 0.012 * S, parent: animGroup });

    const promoMat = makeCanvasDecal('mat_store_promo_poster', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF7E6';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.stripeB;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.stripeA;
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FRESH', w * 0.5, h * 0.34, w - 44);
        ctx2d.fillStyle = pal.stripeB;
        ctx2d.font = 'bold 48px sans-serif';
        ctx2d.fillText('COFFEE', w * 0.5, h * 0.68, w - 44);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });
    mountSurfaceDecal('store_promo_poster_decal', mainBody, promoMat, [0.56 * S, 0.52 * S], {
        face: '+z', offsetUV: [L.winX, -0.90 * S], surfaceOffset: 0.056 * S, parent: animGroup
    });

    // 10. Optional rooftop HVAC condenser, outdoor vending machine, trash bin & bollards
    if (hasRooftopHvacAndVending) {
        const hvacX = -0.35 * S, hvacZ = -0.25 * S;
        const hvacBody = markNamedPart(makeMesh('store_hvac_unit', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.68 * S, 0.86 * S, 0.05 * S, 2, 2.45)), matSteel));
        hvacBody.position.set(hvacX, L.roofDeckY + 0.42 * S, hvacZ);
        const hvacRailGeo = makeRoundedBox(1.24 * S, 0.09 * S, 0.12 * S, 0.02 * S, 1, 2.5);
        for (const dz of [-0.30 * S, 0.30 * S]) {
            const rail = makeMesh(`store_hvac_rail_${dz > 0 ? 'f' : 'b'}`, hvacRailGeo, matFrame);
            rail.position.set(hvacX, L.roofDeckY + 0.07 * S, hvacZ + dz);
            animGroup.add(rail);
        }
        hvacRailGeo.dispose();
        const hvacFan = makeMesh('store_hvac_fan_grille', makeRecessedPanel(0.48 * S, 0.48 * S, 0.12 * S, 0.06 * S, 0.07 * S, 0.015 * S), matFrame);
        hvacFan.position.set(hvacX - 0.22 * S, L.roofDeckY + 0.44 * S, hvacZ + 0.42 * S);
        animGroup.add(hvacBody, hvacFan);
        makeStrutBetween('store_hvac_duct', [hvacX + 0.54 * S, L.roofDeckY + 0.46 * S, hvacZ], [hvacX + 0.96 * S, L.roofDeckY + 0.06 * S, hvacZ], 0.11 * S, matSteel, { parent: animGroup, embed: 0.04 * S });

        const vendHalfW = 0.38 * S;
        const vendX = Math.max(-(L.wallW * 0.5 + 0.38 * S), -(L.plinthW * 0.5 - vendHalfW - 0.08 * S));
        const vendZ = 0.62 * S;
        const vendBody = markNamedPart(makeMesh('store_vending_machine', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 1.54 * S, 0.58 * S, 0.05 * S, 2, 2.45)), matStripeB));
        vendBody.position.set(vendX, L.plinthH + 0.75 * S, vendZ);
        const vendBay = makeMesh('store_vending_bay', makeRecessedPanel(0.58 * S, 0.72 * S, 0.12 * S, 0.05 * S, 0.07 * S, 0.012 * S), matFrame);
        vendBay.position.set(vendX, L.plinthH + 1.02 * S, vendZ + 0.26 * S);
        const vendGlow = makeMesh('store_vending_glow', makeRoundedBox(0.46 * S, 0.60 * S, 0.03 * S, 0.008 * S, 1, 2.5), matAccentGlow, false);
        vendGlow.position.set(vendX, L.plinthH + 1.02 * S, vendZ + 0.28 * S);
        const vendChute = makeMesh('store_vending_chute', makeRoundedBox(0.50 * S, 0.20 * S, 0.08 * S, 0.015 * S, 1, 2.5), matFrame);
        vendChute.position.set(vendX, L.plinthH + 0.32 * S, vendZ + 0.27 * S);
        animGroup.add(vendBody, vendBay, vendGlow, vendChute);

        const binX = vendX;
        const binZ = vendZ - 0.66 * S;
        const trashBin = makeMesh('store_trash_bin', makeRoundedBox(0.42 * S, 0.68 * S, 0.42 * S, 0.04 * S, 2, 2.45), matDado);
        trashBin.position.set(binX, L.plinthH + 0.33 * S, binZ);
        const trashLid = makeMesh('store_trash_lid', makeRoundedBox(0.46 * S, 0.12 * S, 0.46 * S, 0.03 * S, 1, 2.5), matStripeA);
        trashLid.position.set(binX, L.plinthH + 0.70 * S, binZ);
        animGroup.add(trashBin, trashLid);

        const bolGeo = makeRoundedBox(0.14 * S, 0.64 * S, 0.14 * S, 0.04 * S, 2, 2.5);
        const bolCapGeo = new THREE.SphereGeometry(0.068 * S, 8, 6);
        const bolZ = 0.12 * S + L.plinthD * 0.5 - 0.38 * S;
        for (const [bi, bx] of [[1, -L.wallW * 0.44], [2, 0.32 * S], [3, L.wallW * 0.44]]) {
            const bol = makeMesh(`store_bollard_${bi}`, bolGeo, matFrame);
            bol.position.set(bx, L.plinthH + 0.30 * S, bolZ);
            const cap = makeMesh(`store_bollard_cap_${bi}`, bolCapGeo, matCurb);
            cap.position.set(bx, L.plinthH + 0.62 * S, bolZ);
            animGroup.add(bol, cap);
        }
        bolGeo.dispose();
        bolCapGeo.dispose();
    }

    // 11. Sockets & analytical collider
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH, doorZ + 0.44 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.roofDeckY + 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.winX, fWinY - fWinH * 0.5 + 0.04 * S, doorZ + 0.14 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_store_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}