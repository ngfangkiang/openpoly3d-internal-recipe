// Asset: city_supermarket | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16D_world_landmark | Rig: static_diorama | Pivot: bottom-center
// Stylized modern urban supermarket with recessed entry vestibule, skylight atrium, rear loading dock, and landmark signage pylon.

export const meta = {
    id: 'city_supermarket',
    name: 'City Supermarket',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 9.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'retail_building', 'night_beacon'],
    sceneTags: ['supermarket', 'grocery', 'retail', 'shop', 'city', 'building', 'landmark', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fresh_green', options: ['fresh_green', 'metro_red', 'urban_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasCartCorralAndAwnings: { type: 'boolean', group: 'structure', default: true },
        hasRooftopSignTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fresh Market Flagship',
            values: { colorway: 'fresh_green', accentColor: '', towerHeightRatio: 1.0, hasCartCorralAndAwnings: true, hasRooftopSignTower: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Neighborhood Mart',
            values: { colorway: 'metro_red', accentColor: '', towerHeightRatio: 0.85, hasCartCorralAndAwnings: false, hasRooftopSignTower: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Hypermarket',
            values: { colorway: 'urban_blue', accentColor: '', towerHeightRatio: 1.2, hasCartCorralAndAwnings: true, hasRooftopSignTower: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: '24H Night Market',
            values: { colorway: 'fresh_green', accentColor: '#FF9E2C', towerHeightRatio: 1.05, hasCartCorralAndAwnings: true, hasRooftopSignTower: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Express Pylon Plaza',
            values: { colorway: 'metro_red', accentColor: '#00E5FF', towerHeightRatio: 1.1, hasCartCorralAndAwnings: false, hasRooftopSignTower: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['retail_checkout_counter', 'retail_grocery_shelf', 'city_asphalt_road', 'city_delivery_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fresh_green', 'metro_red', 'urban_blue'], 'fresh_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeightRatio = clamp(options.towerHeightRatio, 0.85, 1.2, 1.0);
    const hasCartCorralAndAwnings = options.hasCartCorralAndAwnings !== undefined ? Boolean(options.hasCartCorralAndAwnings) : true;
    const hasRooftopSignTower = options.hasRooftopSignTower !== undefined ? Boolean(options.hasRooftopSignTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({
        colorway, accentColor, towerHeightRatio,
        hasCartCorralAndAwnings, hasRooftopSignTower, nightMode, scale: S
    });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        fresh_green: { wall: '#F2EFE8', brand: '#2E8B57', trim: '#D4A24C', dark: '#3E4652', awning: '#3B9C63', glow: '#FF9E2C' },
        metro_red: { wall: '#F4ECE6', brand: '#C93B4B', trim: '#D8DEE6', dark: '#383E48', awning: '#D94854', glow: '#FFBE42' },
        urban_blue: { wall: '#ECEFF4', brand: '#2F6FD6', trim: '#B8C4D0', dark: '#323A46', awning: '#3B82F6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.fresh_green;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 18.2 * S,
        plinthD: 14.4 * S,
        plinthH: 0.45 * S,
        hallW: 15.2 * S,
        hallD: 10.6 * S,
        hallH: 8.2 * S,
        wainscotH: 1.55 * S,
        fasciaW: 15.8 * S,
        fasciaD: 11.2 * S,
        fasciaH: 1.45 * S,
        atriumW: 8.8 * S,
        atriumD: 5.8 * S,
        atriumH: 2.8 * S,
        entryW: 4.8 * S,
        entryH: 3.8 * S,
        entryD: 1.15 * S,
        canopyW: 6.4 * S,
        canopyD: 2.5 * S,
        canopyH: 0.34 * S,
        towerW: 3.1 * S,
        towerD: 2.3 * S,
        towerH: 12.6 * S * towerHeightRatio,
        towerX: -5.3 * S,
        towerZ: 2.8 * S,
        dockW: 5.2 * S,
        dockD: 1.6 * S,
        dockH: 1.15 * S,
        hasCartCorralAndAwnings,
        hasRooftopSignTower
    });

    const smooth = roleProfile ? roleProfile.smoothness : 2.4;

    const matPlinth = makeMat('mat_sm_plinth', 'stone_mineral', { color: '#7A828E', roughness: 0.88, metalness: 0.02 });
    const matWall = makeMat('mat_sm_wall', 'primary_surface', { color: pal.wall, roughness: 0.74, metalness: 0.03 });
    const matBrand = makeMat('mat_sm_brand', 'secondary_trim', { color: pal.brand, roughness: 0.46, metalness: 0.08 });
    const matDark = makeMat('mat_sm_dark', 'stone_mineral', { color: pal.dark, roughness: 0.84, metalness: 0.06 });
    const matMetal = makeMat('mat_sm_metal', 'metal_hardware', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matSteel = makeMat('mat_sm_steel', 'metal_hardware', { color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matAwning = makeMat('mat_sm_awning', 'cloth_accent', { color: pal.awning, roughness: 0.78, metalness: 0.02 });
    const matWood = makeMat('mat_sm_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.76, metalness: 0.02 });
    const matGlass = makeMat('mat_sm_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_sm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matInteriorGlow = makeMat('mat_sm_interior', 'emissive_core', {
        color: '#FFF4DA', roughness: 0.36, metalness: 0.04,
        emissive: '#FFE4A8', emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: '#FFE4A8', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FFE4A8', nightEmissiveIntensity: 0.85
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fresh_green;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sm_wall) matByName.mat_sm_wall.color.set(p.wall);
        if (matByName.mat_sm_brand) matByName.mat_sm_brand.color.set(p.brand);
        if (matByName.mat_sm_dark) matByName.mat_sm_dark.color.set(p.dark);
        if (matByName.mat_sm_metal) matByName.mat_sm_metal.color.set(p.trim);
        if (matByName.mat_sm_awning) matByName.mat_sm_awning.color.set(p.awning);
        if (matByName.mat_sm_glow) {
            matByName.mat_sm_glow.color.set(g);
            setDayEmissive(matByName.mat_sm_glow, g, 0.30);
            setNightEmissive(matByName.mat_sm_glow, g, 1.55);
        }
        if (matByName.mat_sm_interior) {
            setDayEmissive(matByName.mat_sm_interior, '#FFE4A8', 0.12);
            setNightEmissive(matByName.mat_sm_interior, '#FFE4A8', 0.85);
        }
    });

    // 1. Base Plinth & Sidewalk Apron
    const plinth = markNamedPart(makeMesh(
        'supermarket_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, smooth),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const entryRamp = makeMesh(
        'supermarket_entry_ramp',
        makeRoundedBox(5.6 * S, 0.22 * S, 1.1 * S, 0.05 * S, 1, smooth),
        matDark
    );
    entryRamp.position.set(0, 0.11 * S, L.plinthD * 0.5 + 0.42 * S);
    animGroup.add(entryRamp);

    const bollardGeo = makeRoundedBox(0.28 * S, 0.88 * S, 0.28 * S, 0.06 * S, 1, smooth);
    for (const [bx, bz, tag] of [
        [-0.36, 0.90, 'fl'], [0.36, 0.90, 'fr'],
        [-0.86, 0.86, 'ol'], [0.86, 0.86, 'or']
    ]) {
        const bol = makeMesh(`supermarket_bollard_${tag}`, bollardGeo, matMetal);
        placeOnPlinth(bol, plinth, { xRatio: bx, zRatio: bz, margin: 0.22 * S, embed: 0.03 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 2. Main Supermarket Hall, Stepped Wainscot & Roofline Fascia
    const hallBaseY = L.plinthH - 0.04 * S;
    const hall = markNamedPart(makeMesh(
        'supermarket_main_hall',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.16 * S, 2, smooth)),
        matWall
    ));
    hall.position.set(0, hallBaseY + L.hallH * 0.5, -0.35 * S);
    animGroup.add(hall);
    const hallFrontZ = hall.position.z + L.hallD * 0.5;
    const hallBackZ = hall.position.z - L.hallD * 0.5;
    const hallTopY = hallBaseY + L.hallH;

    const wainscot = makeMesh(
        'supermarket_wainscot_base',
        makeRoundedBox(L.hallW + 0.18 * S, L.wainscotH, L.hallD + 0.18 * S, 0.08 * S, 1, smooth),
        matDark
    );
    wainscot.position.set(0, hallBaseY + L.wainscotH * 0.5, hall.position.z);
    animGroup.add(wainscot);

    const fascia = markNamedPart(makeMesh(
        'supermarket_roof_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(L.fasciaW, L.fasciaH, L.fasciaD, 0.14 * S, 2, smooth)),
        matBrand
    ));
    fascia.position.set(0, hallTopY + L.fasciaH * 0.5 - 0.06 * S, hall.position.z);
    animGroup.add(fascia);
    const roofDeckY = fascia.position.y + L.fasciaH * 0.5;

    const fasciaBand = makeMesh(
        'supermarket_fascia_trim_band',
        makeRoundedBox(L.fasciaW + 0.16 * S, 0.22 * S, L.fasciaD + 0.16 * S, 0.05 * S, 1, smooth),
        matMetal
    );
    fasciaBand.position.set(0, fascia.position.y - L.fasciaH * 0.34, hall.position.z);
    animGroup.add(fasciaBand);

    // 3. Front Facade Pilasters, Recessed Entry Vestibule & Storefront Windows
    const pilGeo = makeRoundedBox(0.58 * S, L.hallH - 0.16 * S, 0.42 * S, 0.07 * S, 1, smooth);
    for (const [pi, px] of [[-7.1 * S], [-2.95 * S], [2.95 * S], [7.1 * S]].map((v, i) => [i + 1, v[0]])) {
        const pil = makeMesh(`supermarket_front_pilaster_${pi}`, pilGeo, matMetal);
        pil.position.set(px, hallBaseY + L.hallH * 0.5, hallFrontZ + 0.10 * S);
        animGroup.add(pil);
    }
    pilGeo.dispose();

    const vestibule = markNamedPart(makeMesh(
        'supermarket_entry_vestibule',
        makeRecessedPanel(L.entryW, L.entryH, L.entryD, 0.28 * S, 0.85 * S, 0.05 * S),
        matDark
    ));
    vestibule.position.set(0, hallBaseY + L.entryH * 0.5, hallFrontZ + 0.48 * S);
    animGroup.add(vestibule);

    const doorGeo = makeRoundedBox(1.52 * S, L.entryH - 0.62 * S, 0.09 * S, 0.03 * S, 1, smooth);
    const handleGeo = makeRoundedBox(0.08 * S, 0.82 * S, 0.12 * S, 0.02 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const door = makeMesh(`supermarket_sliding_door_${sx > 0 ? 'l' : 'r'}`, doorGeo, matGlass, false);
        door.position.set(sx * 0.82 * S, hallBaseY + (L.entryH - 0.42 * S) * 0.5, hallFrontZ + 0.58 * S);
        animGroup.add(door);

        const handle = makeMesh(`supermarket_door_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matSteel);
        handle.position.set(sx * 0.18 * S, hallBaseY + 1.35 * S, hallFrontZ + 0.68 * S);
        animGroup.add(handle);
    }
    doorGeo.dispose();
    handleGeo.dispose();

    const canopy = markNamedPart(makeMesh(
        'supermarket_entry_canopy',
        makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.08 * S, 2, smooth),
        matBrand
    ));
    canopy.position.set(0, hallBaseY + L.entryH + 0.26 * S, hallFrontZ + L.canopyD * 0.5 + 0.12 * S);
    animGroup.add(canopy);

    const canopyLight = makeMesh(
        'supermarket_canopy_light_strip',
        makeRoundedBox(L.canopyW - 0.6 * S, 0.08 * S, 0.26 * S, 0.02 * S, 1, smooth),
        matGlow,
        false
    );
    canopyLight.position.set(0, canopy.position.y - L.canopyH * 0.5 - 0.03 * S, canopy.position.z + L.canopyD * 0.28);
    animGroup.add(canopyLight);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `supermarket_canopy_rod_${sx > 0 ? 'l' : 'r'}`,
            [sx * 2.55 * S, canopy.position.y + 1.75 * S, hallFrontZ - 0.06 * S],
            [sx * 2.55 * S, canopy.position.y + 0.04 * S, canopy.position.z + L.canopyD * 0.34],
            0.055 * S,
            matSteel,
            { embed: 0.04 * S, parent: animGroup }
        );
    }

    // Left & Right Storefront Display Windows
    const winFrameGeo = makeRecessedPanel(3.45 * S, 3.35 * S, 0.44 * S, 0.22 * S, 0.24 * S, 0.04 * S);
    const winGlassGeo = makeRoundedBox(2.96 * S, 2.86 * S, 0.07 * S, 0.02 * S, 1, smooth);
    const shelfBackGeo = makeRoundedBox(2.65 * S, 2.1 * S, 0.16 * S, 0.04 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const wx = sx * 5.02 * S;
        const wy = hallBaseY + 3.05 * S;
        const wf = makeMesh(`supermarket_window_frame_${tag}`, winFrameGeo, matDark);
        wf.position.set(wx, wy, hallFrontZ + 0.14 * S);
        animGroup.add(wf);

        const wg = makeMesh(`supermarket_window_glass_${tag}`, winGlassGeo, matGlass, false);
        wg.position.set(wx, wy, hallFrontZ + 0.28 * S);
        animGroup.add(wg);

        const sb = makeMesh(`supermarket_window_display_${tag}`, shelfBackGeo, matInteriorGlow, false);
        sb.position.set(wx, wy - 0.20 * S, hallFrontZ + 0.18 * S);
        animGroup.add(sb);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    shelfBackGeo.dispose();

    // 4. 512px Illuminated Main Facade Signboard
    const signBoard = markNamedPart(makeMesh(
        'supermarket_main_signboard',
        makeRoundedBox(8.6 * S, 1.55 * S, 0.36 * S, 0.08 * S, 2, smooth),
        matDark
    ));
    signBoard.position.set(0, fascia.position.y + 0.18 * S, hall.position.z + L.fasciaD * 0.5 + 0.14 * S);
    animGroup.add(signBoard);

    const matMainSign = makeCanvasDecal('mat_sm_main_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2530';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brand;
        ctx2d.fillRect(26, 26, 86, h - 52);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(69, h * 0.5, 24, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SUPERMARKET', w * 0.58, h * 0.44, w - 150);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('FRESH GROCERIES  •  OPEN 24H', w * 0.58, h * 0.76, w - 160);
    }, {
        width: 512, height: 160,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('supermarket_main_sign_decal', signBoard, matMainSign, [8.2 * S, 1.32 * S], {
        face: '+z', surfaceOffset: 0.02 * S, parent: animGroup
    });

    // 5. Side Facades (Clerestory Windows & Accent Stripes)
    const sideWinGeo = makeRecessedPanel(0.42 * S, 1.85 * S, 5.8 * S, 0.22 * S, 0.22 * S, 0.04 * S, { upAxis: '+x' });
    const sideWinGeoNeg = makeRecessedPanel(0.42 * S, 1.85 * S, 5.8 * S, 0.22 * S, 0.22 * S, 0.04 * S, { upAxis: '-x' });
    const sideGlassGeo = makeRoundedBox(0.08 * S, 1.36 * S, 5.25 * S, 0.02 * S, 1, smooth);
    const sideStripeGeo = makeRoundedBox(0.16 * S, 0.36 * S, L.hallD - 0.8 * S, 0.04 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sw = makeMesh(`supermarket_side_clerestory_${tag}`, sx > 0 ? sideWinGeo : sideWinGeoNeg, matDark);
        sw.position.set(sx * (L.hallW * 0.5 + 0.12 * S), hallBaseY + 5.7 * S, hall.position.z);
        animGroup.add(sw);

        const sg = makeMesh(`supermarket_side_glass_${tag}`, sideGlassGeo, matGlass, false);
        sg.position.set(sx * (L.hallW * 0.5 + 0.26 * S), hallBaseY + 5.7 * S, hall.position.z);
        animGroup.add(sg);

        const st = makeMesh(`supermarket_side_stripe_${tag}`, sideStripeGeo, matBrand);
        st.position.set(sx * (L.hallW * 0.5 + 0.06 * S), hallBaseY + 3.85 * S, hall.position.z);
        animGroup.add(st);
    }
    sideWinGeo.dispose();
    sideWinGeoNeg.dispose();
    sideGlassGeo.dispose();
    sideStripeGeo.dispose();

    // 6. Rear Loading Dock & Service Bay (back_34 Polish)
    const dockPlat = markNamedPart(makeMesh(
        'supermarket_loading_dock_platform',
        makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.08 * S, 2, smooth),
        matPlinth
    ));
    dockPlat.position.set(-2.2 * S, hallBaseY + L.dockH * 0.5, hallBackZ - L.dockD * 0.5 + 0.08 * S);
    animGroup.add(dockPlat);

    const bumperGeo = makeRoundedBox(0.32 * S, 0.42 * S, 0.22 * S, 0.04 * S, 1, smooth);
    for (const bx of [-3.6 * S, -0.8 * S]) {
        const bmp = makeMesh(`supermarket_dock_bumper_${bx < -2 * S ? 'r' : 'l'}`, bumperGeo, matDark);
        bmp.position.set(bx, hallBaseY + L.dockH - 0.22 * S, hallBackZ - L.dockD - 0.04 * S);
        animGroup.add(bmp);
    }
    bumperGeo.dispose();

    const loadingBay = makeMesh(
        'supermarket_loading_bay_frame',
        makeRecessedPanel(3.8 * S, 3.4 * S, 0.48 * S, 0.24 * S, 0.26 * S, 0.04 * S, { upAxis: '-z' }),
        matDark
    );
    loadingBay.position.set(-2.2 * S, hallBaseY + L.dockH + 1.68 * S, hallBackZ - 0.14 * S);
    animGroup.add(loadingBay);

    const shutter = makeMesh(
        'supermarket_loading_shutter',
        makeRoundedBox(3.25 * S, 2.85 * S, 0.12 * S, 0.03 * S, 1, smooth),
        matSteel
    );
    shutter.position.set(-2.2 * S, hallBaseY + L.dockH + 1.66 * S, hallBackZ - 0.24 * S);
    animGroup.add(shutter);

    const dockCanopy = makeMesh(
        'supermarket_dock_canopy',
        makeRoundedBox(4.8 * S, 0.26 * S, 1.85 * S, 0.06 * S, 1, smooth),
        matMetal
    );
    dockCanopy.position.set(-2.2 * S, hallBaseY + L.dockH + 3.65 * S, hallBackZ - 0.85 * S);
    animGroup.add(dockCanopy);

    const serviceDoor = makeMesh(
        'supermarket_rear_service_door',
        makeRecessedPanel(1.35 * S, 2.35 * S, 0.36 * S, 0.14 * S, 0.20 * S, 0.03 * S, { upAxis: '-z' }),
        matDark
    );
    serviceDoor.position.set(3.8 * S, hallBaseY + 1.18 * S, hallBackZ - 0.10 * S);
    animGroup.add(serviceDoor);

    const utilityBox = makeMesh(
        'supermarket_rear_utility_box',
        makeRoundedBox(1.15 * S, 1.45 * S, 0.42 * S, 0.06 * S, 1, smooth),
        matSteel
    );
    utilityBox.position.set(5.6 * S, hallBaseY + 1.65 * S, hallBackZ - 0.18 * S);
    animGroup.add(utilityBox);

    // 7. Rooftop Skylight Atrium, HVAC Units & Parapet Rails (top_down Polish)
    const atriumBase = markNamedPart(makeMesh(
        'supermarket_roof_atrium_base',
        makeRoundedBox(L.atriumW, L.atriumH * 0.55, L.atriumD, 0.12 * S, 2, smooth),
        matWall
    ));
    atriumBase.position.set(1.4 * S, roofDeckY + L.atriumH * 0.275 - 0.06 * S, hall.position.z - 0.2 * S);
    animGroup.add(atriumBase);

    const atriumGlass = makeMesh(
        'supermarket_roof_skylight_glass',
        makeRoundedBox(L.atriumW - 0.55 * S, L.atriumH * 0.45, L.atriumD - 0.55 * S, 0.10 * S, 2, smooth, 0.82),
        matGlass,
        false
    );
    atriumGlass.position.set(atriumBase.position.x, roofDeckY + L.atriumH * 0.72, atriumBase.position.z);
    animGroup.add(atriumGlass);

    const ribGeo = makeRoundedBox(0.24 * S, L.atriumH * 0.52, L.atriumD - 0.35 * S, 0.04 * S, 1, smooth);
    for (const [ri, rx] of [-2.6 * S, 0, 2.6 * S].map((v, i) => [i + 1, v])) {
        const rib = makeMesh(`supermarket_skylight_rib_${ri}`, ribGeo, matMetal);
        rib.position.set(atriumBase.position.x + rx, roofDeckY + L.atriumH * 0.74, atriumBase.position.z);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const hvacGeo = makeRoundedBox(2.2 * S, 1.15 * S, 1.75 * S, 0.10 * S, 2, smooth);
    const fanGeo = new THREE.CylinderGeometry(0.55 * S, 0.55 * S, 0.18 * S, 12);
    for (const [hi, hx, hz] of [[1, -4.4 * S, -3.1 * S], [2, 5.4 * S, -3.2 * S]]) {
        const hvac = makeMesh(`supermarket_roof_hvac_${hi}`, hvacGeo, matSteel);
        hvac.position.set(hx, roofDeckY + 0.54 * S, hz);
        animGroup.add(hvac);

        const fan = makeMesh(`supermarket_roof_hvac_fan_${hi}`, fanGeo, matDark);
        fan.position.set(hx, roofDeckY + 1.16 * S, hz);
        animGroup.add(fan);
    }
    hvacGeo.dispose();
    fanGeo.dispose();

    const railFBGeo = makeRoundedBox(L.fasciaW - 0.4 * S, 0.24 * S, 0.28 * S, 0.04 * S, 1, smooth);
    const railLRGeo = makeRoundedBox(0.28 * S, 0.24 * S, L.fasciaD - 1.0 * S, 0.04 * S, 1, smooth);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`supermarket_parapet_rail_${sz > 0 ? 'f' : 'b'}`, railFBGeo, matDark);
        rail.position.set(0, roofDeckY + 0.10 * S, hall.position.z + sz * (L.fasciaD * 0.5 - 0.18 * S));
        animGroup.add(rail);
    }
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`supermarket_parapet_rail_${sx > 0 ? 'l' : 'r'}`, railLRGeo, matDark);
        rail.position.set(sx * (L.fasciaW * 0.5 - 0.18 * S), roofDeckY + 0.10 * S, hall.position.z);
        animGroup.add(rail);
    }
    railFBGeo.dispose();
    railLRGeo.dispose();

    // 8. Optional Exterior Cart Corral, Produce Stand & Striped Awnings (Structure Knob 1)
    if (L.hasCartCorralAndAwnings) {
        const awnGeo = makeRoundedBox(3.75 * S, 0.16 * S, 1.35 * S, 0.04 * S, 1, smooth);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const wx = sx * 5.02 * S;
            const awn = makeMesh(`supermarket_storefront_awning_${tag}`, awnGeo, matAwning);
            awn.position.set(wx, hallBaseY + 4.95 * S, hallFrontZ + 0.68 * S);
            awn.rotation.x = 0.26;
            animGroup.add(awn);

            for (const bx of [-1.45 * S, 1.45 * S]) {
                makeStrutBetween(
                    `supermarket_awning_brace_${tag}_${bx > 0 ? 'a' : 'b'}`,
                    [wx + bx, hallBaseY + 4.25 * S, hallFrontZ - 0.04 * S],
                    [wx + bx, hallBaseY + 4.82 * S, hallFrontZ + 1.08 * S],
                    0.04 * S,
                    matSteel,
                    { embed: 0.03 * S, parent: animGroup }
                );
            }
        }
        awnGeo.dispose();

        // Right-side Shopping Cart Corral
        const corralBase = makeMesh(
            'supermarket_cart_corral_pad',
            makeRoundedBox(2.45 * S, 0.12 * S, 1.75 * S, 0.03 * S, 1, smooth),
            matDark
        );
        placeOnPlinth(corralBase, plinth, { xRatio: 0.76, zRatio: 0.62, margin: 0.25 * S, embed: 0.02 * S });
        animGroup.add(corralBase);

        const railPostGeo = makeRoundedBox(0.08 * S, 0.92 * S, 1.55 * S, 0.02 * S, 1, smooth);
        for (const sx of [-1, 1]) {
            const cr = makeMesh(`supermarket_corral_rail_${sx > 0 ? 'l' : 'r'}`, railPostGeo, matSteel);
            cr.position.set(corralBase.position.x + sx * 1.12 * S, corralBase.position.y + 0.48 * S, corralBase.position.z);
            animGroup.add(cr);
        }
        railPostGeo.dispose();

        const cartBasketGeo = makeRoundedBox(0.68 * S, 0.56 * S, 0.92 * S, 0.06 * S, 1, smooth, 1.12);
        const cartHandleGeo = makeRoundedBox(0.66 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, smooth);
        for (const [ci, cx] of [[1, -0.45 * S], [2, 0.45 * S]]) {
            const cart = makeMesh(`supermarket_shopping_cart_${ci}`, cartBasketGeo, matSteel);
            cart.position.set(corralBase.position.x + cx, corralBase.position.y + 0.52 * S, corralBase.position.z);
            animGroup.add(cart);

            const ch = makeMesh(`supermarket_cart_handle_${ci}`, cartHandleGeo, matBrand);
            ch.position.set(cart.position.x, cart.position.y + 0.36 * S, cart.position.z + 0.42 * S);
            animGroup.add(ch);
        }
        cartBasketGeo.dispose();
        cartHandleGeo.dispose();

        // Left-side Fresh Produce Stand
        const standBase = makeMesh(
            'supermarket_produce_stand',
            makeRoundedBox(2.55 * S, 0.72 * S, 1.15 * S, 0.06 * S, 1, smooth),
            matWood
        );
        placeOnPlinth(standBase, plinth, { xRatio: -0.74, zRatio: 0.62, margin: 0.25 * S, embed: 0.03 * S });
        animGroup.add(standBase);

        const crateGeo = makeRoundedBox(0.72 * S, 0.32 * S, 0.84 * S, 0.04 * S, 1, smooth);
        const fruitGeo = new THREE.SphereGeometry(0.26 * S, 8, 6);
        for (const [pi, ox, fMat] of [
            [1, -0.78 * S, matBrand],
            [2, 0, matGlow],
            [3, 0.78 * S, matAwning]
        ]) {
            const cr = makeMesh(`supermarket_produce_crate_${pi}`, crateGeo, matWood);
            cr.position.set(standBase.position.x + ox, standBase.position.y + 0.48 * S, standBase.position.z);
            cr.rotation.x = 0.18;
            animGroup.add(cr);

            const fr = makeMesh(`supermarket_produce_mound_${pi}`, fruitGeo, fMat, false);
            fr.scale.set(1.15, 0.65, 1.15);
            fr.position.set(cr.position.x, cr.position.y + 0.14 * S, cr.position.z);
            animGroup.add(fr);
        }
        crateGeo.dispose();
        fruitGeo.dispose();
    }

    // 9. Optional Asymmetric Landmark Signage Pylon Tower (Structure Knob 2)
    let roofMountY = roofDeckY + L.atriumH + 0.35 * S;
    let towerShaft = null;
    if (L.hasRooftopSignTower) {
        const towerBaseY = roofDeckY - 0.18 * S;
        const towerCollar = makeMesh(
            'supermarket_tower_collar',
            makeRoundedBox(L.towerW + 0.75 * S, 0.95 * S, L.towerD + 0.75 * S, 0.10 * S, 2, smooth),
            matDark
        );
        towerCollar.position.set(L.towerX, towerBaseY + 0.45 * S, L.towerZ);
        animGroup.add(towerCollar);

        towerShaft = markNamedPart(makeMesh(
            'supermarket_sign_tower_shaft',
            bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.14 * S, 2, smooth, 0.78)),
            matWall
        ));
        towerShaft.position.set(L.towerX, towerBaseY + L.towerH * 0.5, L.towerZ);
        animGroup.add(towerShaft);

        const bandGeo = makeRoundedBox(1, 0.28 * S, 1, 0.05 * S, 1, smooth);
        for (let bi = 1; bi <= 3; bi++) {
            const t = bi / 4;
            const taperScale = 1 - 0.22 * t;
            const band = makeMesh(`supermarket_tower_band_${bi}`, bandGeo, matMetal);
            band.scale.set(L.towerW * taperScale + 0.24 * S, 1, L.towerD * taperScale + 0.24 * S);
            band.position.set(L.towerX, towerBaseY + L.towerH * t, L.towerZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        const towerTopY = towerBaseY + L.towerH;
        const signCube = markNamedPart(makeMesh(
            'supermarket_tower_sign_cube',
            makeRoundedBox(L.towerW * 1.18, 2.35 * S, L.towerD * 1.18, 0.12 * S, 2, smooth),
            matBrand
        ));
        signCube.position.set(L.towerX, towerTopY - 1.45 * S, L.towerZ);
        animGroup.add(signCube);

        const matTowerSign = makeCanvasDecal('mat_sm_tower_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.brand;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#FFFFFF';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(16, 16, w - 32, h - 32);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 88px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MART', w * 0.5, h * 0.42, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.fillText('24H', w * 0.5, h * 0.76, w - 72);
        }, {
            width: 512, height: 320,
            dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.45
        });
        mountSurfaceDecal('supermarket_tower_sign_front', signCube, matTowerSign, [L.towerW * 1.02, 2.02 * S], {
            face: '+z', surfaceOffset: 0.02 * S, parent: animGroup
        });
        mountSurfaceDecal('supermarket_tower_sign_side', signCube, matTowerSign, [L.towerD * 1.02, 2.02 * S], {
            face: '-x', surfaceOffset: 0.02 * S, parent: animGroup
        });

        const crownCap = makeMesh(
            'supermarket_tower_crown',
            makeRoundedBox(L.towerW * 0.86, 0.65 * S, L.towerD * 0.86, 0.08 * S, 1, smooth),
            matDark
        );
        crownCap.position.set(L.towerX, towerTopY + 0.28 * S, L.towerZ);
        animGroup.add(crownCap);

        const spireMast = makeMesh(
            'supermarket_tower_mast',
            new THREE.CylinderGeometry(0.11 * S, 0.20 * S, 1.95 * S, 10),
            matSteel
        );
        spireMast.position.set(L.towerX, towerTopY + 1.45 * S, L.towerZ);
        animGroup.add(spireMast);

        const beacon = makeMesh(
            'supermarket_aviation_beacon',
            new THREE.SphereGeometry(0.28 * S, 10, 8),
            matGlow,
            false
        );
        beacon.position.set(L.towerX, towerTopY + 2.52 * S, L.towerZ);
        animGroup.add(beacon);

        makeStrutBetween(
            'supermarket_tower_brace_east',
            [L.towerX + L.towerW * 0.42, towerBaseY + 3.4 * S, L.towerZ],
            [L.towerX + L.towerW * 0.42 + 1.85 * S, roofDeckY - 0.04 * S, L.towerZ],
            0.12 * S,
            matSteel,
            { embed: 0.06 * S, parent: animGroup }
        );
        makeStrutBetween(
            'supermarket_tower_brace_south',
            [L.towerX, towerBaseY + 3.4 * S, L.towerZ - L.towerD * 0.42],
            [L.towerX, roofDeckY - 0.04 * S, L.towerZ - L.towerD * 0.42 - 1.85 * S],
            0.12 * S,
            matSteel,
            { embed: 0.06 * S, parent: animGroup }
        );

        roofMountY = towerTopY + 2.9 * S;
    }

    // 10. Standard Building Sockets & Analytical Architecture Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, hallFrontZ + 1.35 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.hasRooftopSignTower ? L.towerX : atriumBase.position.x, roofMountY, L.hasRooftopSignTower ? L.towerZ : atriumBase.position.z], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, hallBaseY + 5.6 * S, hallFrontZ + 0.35 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth], { name: 'col_supermarket_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hall, fascia, atriumBase], { name: 'col_supermarket_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerShaft) {
        addAutoCollider([towerShaft], { name: 'col_supermarket_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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