// Asset: city_apartment_building | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 24-34m Urban Residential Tower
// Stylized vinyl_chibi masonry apartment building with recessed lobby, corner cafe, balconies & rooftop water tower.

export const meta = {
    id: 'city_apartment_building',
    name: 'City Apartment Building',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['apartment', 'building', 'residential', 'city', 'urban', 'architecture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_cream', options: ['terracotta_cream', 'slate_teal', 'ochre_brick'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'proportion', default: 6, min: 5, max: 7, step: 1 },
        hasBalconiesAndWaterTower: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.05, step: 0.01 }
    },
    presets: {
        default_hero: {
            label: 'Terrace Residence',
            values: { colorway: 'terracotta_cream', accentColor: '', floors: 6, hasBalconiesAndWaterTower: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Walk-Up',
            values: { colorway: 'ochre_brick', accentColor: '', floors: 5, hasBalconiesAndWaterTower: false, nightMode: false, scale: 0.95 }
        },
        grand_max: {
            label: 'Grand Midtown Tower',
            values: { colorway: 'terracotta_cream', accentColor: '', floors: 7, hasBalconiesAndWaterTower: true, nightMode: false, scale: 1.02 }
        },
        night_or_state: {
            label: 'Evening Lit Apartments',
            values: { colorway: 'slate_teal', accentColor: '#FF9E2C', floors: 5, hasBalconiesAndWaterTower: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Modern Flush Block',
            values: { colorway: 'slate_teal', accentColor: '#00E5FF', floors: 6, hasBalconiesAndWaterTower: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['city_asphalt_avenue', 'city_corner_bakery', 'city_street_kiosk', 'city_metro_bus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_cream', 'slate_teal', 'ochre_brick'], 'terracotta_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 5, 7, 6);
    const hasBalconiesAndWaterTower = options.hasBalconiesAndWaterTower !== undefined ? Boolean(options.hasBalconiesAndWaterTower) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.05, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, hasBalconiesAndWaterTower, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_cream: {
            wall: '#C86D51', trim: '#EFE5D4', podium: '#5A616E', sidewalk: '#7A828E',
            awning: '#2F6FD6', metal: '#3A414A', brass: '#D4A24C', wood: '#8B5A34',
            glass: '#283A4E', glow: '#FF9E2C', foliage: '#56A846'
        },
        slate_teal: {
            wall: '#526A7A', trim: '#E6ECEF', podium: '#3A424D', sidewalk: '#6F7782',
            awning: '#C93B4B', metal: '#2E343D', brass: '#C7A15A', wood: '#6E4726',
            glass: '#223544', glow: '#FFBE42', foliage: '#3B8C5A'
        },
        ochre_brick: {
            wall: '#C48A47', trim: '#F2E7D3', podium: '#59504A', sidewalk: '#78736E',
            awning: '#3B8C5A', metal: '#383B40', brass: '#D4A24C', wood: '#7C4F2B',
            glass: '#2C3846', glow: '#FF9E2C', foliage: '#56A846'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_cream;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = clamp(roleProfile.smoothness, 2.3, 2.6, 2.45);

    const floorH = 3.35 * S;
    const L = strictLayout({
        S,
        floors,
        wallTaper: 0.96,
        plinthW: 11.4 * S, plinthH: 0.50 * S, plinthD: 9.4 * S,
        podiumW: 9.6 * S, podiumH: 4.4 * S, podiumD: 7.6 * S,
        towerW: 8.8 * S, towerD: 6.8 * S, floorH, towerH: floors * floorH,
        parapetH: 0.90 * S, parapetT: 0.36 * S,
        lobbyX: -1.35 * S, shopX: 2.35 * S,
        rTank: 1.05 * S, rBeacon: 0.20 * S, rPost: 0.08 * S
    });

    const matSidewalk = makeMat('mat_apt_sidewalk', 'stone_mineral', { color: pal.sidewalk, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matPodium = makeMat('mat_apt_podium', 'stone_mineral', { color: pal.podium, roughness: 0.86, metalness: 0.03, weathering: 'subtle' });
    const matWall = makeMat('mat_apt_wall', 'primary_surface', { color: pal.wall, roughness: 0.82, metalness: 0.02, microKind: 'stone', weathering: 'subtle' });
    const matTrim = makeMat('mat_apt_trim', 'secondary_trim', { color: pal.trim, roughness: 0.76, metalness: 0.02 });
    const matRoofDeck = makeMat('mat_apt_roof_deck', 'stone_mineral', { color: '#4A505A', roughness: 0.90, metalness: 0.02 });
    const matMetal = makeMat('mat_apt_metal', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_apt_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_apt_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matAwning = makeMat('mat_apt_awning', 'cloth_accent', { color: pal.awning, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matFoliage = makeMat('mat_apt_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.84, metalness: 0.02 });
    const matGlass = makeMat('mat_apt_glass', 'glass_clear', { color: pal.glass, roughness: 0.12, metalness: 0.34, hdrMetalness: 0.55 });
    const matWinLit = makeMat('mat_apt_win_lit', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_apt_beacon', 'emissive_core', {
        color: '#FF3B4E', roughness: 0.14, metalness: 0.08,
        emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.30,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_apt_wall) matByName.mat_apt_wall.color.set(p.wall);
        if (matByName.mat_apt_trim) matByName.mat_apt_trim.color.set(p.trim);
        if (matByName.mat_apt_podium) matByName.mat_apt_podium.color.set(p.podium);
        if (matByName.mat_apt_awning) matByName.mat_apt_awning.color.set(p.awning);
        if (matByName.mat_apt_foliage) matByName.mat_apt_foliage.color.set(p.foliage);
        if (matByName.mat_apt_win_lit) {
            matByName.mat_apt_win_lit.color.set(g);
            setDayEmissive(matByName.mat_apt_win_lit, g, 0.18);
            setNightEmissive(matByName.mat_apt_win_lit, g, 1.45);
        }
    });

    // 1. Stepped Sidewalk Plinth
    const curbStep = makeMesh('apt_curb_step', makeRoundedBox(L.plinthW + 0.48 * S, 0.22 * S, L.plinthD + 0.48 * S, 0.08 * S, 1, smooth), matPodium);
    curbStep.position.set(0, 0.11 * S, 0);
    animGroup.add(curbStep);

    const plinth = markNamedPart(makeMesh('apt_sidewalk_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, smooth), matSidewalk));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Ground-Floor Retail & Lobby Podium
    const podiumBaseY = L.plinthH - 0.03 * S;
    const podium = markNamedPart(makeMesh('apt_ground_podium', makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.12 * S, 2, smooth), matPodium));
    podium.position.set(0, podiumBaseY + L.podiumH * 0.5, 0);
    animGroup.add(podium);

    const podiumTopY = podiumBaseY + L.podiumH;
    const beltCornice = markNamedPart(makeMesh('apt_belt_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW + 0.42 * S, 0.40 * S, L.podiumD + 0.42 * S, 0.07 * S, 2, smooth)), matTrim));
    beltCornice.position.set(0, podiumTopY - 0.12 * S, 0);
    animGroup.add(beltCornice);

    const pilGeo = makeRoundedBox(0.56 * S, L.podiumH - 0.26 * S, 0.56 * S, 0.06 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`apt_podium_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matTrim);
            pil.position.set(sx * (L.podiumW * 0.475), podiumBaseY + L.podiumH * 0.5 - 0.05 * S, sz * (L.podiumD * 0.475));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // Recessed Main Lobby Portal (+Z)
    const lobbyPortal = markNamedPart(makeMesh('apt_lobby_portal', makeRecessedPanel(2.85 * S, 3.25 * S, 0.64 * S, 0.28 * S, 0.46 * S, 0.04 * S), matTrim));
    lobbyPortal.position.set(L.lobbyX, podiumBaseY + 1.62 * S, L.podiumD * 0.5 + 0.04 * S);
    animGroup.add(lobbyPortal);

    const lobbyGlass = makeMesh('apt_lobby_glass', new THREE.BoxGeometry(2.18 * S, 2.60 * S, 0.08 * S), matWinLit, false);
    lobbyGlass.position.set(L.lobbyX, podiumBaseY + 1.60 * S, L.podiumD * 0.5 + 0.02 * S);
    animGroup.add(lobbyGlass);

    const lobbyMullion = makeMesh('apt_lobby_door_mullion', makeRoundedBox(0.14 * S, 2.66 * S, 0.14 * S, 0.02 * S, 1, smooth), matBrass);
    lobbyMullion.position.set(L.lobbyX, podiumBaseY + 1.60 * S, L.podiumD * 0.5 + 0.08 * S);
    animGroup.add(lobbyMullion);

    const canopy = markNamedPart(makeMesh('apt_lobby_canopy', bakeConvexEdgeHighlight(makeRoundedBox(3.55 * S, 0.26 * S, 1.45 * S, 0.05 * S, 2, smooth)), matMetal));
    canopy.position.set(L.lobbyX, podiumBaseY + 3.48 * S, L.podiumD * 0.5 + 0.68 * S);
    animGroup.add(canopy);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`apt_canopy_rod_${sgn > 0 ? 'l' : 'r'}`,
            [L.lobbyX + sgn * 1.42 * S, podiumBaseY + 4.10 * S, L.podiumD * 0.5],
            [L.lobbyX + sgn * 1.42 * S, podiumBaseY + 3.55 * S, L.podiumD * 0.5 + 1.24 * S],
            0.036 * S, matBrass, { parent: animGroup, embed: 0.04 * S }
        );
    }

    const matSign = makeCanvasDecal('mat_apt_marquee', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('THE TERRACE · 408', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.28, metalness: 0.25, dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('apt_marquee_sign', canopy, matSign, [3.10 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.015 * S, parent: animGroup });

    // Ground-Floor Corner Cafe Shopfront (+Z right)
    const shopFrame = markNamedPart(makeMesh('apt_cafe_window_frame', makeRecessedPanel(2.75 * S, 2.45 * S, 0.44 * S, 0.22 * S, 0.28 * S, 0.03 * S), matWood));
    shopFrame.position.set(L.shopX, podiumBaseY + 1.65 * S, L.podiumD * 0.5 + 0.04 * S);
    animGroup.add(shopFrame);

    const shopGlass = makeMesh('apt_cafe_glass', new THREE.BoxGeometry(2.22 * S, 1.94 * S, 0.08 * S), matWinLit, false);
    shopGlass.position.set(L.shopX, podiumBaseY + 1.65 * S, L.podiumD * 0.5 + 0.02 * S);
    animGroup.add(shopGlass);

    const cafeAwning = markNamedPart(makeMesh('apt_cafe_awning', makeRoundedBox(3.05 * S, 0.18 * S, 1.15 * S, 0.05 * S, 2, smooth), matAwning));
    cafeAwning.position.set(L.shopX, podiumBaseY + 3.12 * S, L.podiumD * 0.5 + 0.52 * S);
    cafeAwning.rotation.x = 0.34;
    animGroup.add(cafeAwning);

    // Back Service Entrance & Utility Box (-Z)
    const backDoor = makeMesh('apt_back_service_door', makeRecessedPanel(1.55 * S, 2.55 * S, 0.42 * S, 0.18 * S, 0.26 * S, 0.03 * S), matMetal);
    backDoor.position.set(-1.6 * S, podiumBaseY + 1.28 * S, -L.podiumD * 0.5 - 0.04 * S);
    backDoor.rotation.y = Math.PI;
    animGroup.add(backDoor);

    const utilBox = makeMesh('apt_utility_box', makeRoundedBox(1.15 * S, 1.45 * S, 0.38 * S, 0.05 * S, 1, smooth), matMetal);
    utilBox.position.set(1.85 * S, podiumBaseY + 1.25 * S, -L.podiumD * 0.5 - 0.14 * S);
    animGroup.add(utilBox);

    // 3. Main Residential Tower Shaft
    const towerBaseY = podiumTopY - 0.04 * S;
    const towerShaft = markNamedPart(makeMesh('apt_tower_shaft', makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.16 * S, 2, smooth, L.wallTaper), matWall));
    towerShaft.position.set(0, towerBaseY + L.towerH * 0.5, 0);
    animGroup.add(towerShaft);

    const towerTopY = towerBaseY + L.towerH;
    const topW = L.towerW * L.wallTaper;
    const topD = L.towerD * L.wallTaper;

    // Back Stairwell Vertical Spine (-Z)
    const stairSpine = makeMesh('apt_back_stair_spine', makeRoundedBox(1.55 * S, L.towerH - 0.30 * S, 0.42 * S, 0.06 * S, 1, smooth, L.wallTaper), matTrim);
    stairSpine.position.set(0, towerBaseY + L.towerH * 0.5, -L.towerD * 0.5 * 0.98 - 0.08 * S);
    animGroup.add(stairSpine);

    // Floor Windows & Stringcourses across all 4 facades
    const winFrameGeo = makeRoundedBox(1.56 * S, 1.88 * S, 0.24 * S, 0.04 * S, 1, smooth);
    const winSillGeo = makeRoundedBox(1.76 * S, 0.18 * S, 0.36 * S, 0.03 * S, 1, smooth);
    const winPaneGeo = new THREE.BoxGeometry(1.26 * S, 1.56 * S, 0.06 * S);
    const balSlabGeo = makeRoundedBox(2.05 * S, 0.22 * S, 1.05 * S, 0.05 * S, 1, smooth);
    const balRailGeo = makeRoundedBox(1.96 * S, 0.08 * S, 0.08 * S, 0.02 * S, 1, smooth);
    const balSideRailGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.96 * S, 0.02 * S, 1, smooth);
    const boxGeo = makeRoundedBox(0.95 * S, 0.26 * S, 0.26 * S, 0.03 * S, 1, smooth);
    const plantBlobGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.8, scaleY: 0.8, scaleZ: 0.9 });

    const frontBays = [-2.68 * S, 0, 2.68 * S];
    const sideBays = [-1.62 * S, 1.62 * S];
    const backBays = [-2.55 * S, 2.55 * S];

    for (let f = 0; f < L.floors; f++) {
        const wy = towerBaseY + (f + 0.54) * L.floorH;
        const fracY = (wy - towerBaseY) / L.towerH;
        const taperAtY = 1 - (1 - L.wallTaper) * fracY;
        const halfWZ = L.towerD * 0.5 * taperAtY;
        const halfWX = L.towerW * 0.5 * taperAtY;

        if (f > 0 && f % 2 === 0) {
            const bandW = L.towerW * taperAtY + 0.24 * S;
            const bandD = L.towerD * taperAtY + 0.24 * S;
            const band = makeMesh(`apt_stringcourse_f${f}`, makeRoundedBox(bandW, 0.22 * S, bandD, 0.04 * S, 1, smooth), matTrim);
            band.position.set(0, towerBaseY + f * L.floorH, 0);
            animGroup.add(band);
        }

        // Front (+Z) windows & optional balconies
        for (let bi = 0; bi < frontBays.length; bi++) {
            const bx = frontBays[bi] * taperAtY;
            const isLit = ((f + bi) % 3 === 0);
            const wf = makeMesh(`apt_win_f${f}_front_${bi}`, winFrameGeo, matTrim);
            wf.position.set(bx, wy, halfWZ + 0.02 * S);
            const wp = makeMesh(`apt_pane_f${f}_front_${bi}`, winPaneGeo, isLit ? matWinLit : matGlass, false);
            wp.position.set(bx, wy, halfWZ + 0.12 * S);
            const ws = makeMesh(`apt_sill_f${f}_front_${bi}`, winSillGeo, matTrim);
            ws.position.set(bx, wy - 0.94 * S, halfWZ + 0.08 * S);
            animGroup.add(wf, wp, ws);

            if (hasBalconiesAndWaterTower && (bi === 0 || bi === 2) && f % 2 === 1) {
                const slabY = wy - 1.06 * S;
                const slabZ = halfWZ + 0.44 * S;
                const slab = makeMesh(`apt_balcony_slab_f${f}_${bi}`, balSlabGeo, matTrim);
                slab.position.set(bx, slabY, slabZ);
                const railY = slabY + 0.88 * S;
                const railFront = makeMesh(`apt_balcony_rail_f${f}_${bi}`, balRailGeo, matMetal);
                railFront.position.set(bx, railY, slabZ + 0.44 * S);
                animGroup.add(slab, railFront);

                for (const sgn of [-1, 1]) {
                    const sRail = makeMesh(`apt_balcony_srail_f${f}_${bi}_${sgn > 0 ? 'l' : 'r'}`, balSideRailGeo, matMetal);
                    sRail.position.set(bx + sgn * 0.94 * S, railY, slabZ);
                    animGroup.add(sRail);
                    makeStrutBetween(`apt_balcony_post_f${f}_${bi}_${sgn > 0 ? 'l' : 'r'}`,
                        [bx + sgn * 0.94 * S, slabY + 0.06 * S, slabZ + 0.44 * S],
                        [bx + sgn * 0.94 * S, railY, slabZ + 0.44 * S],
                        0.032 * S, matMetal, { parent: animGroup, embed: 0.03 * S }
                    );
                }
                makeStrutBetween(`apt_balcony_midpost_f${f}_${bi}`,
                    [bx, slabY + 0.06 * S, slabZ + 0.44 * S],
                    [bx, railY, slabZ + 0.44 * S],
                    0.028 * S, matMetal, { parent: animGroup, embed: 0.03 * S }
                );
                if (bi === 0) {
                    const pBox = makeMesh(`apt_balcony_planter_f${f}`, boxGeo, matWood);
                    pBox.position.set(bx, slabY + 0.22 * S, slabZ + 0.26 * S);
                    const pLeaf = makeMesh(`apt_balcony_greens_f${f}`, plantBlobGeo, matFoliage);
                    pLeaf.position.set(bx, slabY + 0.40 * S, slabZ + 0.26 * S);
                    animGroup.add(pBox, pLeaf);
                }
            }
        }

        // Side (+X / -X) windows
        for (const sx of [-1, 1]) {
            for (let si = 0; si < sideBays.length; si++) {
                const bz = sideBays[si] * taperAtY;
                const isLit = ((f + si + (sx > 0 ? 1 : 0)) % 4 === 0);
                const ry = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
                const wf = makeMesh(`apt_win_f${f}_side_${sx > 0 ? 'l' : 'r'}_${si}`, winFrameGeo, matTrim);
                wf.position.set(sx * (halfWX + 0.02 * S), wy, bz);
                wf.rotation.y = ry;
                const wp = makeMesh(`apt_pane_f${f}_side_${sx > 0 ? 'l' : 'r'}_${si}`, winPaneGeo, isLit ? matWinLit : matGlass, false);
                wp.position.set(sx * (halfWX + 0.12 * S), wy, bz);
                wp.rotation.y = ry;
                const ws = makeMesh(`apt_sill_f${f}_side_${sx > 0 ? 'l' : 'r'}_${si}`, winSillGeo, matTrim);
                ws.position.set(sx * (halfWX + 0.08 * S), wy - 0.94 * S, bz);
                ws.rotation.y = ry;
                animGroup.add(wf, wp, ws);
            }
        }

        // Back (-Z) windows
        for (let bki = 0; bki < backBays.length; bki++) {
            const bx = backBays[bki] * taperAtY;
            const isLit = ((f + bki) % 3 === 1);
            const wf = makeMesh(`apt_win_f${f}_back_${bki}`, winFrameGeo, matTrim);
            wf.position.set(bx, wy, -(halfWZ + 0.02 * S));
            wf.rotation.y = Math.PI;
            const wp = makeMesh(`apt_pane_f${f}_back_${bki}`, winPaneGeo, isLit ? matWinLit : matGlass, false);
            wp.position.set(bx, wy, -(halfWZ + 0.12 * S));
            wp.rotation.y = Math.PI;
            const ws = makeMesh(`apt_sill_f${f}_back_${bki}`, winSillGeo, matTrim);
            ws.position.set(bx, wy - 0.94 * S, -(halfWZ + 0.08 * S));
            ws.rotation.y = Math.PI;
            animGroup.add(wf, wp, ws);
        }
    }
    winFrameGeo.dispose(); winSillGeo.dispose(); winPaneGeo.dispose();
    balSlabGeo.dispose(); balRailGeo.dispose(); balSideRailGeo.dispose();
    boxGeo.dispose(); plantBlobGeo.dispose();

    // 4. Roof Cornice, Parapets & Rooftop Structures
    const crownCornice = markNamedPart(makeMesh('apt_crown_cornice', bakeConvexEdgeHighlight(makeRoundedBox(topW + 0.56 * S, 0.44 * S, topD + 0.56 * S, 0.08 * S, 2, smooth)), matTrim));
    crownCornice.position.set(0, towerTopY + 0.12 * S, 0);
    animGroup.add(crownCornice);

    const roofDeckY = towerTopY + 0.30 * S;
    const roofDeck = makeMesh('apt_roof_deck', makeRoundedBox(topW - 0.30 * S, 0.18 * S, topD - 0.30 * S, 0.04 * S, 1, smooth), matRoofDeck);
    roofDeck.position.set(0, roofDeckY - 0.04 * S, 0);
    animGroup.add(roofDeck);

    const pFrontBackGeo = makeRoundedBox(topW + 0.12 * S, L.parapetH, L.parapetT, 0.06 * S, 1, smooth);
    const pSideGeo = makeRoundedBox(L.parapetT, L.parapetH, topD - L.parapetT * 2 + 0.06 * S, 0.06 * S, 1, smooth);
    for (const sz of [-1, 1]) {
        const pw = makeMesh(`apt_parapet_${sz > 0 ? 'f' : 'b'}`, pFrontBackGeo, matWall);
        pw.position.set(0, roofDeckY + L.parapetH * 0.5 - 0.02 * S, sz * (topD * 0.5 - L.parapetT * 0.5));
        animGroup.add(pw);
    }
    for (const sx of [-1, 1]) {
        const pw = makeMesh(`apt_parapet_${sx > 0 ? 'l' : 'r'}`, pSideGeo, matWall);
        pw.position.set(sx * (topW * 0.5 - L.parapetT * 0.5), roofDeckY + L.parapetH * 0.5 - 0.02 * S, 0);
        animGroup.add(pw);
    }
    pFrontBackGeo.dispose(); pSideGeo.dispose();

    // Stairhead Penthouse (always present for top-down & silhouette richness)
    const pentW = 2.75 * S, pentH = 2.15 * S, pentD = 2.45 * S;
    const pentX = 1.65 * S, pentZ = -0.85 * S;
    const penthouse = markNamedPart(makeMesh('apt_roof_penthouse', makeRoundedBox(pentW, pentH, pentD, 0.10 * S, 2, smooth), matTrim));
    penthouse.position.set(pentX, roofDeckY + pentH * 0.5 - 0.04 * S, pentZ);
    animGroup.add(penthouse);

    const pentCap = makeMesh('apt_penthouse_cap', makeRoundedBox(pentW + 0.28 * S, 0.22 * S, pentD + 0.28 * S, 0.05 * S, 1, smooth), matMetal);
    pentCap.position.set(pentX, roofDeckY + pentH + 0.04 * S, pentZ);
    animGroup.add(pentCap);

    const pentDoor = makeMesh('apt_penthouse_door', makeRecessedPanel(0.95 * S, 1.65 * S, 0.22 * S, 0.10 * S, 0.12 * S, 0.02 * S), matMetal);
    pentDoor.position.set(pentX, roofDeckY + 0.88 * S, pentZ + pentD * 0.5 + 0.02 * S);
    animGroup.add(pentDoor);

    let roofTopY = roofDeckY + pentH + 0.16 * S;

    if (hasBalconiesAndWaterTower) {
        // Iconic Asymmetric Rooftop Water Tower (-X, -Z)
        const wtX = -1.95 * S, wtZ = -0.65 * S;
        const wtDeckY = roofDeckY + 1.35 * S;
        const wtPlatform = makeMesh('apt_watertower_platform', makeRoundedBox(2.25 * S, 0.18 * S, 2.25 * S, 0.04 * S, 1, smooth), matMetal);
        wtPlatform.position.set(wtX, wtDeckY, wtZ);
        animGroup.add(wtPlatform);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(`apt_wt_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [wtX + sx * 0.92 * S, roofDeckY - 0.02 * S, wtZ + sz * 0.92 * S],
                    [wtX + sx * 0.72 * S, wtDeckY, wtZ + sz * 0.72 * S],
                    0.07 * S, matMetal, { parent: animGroup, embed: 0.04 * S }
                );
            }
        }

        const tankH = 1.85 * S;
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.96, 0], [L.rTank, 0.08 * S],
            [L.rTank, tankH - 0.08 * S], [L.rTank * 0.96, tankH], [0, tankH]
        ], 14);
        const tankMesh = markNamedPart(makeMesh('apt_watertower_tank', tankGeo, matWood));
        tankMesh.position.set(wtX, wtDeckY + 0.06 * S, wtZ);
        animGroup.add(tankMesh);
        tankGeo.dispose();

        const hoopGeo = new THREE.TorusGeometry(L.rTank + 0.025 * S, 0.032 * S, 6, 16);
        hoopGeo.rotateX(Math.PI * 0.5);
        for (const hy of [0.35 * S, 0.92 * S, 1.50 * S]) {
            const hoop = makeMesh(`apt_wt_hoop_${Math.round(hy * 100)}`, hoopGeo, matMetal);
            hoop.position.set(wtX, wtDeckY + 0.06 * S + hy, wtZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const coneGeo = makeLatheProfile([
            [0, 0], [L.rTank * 1.12, 0], [L.rTank * 1.08, 0.08 * S],
            [0.06 * S, 0.86 * S], [0, 0.88 * S]
        ], 14);
        const wtRoof = makeMesh('apt_watertower_cone', coneGeo, matMetal);
        wtRoof.position.set(wtX, wtDeckY + tankH + 0.04 * S, wtZ);
        animGroup.add(wtRoof);
        coneGeo.dispose();

        const wtTopY = wtDeckY + tankH + 0.92 * S;
        const wtBeacon = makeMesh('apt_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false);
        wtBeacon.position.set(wtX, wtTopY + L.rBeacon * 0.7, wtZ);
        animGroup.add(wtBeacon);
        roofTopY = Math.max(roofTopY, wtTopY + L.rBeacon * 1.8);

        // Twin Rooftop HVAC Units (+X, +Z)
        const hvacGeo = makeRoundedBox(1.25 * S, 0.78 * S, 0.95 * S, 0.06 * S, 1, smooth);
        for (const [hi, hx, hz] of [[1, 1.55 * S, 1.45 * S], [2, -0.35 * S, 1.55 * S]]) {
            const hvac = makeMesh(`apt_roof_hvac_${hi}`, hvacGeo, matMetal);
            hvac.position.set(hx, roofDeckY + 0.39 * S, hz);
            animGroup.add(hvac);
        }
        hvacGeo.dispose();
    } else {
        // Sleek Rooftop Skylight & Spire Beacon when water tower is off
        const skyBase = makeMesh('apt_roof_skylight_base', makeRoundedBox(2.40 * S, 0.42 * S, 1.90 * S, 0.06 * S, 1, smooth), matMetal);
        skyBase.position.set(-1.55 * S, roofDeckY + 0.20 * S, 0.65 * S);
        const skyGlass = makeMesh('apt_roof_skylight_glass', makeRoundedBox(2.05 * S, 0.24 * S, 1.55 * S, 0.06 * S, 1, smooth), matGlass, false);
        skyGlass.position.set(-1.55 * S, roofDeckY + 0.44 * S, 0.65 * S);
        animGroup.add(skyBase, skyGlass);

        makeStrutBetween('apt_roof_antenna_mast',
            [pentX, roofDeckY + pentH + 0.12 * S, pentZ],
            [pentX, roofDeckY + pentH + 1.55 * S, pentZ],
            0.05 * S, matMetal, { parent: animGroup, embed: 0.05 * S }
        );
        const mastBeacon = makeMesh('apt_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false);
        mastBeacon.position.set(pentX, roofDeckY + pentH + 1.68 * S, pentZ);
        animGroup.add(mastBeacon);
        roofTopY = Math.max(roofTopY, roofDeckY + pentH + 1.90 * S);
    }

    // 5. Ground-Level Streetscape Props (Clamped strictly onto Plinth)
    const potGeo = makeRoundedBox(0.68 * S, 0.54 * S, 0.68 * S, 0.06 * S, 1, smooth);
    const shrubGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.1, scaleY: 1.05, scaleZ: 1.1 });
    for (const [pi, xr] of [[1, -0.56], [2, 0.06]]) {
        const pot = makeMesh(`apt_planter_pot_${pi}`, potGeo, matTrim);
        placeOnPlinth(pot, plinth, { xRatio: xr, zRatio: 0.86, margin: 0.35 * S, embed: 0.03 * S });
        const shrub = makeMesh(`apt_planter_shrub_${pi}`, shrubGeo, matFoliage);
        shrub.position.set(pot.position.x, pot.position.y + 0.46 * S, pot.position.z);
        animGroup.add(pot, shrub);
    }
    potGeo.dispose(); shrubGeo.dispose();

    const lampBaseGeo = makeRoundedBox(0.36 * S, 0.44 * S, 0.36 * S, 0.05 * S, 1, smooth);
    const lampGlobeGeo = new THREE.SphereGeometry(0.24 * S, 10, 8);
    for (const [li, xr] of [[1, -0.88], [2, 0.88]]) {
        const lBase = makeMesh(`apt_streetlamp_base_${li}`, lampBaseGeo, matMetal);
        placeOnPlinth(lBase, plinth, { xRatio: xr, zRatio: 0.86, margin: 0.35 * S, embed: 0.03 * S });
        animGroup.add(lBase);
        const lx = lBase.position.x, lz = lBase.position.z, ly = lBase.position.y + 0.18 * S;
        makeStrutBetween(`apt_streetlamp_pole_${li}`, [lx, ly, lz], [lx, ly + 2.65 * S, lz], L.rPost, matMetal, { parent: animGroup, embed: 0.04 * S });
        const globe = makeMesh(`apt_streetlamp_globe_${li}`, lampGlobeGeo, matWinLit, false);
        globe.position.set(lx, ly + 2.84 * S, lz);
        animGroup.add(globe);
    }
    lampBaseGeo.dispose(); lampGlobeGeo.dispose();

    const mailbox = makeMesh('apt_sidewalk_mailbox', makeRoundedBox(0.46 * S, 1.05 * S, 0.42 * S, 0.08 * S, 1, smooth), matAwning);
    placeOnPlinth(mailbox, plinth, { xRatio: 0.66, zRatio: 0.86, margin: 0.38 * S, embed: 0.03 * S });
    animGroup.add(mailbox);

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.lobbyX, L.plinthH, L.podiumD * 0.5 + 0.85 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.10 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.shopX, podiumBaseY + 3.65 * S, L.podiumD * 0.5 + 0.05 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, podium], { name: 'col_apt_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerShaft, crownCornice, penthouse], { name: 'col_apt_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}