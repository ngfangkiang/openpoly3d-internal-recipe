// Asset: grand_city_hotel | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Height: 24.1m-32.6m

export const meta = {
    id: 'grand_city_hotel',
    name: 'Grand City Hotel',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['hotel', 'building', 'skyscraper', 'landmark', 'city', 'architecture', 'hospitality'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_brass', options: ['ivory_brass', 'obsidian_gold', 'terracotta_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierSegments: { type: 'number', group: 'proportion', default: 5, min: 4, max: 6, step: 1 },
        hasRooftopLounge: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ivory Grand Hotel',
            values: { colorway: 'ivory_brass', accentColor: '', tierSegments: 5, hasRooftopLounge: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Boutique Terrace Hotel',
            values: { colorway: 'terracotta_emerald', accentColor: '', tierSegments: 4, hasRooftopLounge: false, hasFloodlights: false, nightMode: false, scale: 0.95 }
        },
        grand_max: {
            label: 'Imperial Sky Hotel',
            values: { colorway: 'ivory_brass', accentColor: '', tierSegments: 6, hasRooftopLounge: true, hasFloodlights: true, nightMode: false, scale: 1.05 }
        },
        night_or_state: {
            label: 'Midnight Gala Hotel',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', tierSegments: 5, hasRooftopLounge: true, hasFloodlights: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Obsidian Executive Tower',
            values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', tierSegments: 5, hasRooftopLounge: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['luxury_hotel_shuttle', 'city_plaza_fountain', 'art_deco_streetlamp', 'valet_podium_canopy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeFaceted, makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addSocketArray, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_brass', 'obsidian_gold', 'terracotta_emerald'], 'ivory_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierSegments = clampInt(options.tierSegments, 4, 6, 5);
    const hasRooftopLounge = options.hasRooftopLounge !== undefined ? Boolean(options.hasRooftopLounge) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, tierSegments, hasRooftopLounge, hasFloodlights, nightMode, scale: S });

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
        ivory_brass: {
            facade: '#EAE1D2',
            stone: '#737A84',
            trim: '#464E59',
            brass: '#D4A24C',
            carpet: '#A8323E',
            glass: '#84C6E6',
            foliage: '#468B46',
            glow: '#FFAE42'
        },
        obsidian_gold: {
            facade: '#343B46',
            stone: '#252A33',
            trim: '#1E222A',
            brass: '#DFB158',
            carpet: '#2E5B9A',
            glass: '#6BAFD4',
            foliage: '#357347',
            glow: '#FF9E2C'
        },
        terracotta_emerald: {
            facade: '#D28B6B',
            stone: '#6F6A64',
            trim: '#2D5E4C',
            brass: '#CFA052',
            carpet: '#2A6B52',
            glass: '#89D0DC',
            foliage: '#4F9A48',
            glow: '#FFC25C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.90 * S;
    const podiumH = 5.90 * S;
    const mezzH = 1.60 * S;
    const floorH = 2.80 * S;
    const towerH = tierSegments * floorH;
    const crownH = 3.20 * S;
    const spireH = 2.60 * S;

    const L = strictLayout({
        S,
        tierSegments,
        plinthW: 15.6 * S,
        plinthD: 13.4 * S,
        plinthH,
        podiumW: 13.2 * S,
        podiumD: 10.2 * S,
        podiumH,
        mezzW: 12.2 * S,
        mezzD: 9.4 * S,
        mezzH,
        towerW: 10.6 * S,
        towerD: 8.2 * S,
        floorH,
        towerH,
        crownW: 8.4 * S,
        crownD: 6.4 * S,
        crownH,
        spireH,
        canopyW: 5.4 * S,
        canopyD: 2.35 * S,
        canopyH: 0.72 * S,
        podiumBaseY: plinthH - 0.04 * S,
        mezzBaseY: plinthH + podiumH - 0.08 * S,
        towerBaseY: plinthH + podiumH + mezzH - 0.12 * S,
        crownBaseY: plinthH + podiumH + mezzH + towerH - 0.16 * S,
        roofTopY: plinthH + podiumH + mezzH + towerH + crownH - 0.16 * S
    });

    const matFacade = makeMat('mat_hotel_facade', 'primary_surface', {
        color: pal.facade, roughness: 0.78, metalness: 0.03,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStone = makeMat('mat_hotel_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matTrim = makeMat('mat_hotel_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.18
    });
    const matBrass = makeMat('mat_hotel_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCarpet = makeMat('mat_hotel_carpet', 'cloth_accent', {
        color: pal.carpet, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFoliage = makeMat('mat_hotel_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.82, metalness: 0.02
    });
    const matGlass = makeMat('mat_hotel_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.20,
        transparent: true, opacity: 0.76, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_hotel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hotel_facade) matByName.mat_hotel_facade.color.set(p.facade);
        if (matByName.mat_hotel_stone) matByName.mat_hotel_stone.color.set(p.stone);
        if (matByName.mat_hotel_trim) matByName.mat_hotel_trim.color.set(p.trim);
        if (matByName.mat_hotel_brass) matByName.mat_hotel_brass.color.set(p.brass);
        if (matByName.mat_hotel_carpet) matByName.mat_hotel_carpet.color.set(p.carpet);
        if (matByName.mat_hotel_foliage) matByName.mat_hotel_foliage.color.set(p.foliage);
        if (matByName.mat_hotel_glass) matByName.mat_hotel_glass.color.set(p.glass);
        if (matByName.mat_hotel_glow) {
            matByName.mat_hotel_glow.color.set(g);
            setDayEmissive(matByName.mat_hotel_glow, g, 0.20);
            setNightEmissive(matByName.mat_hotel_glow, g, 1.55);
        }
    });

    // 1. Stepped Plinth, Entry Stairs & Carpet Runner
    const plinthBase = markNamedPart(makeMesh('hotel_plinth_base', makeRoundedBox(L.plinthW + 0.70 * S, 0.44 * S, L.plinthD + 0.70 * S, 0.10 * S, 1, 2.5), matTrim));
    plinthBase.position.set(0, 0.22 * S, 0);
    animGroup.add(plinthBase);

    const plinthTop = markNamedPart(makeMesh('hotel_plinth_deck', makeRoundedBox(L.plinthW, L.plinthH - 0.36 * S, L.plinthD, 0.10 * S, 2, 2.5), matStone));
    plinthTop.position.set(0, 0.36 * S + (L.plinthH - 0.36 * S) * 0.5, 0);
    animGroup.add(plinthTop);

    const carpetRunner = makeMesh('hotel_entry_carpet', makeRoundedBox(2.30 * S, 0.06 * S, 2.60 * S, 0.02 * S, 1, 2.5), matCarpet);
    carpetRunner.position.set(0, L.plinthH + 0.015 * S, L.podiumD * 0.5 + 1.15 * S);
    animGroup.add(carpetRunner);

    // 2. Grand Lobby Podium, Recessed Vestibule & Porte-Cochere Canopy
    const podiumNodes = [plinthTop];
    const podiumMesh = markNamedPart(makeMesh('hotel_podium_body', bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.14 * S, 2, 2.5, 0.98)), matFacade));
    podiumMesh.position.set(0, L.podiumBaseY + L.podiumH * 0.5, 0);
    animGroup.add(podiumMesh);
    podiumNodes.push(podiumMesh);

    const podiumCornice = makeMesh('hotel_podium_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW + 0.52 * S, 0.42 * S, L.podiumD + 0.52 * S, 0.08 * S, 1, 2.5)), matBrass);
    podiumCornice.position.set(0, L.podiumBaseY + L.podiumH - 0.12 * S, 0);
    animGroup.add(podiumCornice);

    const vestibule = markNamedPart(makeMesh('hotel_lobby_vestibule', makeRecessedPanel(3.60 * S, 3.30 * S, 0.80 * S, 0.34 * S, 0.56 * S, 0.05 * S), matTrim));
    vestibule.position.set(0, L.podiumBaseY + 1.65 * S, L.podiumD * 0.5 + 0.24 * S);
    animGroup.add(vestibule);

    const lobbyGlass = makeMesh('hotel_lobby_door_glass', makeRoundedBox(2.75 * S, 2.65 * S, 0.10 * S, 0.02 * S, 1, 2.5), matGlass, false);
    lobbyGlass.position.set(0, L.podiumBaseY + 1.55 * S, L.podiumD * 0.5 + 0.28 * S);
    const lobbyGlow = makeMesh('hotel_lobby_warm_back', makeRoundedBox(2.55 * S, 2.45 * S, 0.06 * S, 0.02 * S, 1, 2.5), matGlow, false);
    lobbyGlow.position.set(0, L.podiumBaseY + 1.55 * S, L.podiumD * 0.5 + 0.16 * S);
    animGroup.add(lobbyGlass, lobbyGlow);

    const canopyY = L.podiumBaseY + 3.65 * S;
    const canopyZ = L.podiumD * 0.5 + L.canopyD * 0.5 - 0.12 * S;
    const canopyDeck = markNamedPart(makeMesh('hotel_porte_cochere', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, L.canopyH, L.canopyD, 0.08 * S, 2, 2.5)), matTrim));
    canopyDeck.position.set(0, canopyY, canopyZ);
    const canopyTrim = makeMesh('hotel_porte_cochere_brass', makeRoundedBox(L.canopyW + 0.16 * S, 0.16 * S, L.canopyD + 0.16 * S, 0.04 * S, 1, 2.5), matBrass);
    canopyTrim.position.set(0, canopyY + L.canopyH * 0.42, canopyZ);
    animGroup.add(canopyDeck, canopyTrim);

    const colH = canopyY - L.plinthH + 0.08 * S;
    const colGeo = makeRoundedBox(0.38 * S, colH, 0.38 * S, 0.08 * S, 1, 2.4);
    const colCapGeo = makeRoundedBox(0.54 * S, 0.26 * S, 0.54 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const [ci, cz] of [[1, canopyZ + L.canopyD * 0.38], [2, canopyZ - L.canopyD * 0.12]]) {
            const cx = sx * (L.canopyW * 0.42);
            const col = makeMesh(`hotel_canopy_col_${sx > 0 ? 'l' : 'r'}_${ci}`, colGeo, matBrass);
            col.position.set(cx, L.plinthH + colH * 0.5 - 0.04 * S, cz);
            const cap = makeMesh(`hotel_canopy_base_${sx > 0 ? 'l' : 'r'}_${ci}`, colCapGeo, matStone);
            cap.position.set(cx, L.plinthH + 0.11 * S, cz);
            animGroup.add(col, cap);
        }
    }
    colGeo.dispose();
    colCapGeo.dispose();

    const matMarquee = makeCanvasDecal('mat_hotel_marquee_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFF4D6';
        ctx2d.font = 'bold 62px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GRAND HOTEL', w * 0.5, h * 0.44, w - 64);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('★  ★  ★  ★  ★', w * 0.5, h * 0.78, w - 80);
    }, {
        width: 512, height: 192, roughness: 0.28, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('hotel_marquee_decal', canopyDeck, matMarquee, [L.canopyW * 0.84, L.canopyH * 0.78], {
        face: '+z', surfaceOffset: 0.020 * S, parent: animGroup
    });

    // Lobby Tall Windows (Front + Back)
    const lobbyWinFrameGeo = makeRecessedPanel(1.95 * S, 3.10 * S, 0.34 * S, 0.18 * S, 0.22 * S, 0.04 * S);
    const lobbyWinGlowGeo = makeRoundedBox(1.52 * S, 2.68 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const wf = makeMesh(`hotel_lobby_win_f_${sx > 0 ? 'l' : 'r'}`, lobbyWinFrameGeo, matTrim);
        wf.position.set(sx * (L.podiumW * 0.34), L.podiumBaseY + 2.55 * S, L.podiumD * 0.5 + 0.04 * S);
        const wg = makeMesh(`hotel_lobby_win_glow_f_${sx > 0 ? 'l' : 'r'}`, lobbyWinGlowGeo, matGlow, false);
        wg.position.set(sx * (L.podiumW * 0.34), L.podiumBaseY + 2.55 * S, L.podiumD * 0.5 + 0.08 * S);
        animGroup.add(wf, wg);
    }
    const backPortal = makeMesh('hotel_back_service_bay', makeRecessedPanel(3.20 * S, 2.80 * S, 0.44 * S, 0.26 * S, 0.30 * S, 0.04 * S), matTrim);
    backPortal.position.set(0, L.podiumBaseY + 1.40 * S, -(L.podiumD * 0.5 + 0.06 * S));
    backPortal.rotation.y = Math.PI;
    animGroup.add(backPortal);
    lobbyWinFrameGeo.dispose();
    lobbyWinGlowGeo.dispose();

    // Hero Asymmetry #1: Left (+X) Side Concierge & Valet Pavilion Wing
    const valetWing = markNamedPart(makeMesh('hotel_valet_wing', makeRoundedBox(1.45 * S, 3.60 * S, 5.20 * S, 0.10 * S, 2, 2.5), matStone));
    valetWing.position.set(L.podiumW * 0.5 + 0.62 * S, L.podiumBaseY + 1.80 * S, -0.40 * S);
    const valetAwning = makeMesh('hotel_valet_awning', makeRoundedBox(1.72 * S, 0.24 * S, 5.50 * S, 0.05 * S, 1, 2.4), matCarpet);
    valetAwning.position.set(L.podiumW * 0.5 + 0.72 * S, L.podiumBaseY + 3.68 * S, -0.40 * S);
    valetAwning.rotation.z = -0.14;
    animGroup.add(valetWing, valetAwning);
    podiumNodes.push(valetWing);

    // 3. Stepped Mezzanine Terrace & Planter Hedges
    const mezzMesh = markNamedPart(makeMesh('hotel_mezzanine_tier', makeRoundedBox(L.mezzW, L.mezzH, L.mezzD, 0.12 * S, 2, 2.5, 0.96), matStone));
    mezzMesh.position.set(0, L.mezzBaseY + L.mezzH * 0.5, 0);
    animGroup.add(mezzMesh);
    podiumNodes.push(mezzMesh);

    const hedgeGeo = makeSmoothBlob(0.52 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.55, scaleY: 0.72, scaleZ: 1.05 });
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const hedge = makeMesh(`hotel_terrace_hedge_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hedgeGeo, matFoliage);
            hedge.position.set(sx * (L.mezzW * 0.44), L.mezzBaseY + L.mezzH + 0.22 * S, sz * (L.mezzD * 0.43));
            animGroup.add(hedge);
        }
    }
    hedgeGeo.dispose();

    // 4. Main Hotel Guestroom Tower, Pilasters, Cornices & Window Grids
    const towerNodes = [];
    const towerShaft = markNamedPart(makeMesh('hotel_tower_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.14 * S, 2, 2.55, 0.96)), matFacade));
    towerShaft.position.set(0, L.towerBaseY + L.towerH * 0.5, 0);
    animGroup.add(towerShaft);
    towerNodes.push(towerShaft);

    const pilasterGeo = makeRoundedBox(0.72 * S, L.towerH - 0.16 * S, 0.72 * S, 0.08 * S, 1, 2.5, 0.96);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`hotel_corner_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStone);
            pil.position.set(sx * (L.towerW * 0.475), L.towerBaseY + L.towerH * 0.5, sz * (L.towerD * 0.475));
            animGroup.add(pil);
        }
    }
    pilasterGeo.dispose();

    const midPilGeo = makeRoundedBox(0.46 * S, L.towerH - 0.24 * S, 0.34 * S, 0.06 * S, 1, 2.5, 0.96);
    for (const sz of [-1, 1]) {
        const mp = makeMesh(`hotel_center_pilaster_${sz > 0 ? 'f' : 'b'}`, midPilGeo, matBrass);
        mp.position.set(0, L.towerBaseY + L.towerH * 0.5, sz * (L.towerD * 0.495));
        animGroup.add(mp);
    }
    midPilGeo.dispose();

    const bandGeo = makeRoundedBox(1, 0.26 * S, 1, 0.05 * S, 1, 2.5);
    const frontWinBayGeo = makeRoundedBox(3.55 * S, 1.48 * S, 0.16 * S, 0.03 * S, 1, 2.5);
    const frontWinPaneGeo = makeRoundedBox(3.25 * S, 1.18 * S, 0.08 * S, 0.02 * S, 1, 2.5);
    const sideWinBayGeo = makeRoundedBox(0.16 * S, 1.48 * S, 4.90 * S, 0.03 * S, 1, 2.5);
    const sideWinPaneGeo = makeRoundedBox(0.08 * S, 1.18 * S, 4.60 * S, 0.02 * S, 1, 2.5);

    for (let fi = 0; fi < tierSegments; fi++) {
        const t = (fi + 0.5) / tierSegments;
        const taperAtFloor = 1 - 0.04 * t;
        const fy = L.towerBaseY + (fi + 0.5) * L.floorH;
        const bandY = L.towerBaseY + (fi + 1) * L.floorH - 0.12 * S;
        const bw = L.towerW * taperAtFloor + 0.38 * S;
        const bd = L.towerD * taperAtFloor + 0.38 * S;

        const band = makeMesh(`hotel_floor_cornice_${fi + 1}`, bandGeo, fi === tierSegments - 1 ? matBrass : matTrim);
        band.scale.set(bw, 1, bd);
        band.position.set(0, bandY, 0);
        animGroup.add(band);

        const zFace = L.towerD * 0.5 * taperAtFloor + 0.03 * S;
        const xFace = L.towerW * 0.5 * taperAtFloor + 0.03 * S;
        const useLit = (fi % 2 === 0) || nightMode;

        for (const sz of [-1, 1]) {
            for (const sx of [-1, 1]) {
                const bx = sx * (L.towerW * 0.235 * taperAtFloor);
                const bay = makeMesh(`hotel_win_bay_${fi + 1}_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, frontWinBayGeo, matTrim);
                bay.position.set(bx, fy, sz * zFace);
                const pane = makeMesh(`hotel_win_pane_${fi + 1}_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, frontWinPaneGeo, useLit && sx * sz > 0 ? matGlow : matGlass, false);
                pane.position.set(bx, fy, sz * (zFace + 0.055 * S));
                animGroup.add(bay, pane);
            }
        }
        for (const sx of [-1, 1]) {
            const sBay = makeMesh(`hotel_side_bay_${fi + 1}_${sx > 0 ? 'l' : 'r'}`, sideWinBayGeo, matTrim);
            sBay.position.set(sx * xFace, fy, 0);
            const sPane = makeMesh(`hotel_side_pane_${fi + 1}_${sx > 0 ? 'l' : 'r'}`, sideWinPaneGeo, (fi % 2 === 1) ? matGlow : matGlass, false);
            sPane.position.set(sx * (xFace + 0.055 * S), fy, 0);
            animGroup.add(sBay, sPane);
        }
    }
    bandGeo.dispose();
    frontWinBayGeo.dispose();
    frontWinPaneGeo.dispose();
    sideWinBayGeo.dispose();
    sideWinPaneGeo.dispose();

    // 5. Art Deco Setback Crown, Parapet Fins & Aviation Spire
    const crownNodes = [];
    const crownMesh = markNamedPart(makeMesh('hotel_penthouse_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.14 * S, 2, 2.5, 0.94)), matFacade));
    crownMesh.position.set(0, L.crownBaseY + L.crownH * 0.5, 0);
    animGroup.add(crownMesh);
    crownNodes.push(crownMesh);

    const crownCornice = makeMesh('hotel_crown_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.crownW + 0.44 * S, 0.36 * S, L.crownD + 0.44 * S, 0.08 * S, 1, 2.5)), matBrass);
    crownCornice.position.set(0, L.roofTopY - 0.12 * S, 0);
    animGroup.add(crownCornice);

    const crownWinGeo = makeRoundedBox(L.crownW * 0.72, 1.55 * S, 0.12 * S, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const cw = makeMesh(`hotel_crown_glass_${sz > 0 ? 'f' : 'b'}`, crownWinGeo, matGlow, false);
        cw.position.set(0, L.crownBaseY + L.crownH * 0.52, sz * (L.crownD * 0.485));
        animGroup.add(cw);
    }
    crownWinGeo.dispose();

    const finGeo = makeRoundedBox(0.32 * S, 1.25 * S, 0.32 * S, 0.05 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const fin = makeMesh(`hotel_crown_fin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finGeo, matBrass);
            fin.position.set(sx * (L.crownW * 0.45), L.roofTopY + 0.55 * S, sz * (L.crownD * 0.45));
            animGroup.add(fin);
        }
    }
    finGeo.dispose();

    // Central Art Deco Spire Pedestal + Aviation Beacon
    const spireBase = makeMesh('hotel_spire_pedestal', makeRoundedBox(1.85 * S, 0.70 * S, 1.85 * S, 0.10 * S, 1, 2.5), matTrim);
    spireBase.position.set(0, L.roofTopY + 0.32 * S, -0.45 * S);
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.56 * S, L.spireH, 6)));
    const spireMesh = markNamedPart(makeMesh('hotel_crown_spire', spireGeo, matBrass));
    spireMesh.position.set(0, L.roofTopY + 0.60 * S + L.spireH * 0.5, -0.45 * S);
    spireGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.24 * S, 10, 8);
    const beaconMesh = makeMesh('hotel_aviation_beacon', beaconGeo, matGlow, false);
    beaconMesh.position.set(0, L.roofTopY + 0.60 * S + L.spireH + 0.14 * S, -0.45 * S);
    beaconGeo.dispose();
    animGroup.add(spireBase, spireMesh, beaconMesh);
    crownNodes.push(spireMesh);

    // Hero Asymmetry #2: Back-Right (-X, -Z) Rooftop HVAC Mechanical Unit & Antenna Mast
    const hvacUnit = makeMesh('hotel_roof_hvac', makeRecessedPanel(2.10 * S, 0.95 * S, 1.50 * S, 0.16 * S, 0.16 * S, 0.04 * S), matStone);
    hvacUnit.position.set(-L.crownW * 0.24, L.roofTopY + 0.46 * S, -L.crownD * 0.22);
    hvacUnit.rotation.y = Math.PI;
    animGroup.add(hvacUnit);
    makeStrutBetween('hotel_comm_mast', [-L.crownW * 0.32, L.roofTopY, -L.crownD * 0.30], [-L.crownW * 0.32, L.roofTopY + 2.35 * S, -L.crownD * 0.30], [0.06 * S, 0.03 * S], matBrass, { parent: animGroup, embed: 0.05 * S });

    // 6. Optional Structure Knob #1: Rooftop Sky Lounge & Iconic "HOTEL" Marquee Sign
    if (hasRooftopLounge) {
        const loungeGlass = markNamedPart(makeMesh('hotel_rooftop_lounge', makeRoundedBox(4.20 * S, 1.35 * S, 2.30 * S, 0.10 * S, 1, 2.5), matGlass, false));
        loungeGlass.position.set(0.65 * S, L.roofTopY + 0.66 * S, 1.25 * S);
        const loungeRoof = makeMesh('hotel_rooftop_pergola', makeRoundedBox(4.55 * S, 0.22 * S, 2.65 * S, 0.05 * S, 1, 2.5), matTrim);
        loungeRoof.position.set(0.65 * S, L.roofTopY + 1.42 * S, 1.25 * S);
        animGroup.add(loungeGlass, loungeRoof);

        const roofSignZ = L.crownD * 0.42;
        const roofSignY = L.roofTopY + 1.55 * S;
        const roofSignBoard = markNamedPart(makeMesh('hotel_rooftop_sign', makeRoundedBox(4.80 * S, 1.15 * S, 0.24 * S, 0.05 * S, 1, 2.5), matTrim));
        roofSignBoard.position.set(0, roofSignY, roofSignZ);
        animGroup.add(roofSignBoard);

        for (const sx of [-1.65 * S, 1.65 * S]) {
            makeStrutBetween(`hotel_roof_sign_strut_${sx > 0 ? 'l' : 'r'}`, [sx, L.roofTopY, roofSignZ], [sx, roofSignY - 0.50 * S, roofSignZ], 0.07 * S, matBrass, { parent: animGroup, embed: 0.06 * S });
        }

        const matRoofSign = makeCanvasDecal('mat_hotel_rooftop_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#191D24';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 104px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('HOTEL', w * 0.5, h * 0.52, w - 56);
        }, {
            width: 512, height: 160, roughness: 0.24, metalness: 0.14,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
        });
        mountSurfaceDecal('hotel_rooftop_sign_decal', roofSignBoard, matRoofSign, [4.55 * S, 0.96 * S], {
            face: '+z', surfaceOffset: 0.020 * S, parent: animGroup
        });
    }

    // 7. Optional Structure Knob #2: Plinth Architectural Uplights & Entrance Planters
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.46 * S, 0.78 * S, 0.46 * S, 0.06 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        for (const [fx, fz] of [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]]) {
            const lamp = makeMesh(`hotel_plinth_uplight_${fx}_${fz}`, lampGeo, matTrim);
            placeOnPlinth(lamp, plinthTop, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            const lens = makeMesh(`hotel_plinth_lens_${fx}_${fz}`, lensGeo, matGlow, false);
            lens.position.set(lamp.position.x, lamp.position.y + 0.44 * S, lamp.position.z);
            animGroup.add(lamp, lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();

        const potGeo = makeRoundedBox(0.76 * S, 0.64 * S, 0.76 * S, 0.08 * S, 1, 2.5);
        const topiaryGeo = makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0 });
        for (const sx of [-1, 1]) {
            const pot = makeMesh(`hotel_entry_planter_${sx > 0 ? 'l' : 'r'}`, potGeo, matBrass);
            pot.position.set(sx * 3.55 * S, L.plinthH + 0.30 * S, L.podiumD * 0.5 + 1.85 * S);
            const bush = makeMesh(`hotel_entry_topiary_${sx > 0 ? 'l' : 'r'}`, topiaryGeo, matFoliage);
            bush.position.set(sx * 3.55 * S, L.plinthH + 0.92 * S, L.podiumD * 0.5 + 1.85 * S);
            animGroup.add(pot, bush);
        }
        potGeo.dispose();
        topiaryGeo.dispose();
    }

    // 8. Standard Hardware Sockets, High-Rise Window Array & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.podiumD * 0.5 + L.canopyD + 0.35 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.roofTopY + 0.60 * S + L.spireH + 0.45 * S, -0.45 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [0, canopyY + L.canopyH * 0.65, canopyZ + L.canopyD * 0.5 + 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addSocketArray({
        baseName: 'window_sill',
        parentNode: animGroup,
        origin: [-L.towerW * 0.235, L.towerBaseY + L.floorH * 0.5 - 0.65 * S, L.towerD * 0.5 + 0.14 * S],
        step: [L.towerW * 0.47, L.floorH, 0],
        counts: [2, tierSegments, 1],
        rot: [0, 0, 0],
        accepts: ['prop_small'],
        description: 'Front hotel guestroom facade window sill slots'
    });

    addAutoCollider(podiumNodes, { name: 'col_hotel_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerNodes, { name: 'col_hotel_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(crownNodes, { name: 'col_hotel_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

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