// Asset: city_office_tower | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Height: ~27.3m (24-34m across presets)

export const meta = {
    id: 'city_office_tower',
    name: 'Metropolitan Office Tower',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'skyscraper_hq'],
    sceneTags: ['landmark', 'office', 'tower', 'skyscraper', 'city', 'architecture', 'modern'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glass_steel', options: ['glass_steel', 'obsidian_gold', 'ivory_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.12, step: 0.04 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Steel & Glass HQ', values: { colorway: 'glass_steel', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mid-Rise Exchange', values: { colorway: 'ivory_emerald', accentColor: '', spireRatio: 0.92, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.96 } },
        grand_max: { label: 'Apex Financial Tower', values: { colorway: 'obsidian_gold', accentColor: '', spireRatio: 1.12, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.06 } },
        night_or_state: { label: 'Night Skyline Beacon', values: { colorway: 'glass_steel', accentColor: '#00E5FF', spireRatio: 1.04, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stepped Emerald Spire', values: { colorway: 'ivory_emerald', accentColor: '#FF9E2C', spireRatio: 0.96, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['city_asphalt_avenue', 'city_metro_station', 'city_plaza_fountain', 'city_commuter_bus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glass_steel', 'obsidian_gold', 'ivory_emerald'], 'glass_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.92, 1.12, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glass_steel: {
            stone: '#D6DCE3', dark: '#3A414A', trim: '#B8C4D0', glass: '#3E6E8C',
            canopyGlass: '#8FD3F4', glow: '#00E5FF', winGlow: '#FFE6A8', foliage: '#4E9A51'
        },
        obsidian_gold: {
            stone: '#363C46', dark: '#22262E', trim: '#D4A24C', glass: '#26384A',
            canopyGlass: '#9CC8DF', glow: '#FF9E2C', winGlow: '#FFD580', foliage: '#3B7A4A'
        },
        ivory_emerald: {
            stone: '#EAE3D5', dark: '#4B535D', trim: '#9AB0A6', glass: '#2E6B62',
            canopyGlass: '#8CD1C5', glow: '#38E8B0', winGlow: '#FFF0BE', foliage: '#56A846'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glass_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierSegments,
        plinthW: 11.4 * S,
        plinthD: 11.4 * S,
        plinthH: 1.1 * S,
        podiumW: 8.8 * S,
        podiumD: 8.6 * S,
        podiumH: 4.0 * S,
        shaftBaseW: 6.8 * S,
        shaftBaseD: 6.4 * S,
        shaftTotalH: 15.6 * S * spireRatio,
        crownH: 2.4 * S * spireRatio,
        spireH: 4.2 * S * spireRatio,
        rSpireBase: 0.42 * S,
        rBeacon: 0.28 * S,
        stepGap: 0.03 * S
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_tower_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matTrim = makeMat('mat_tower_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.34, hdrMetalness: 0.46, clearcoat: 0.65, clearcoatRoughness: 0.10
    });
    const matCanopyGlass = makeMat('mat_tower_canopy_glass', 'glass_clear', {
        color: pal.canopyGlass, roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matBark = makeMat('mat_tower_bark', 'wood_natural', {
        color: '#6E4726', roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const matFoliage = makeMat('mat_tower_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.76, metalness: 0.02, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_tower_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matWinGlow = makeMat('mat_tower_win_glow', 'emissive_core', {
        color: pal.winGlow, roughness: 0.16, metalness: 0.05,
        emissive: pal.winGlow, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: pal.winGlow, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.winGlow, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glass_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_dark) matByName.mat_tower_dark.color.set(p.dark);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_glass) matByName.mat_tower_glass.color.set(p.glass);
        if (matByName.mat_tower_canopy_glass) matByName.mat_tower_canopy_glass.color.set(p.canopyGlass);
        if (matByName.mat_tower_foliage) matByName.mat_tower_foliage.color.set(p.foliage);
        if (matByName.mat_tower_beacon) {
            matByName.mat_tower_beacon.color.set(g);
            setDayEmissive(matByName.mat_tower_beacon, g, 0.30);
            setNightEmissive(matByName.mat_tower_beacon, g, 1.65);
        }
        if (matByName.mat_tower_win_glow) {
            matByName.mat_tower_win_glow.color.set(p.winGlow);
            setDayEmissive(matByName.mat_tower_win_glow, p.winGlow, 0.12);
            setNightEmissive(matByName.mat_tower_win_glow, p.winGlow, 1.35);
        }
    });

    // 1. Stepped Plaza Plinth & Grand Podium
    const baseStep = makeMesh('tower_plaza_step', makeRoundedBox(L.plinthW + 0.90 * S, 0.36 * S, L.plinthD + 0.90 * S, 0.08 * S, 1, 2.5), matStone);
    baseStep.position.set(0, 0.18 * S, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('tower_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.5), matDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const podiumBaseY = L.plinthH - L.stepGap;
    const podiumCore = markNamedPart(makeMesh('tower_podium_core', bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.14 * S, 2, 2.55, 0.97)), matGlass));
    podiumCore.position.set(0, podiumBaseY + L.podiumH * 0.5, 0);
    animGroup.add(podiumCore);

    const podiumCornice = markNamedPart(makeMesh('tower_podium_cornice', makeRoundedBox(L.podiumW + 0.42 * S, 0.44 * S, L.podiumD + 0.42 * S, 0.08 * S, 2, 2.5), matStone));
    podiumCornice.position.set(0, podiumBaseY + L.podiumH - 0.14 * S, 0);
    animGroup.add(podiumCornice);

    const podiumCapTrim = makeMesh('tower_podium_trim_band', makeRoundedBox(L.podiumW + 0.56 * S, 0.18 * S, L.podiumD + 0.56 * S, 0.04 * S, 1, 2.5), matTrim);
    podiumCapTrim.position.set(0, podiumBaseY + L.podiumH + 0.04 * S, 0);
    animGroup.add(podiumCapTrim);

    // Podium structural colonnade piers (4 corners + 2 front flanks)
    const podPierGeo = makeRoundedBox(0.72 * S, L.podiumH - 0.22 * S, 0.72 * S, 0.08 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pier = makeMesh(`tower_podium_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, podPierGeo, matStone);
            pier.position.set(sx * (L.podiumW * 0.47), podiumBaseY + L.podiumH * 0.5 - 0.04 * S, sz * (L.podiumD * 0.47));
            animGroup.add(pier);
        }
    }
    podPierGeo.dispose();

    // Recessed front lobby entrance vestibule + cantilevered canopy + tie rods
    const entryPortal = markNamedPart(makeMesh('tower_front_vestibule', makeRecessedPanel(3.4 * S, 2.6 * S, 0.95 * S, 0.32 * S, 0.62 * S, 0.06 * S), matDark));
    entryPortal.position.set(0, podiumBaseY + 1.32 * S, L.podiumD * 0.5 + 0.12 * S);
    animGroup.add(entryPortal);

    const lobbyDoorGlow = makeMesh('tower_lobby_glow_bay', makeRoundedBox(2.55 * S, 1.90 * S, 0.14 * S, 0.03 * S, 1, 2.5), matWinGlow, false);
    lobbyDoorGlow.position.set(0, podiumBaseY + 1.24 * S, L.podiumD * 0.5 + 0.02 * S);
    animGroup.add(lobbyDoorGlow);

    const canopyFrame = markNamedPart(makeMesh('tower_entry_canopy_frame', makeRoundedBox(4.3 * S, 0.22 * S, 1.75 * S, 0.05 * S, 1, 2.5), matTrim));
    canopyFrame.position.set(0, podiumBaseY + 2.74 * S, L.podiumD * 0.5 + 0.88 * S);
    animGroup.add(canopyFrame);

    const canopyGlass = makeMesh('tower_entry_canopy_glass', makeRoundedBox(3.9 * S, 0.08 * S, 1.42 * S, 0.02 * S, 1, 2.4), matCanopyGlass, false);
    canopyGlass.position.set(0, podiumBaseY + 2.86 * S, L.podiumD * 0.5 + 0.88 * S);
    animGroup.add(canopyGlass);

    for (const sx of [-1, 1]) {
        const rod = makeStrutBetween(
            `tower_canopy_tierod_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.65 * S, podiumBaseY + 3.68 * S, L.podiumD * 0.5 + 0.02 * S],
            [sx * 1.65 * S, podiumBaseY + 2.78 * S, L.podiumD * 0.5 + 1.56 * S],
            0.055 * S, matTrim, { embed: 0.04 * S, parent: animGroup }
        );
        rod.castShadow = true;
    }

    // 512px Corporate Tower Signage Plaque above canopy
    const matSign = makeCanvasDecal('mat_tower_signage', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(30, h * 0.28, 36, h * 0.44);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('METRO PLAZA', 84, h * 0.42, w - 110);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText('TOWER 01 · COMMERCE HQ', 86, h * 0.74, w - 110);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    const signBoard = makeMesh('tower_sign_fascia', makeRoundedBox(3.6 * S, 0.92 * S, 0.24 * S, 0.04 * S, 1, 2.5), matDark);
    signBoard.position.set(0, podiumBaseY + 3.42 * S, L.podiumD * 0.5 + 0.14 * S);
    animGroup.add(signBoard);
    mountSurfaceDecal('tower_corporate_plaque', signBoard, matSign, [3.35 * S, 0.78 * S], { face: '+z', surfaceOffset: 0.018 * S, parent: animGroup });

    // Rear recessed service bay for back-3/4 visual richness
    const rearDock = markNamedPart(makeMesh('tower_rear_service_dock', makeRecessedPanel(2.8 * S, 2.2 * S, 0.78 * S, 0.28 * S, 0.48 * S, 0.05 * S, { face: '-z' }), matDark));
    rearDock.position.set(0, podiumBaseY + 1.12 * S, -L.podiumD * 0.5 - 0.06 * S);
    animGroup.add(rearDock);

    // Plaza planters with vinyl_chibi cloud-puff trees (clamped on plinth)
    const planterGeo = makeRoundedBox(1.55 * S, 0.56 * S, 1.55 * S, 0.08 * S, 1, 2.5);
    const trunkGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.16 * S, 0.45 * S], [0.13 * S, 1.15 * S], [0, 1.15 * S]], 8);
    const puffGeo1 = makeSmoothBlob(0.72 * S, { scaleX: 1.08, scaleY: 0.82, scaleZ: 1.05, amp: 0.06, seed: 11 });
    const puffGeo2 = makeSmoothBlob(0.52 * S, { scaleX: 1.04, scaleY: 0.86, scaleZ: 1.02, amp: 0.05, seed: 23 });
    for (const [pi, pxRatio] of [[-0.78], [0.78]].map((v, i) => [i, v[0]])) {
        const tag = pxRatio < 0 ? 'r' : 'l';
        const planter = makeMesh(`tower_plaza_planter_${tag}`, planterGeo, matStone);
        placeOnPlinth(planter, plinth, { xRatio: pxRatio, zRatio: 0.78, margin: 0.24 * S, embed: 0.03 * S });
        animGroup.add(planter);
        const trunk = makeMesh(`tower_plaza_trunk_${tag}`, trunkGeo, matBark);
        trunk.position.set(planter.position.x, planter.position.y + 0.22 * S, planter.position.z);
        trunk.rotation.z = (rand() - 0.5) * 0.06;
        animGroup.add(trunk);
        const puffLow = makeMesh(`tower_plaza_canopy_low_${tag}`, puffGeo1, matFoliage);
        puffLow.position.set(planter.position.x, planter.position.y + 1.46 * S, planter.position.z);
        animGroup.add(puffLow);
        const puffTop = makeMesh(`tower_plaza_canopy_top_${tag}`, puffGeo2, matFoliage);
        puffTop.position.set(planter.position.x + (pi === 0 ? 0.14 : -0.14) * S, planter.position.y + 2.02 * S, planter.position.z - 0.08 * S);
        animGroup.add(puffTop);
    }
    planterGeo.dispose(); trunkGeo.dispose(); puffGeo1.dispose(); puffGeo2.dispose();

    // 2. Stepped Curtain-Wall Office Tiers (driven by tierSegments: 2..4)
    const shaftStartY = podiumBaseY + L.podiumH;
    const tierH = L.shaftTotalH / L.tierSegments;
    let topTierW = L.shaftBaseW;
    let topTierD = L.shaftBaseD;
    let curY = shaftStartY;
    const tierColliderNodes = [];

    for (let ti = 0; ti < L.tierSegments; ti++) {
        const shrink = 1 - ti * 0.14;
        const tw = L.shaftBaseW * shrink;
        const td = L.shaftBaseD * shrink;
        const th = tierH + 0.08 * S;
        const cy = curY + tierH * 0.5;
        topTierW = tw;
        topTierD = td;

        const tierGlass = markNamedPart(makeMesh(`tower_tier_${ti + 1}_glass`, bakeConvexEdgeHighlight(makeRoundedBox(tw, th, td, 0.14 * S, 2, 2.55, 0.985)), matGlass));
        tierGlass.position.set(0, cy, 0);
        animGroup.add(tierGlass);
        tierColliderNodes.push(tierGlass);

        // Thick rounded corner pilasters stepped proud of curtain-wall glass
        const pGeo = makeRoundedBox(0.54 * S, tierH - 0.12 * S, 0.54 * S, 0.08 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cornerP = makeMesh(`tower_tier_${ti + 1}_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pGeo, matStone);
                cornerP.position.set(sx * (tw * 0.475), cy, sz * (td * 0.475));
                animGroup.add(cornerP);
            }
        }
        pGeo.dispose();

        // Mid-tier horizontal spandrel & top setback cornice ledge (stepped > 25mm clear)
        const midSpandrel = makeMesh(`tower_tier_${ti + 1}_spandrel`, makeRoundedBox(tw + 0.24 * S, 0.26 * S, td + 0.24 * S, 0.05 * S, 1, 2.5), matTrim);
        midSpandrel.position.set(0, curY + tierH * 0.5, 0);
        animGroup.add(midSpandrel);

        const topCornice = makeMesh(`tower_tier_${ti + 1}_cornice`, makeRoundedBox(tw + 0.38 * S, 0.34 * S, td + 0.38 * S, 0.06 * S, 1, 2.5), matStone);
        topCornice.position.set(0, curY + tierH - 0.12 * S, 0);
        animGroup.add(topCornice);

        // Vertical architectural fins + subtle illuminated office strips on front & sides
        const finGeo = makeRoundedBox(0.22 * S, tierH - 0.46 * S, 0.24 * S, 0.04 * S, 1, 2.5);
        const stripGeo = makeRoundedBox(tw * 0.58, 0.22 * S, 0.10 * S, 0.02 * S, 1, 2.4);
        for (const sx of [-0.22, 0.22]) {
            const finF = makeMesh(`tower_tier_${ti + 1}_fin_f_${sx > 0 ? 'l' : 'r'}`, finGeo, matTrim);
            finF.position.set(sx * tw, cy, td * 0.5 + 0.04 * S);
            animGroup.add(finF);
        }
        for (const sz of [-1, 1]) {
            const winBand = makeMesh(`tower_tier_${ti + 1}_winband_${sz > 0 ? 'f' : 'b'}`, stripGeo, matWinGlow, false);
            winBand.position.set(0, curY + tierH * 0.72, sz * (td * 0.5 + 0.02 * S));
            animGroup.add(winBand);
        }
        finGeo.dispose(); stripGeo.dispose();

        curY += tierH;
    }

    // 3. Hero Asymmetric Accents: Rear Elevator Core Spine + Side Sky-Observation Balcony
    const spineH = L.shaftTotalH * 0.94;
    const rearSpine = markNamedPart(makeMesh('tower_rear_elevator_spine', makeRoundedBox(1.85 * S, spineH, 0.95 * S, 0.10 * S, 2, 2.5, 0.88), matStone));
    rearSpine.position.set(0, shaftStartY + spineH * 0.5, -L.shaftBaseD * 0.5 - 0.16 * S);
    animGroup.add(rearSpine);

    const spineSlitGeo = makeRoundedBox(0.75 * S, 1.35 * S, 0.16 * S, 0.03 * S, 1, 2.5);
    for (let si = 0; si < 3; si++) {
        const slit = makeMesh(`tower_rear_spine_slit_${si + 1}`, spineSlitGeo, matGlow, false);
        slit.position.set(0, shaftStartY + spineH * (0.22 + si * 0.28), -L.shaftBaseD * 0.5 - 0.62 * S);
        animGroup.add(slit);
    }
    spineSlitGeo.dispose();

    const balconyY = shaftStartY + tierH * 1.05;
    const balconyX = L.shaftBaseW * 0.5 + 0.72 * S;
    const skyBalcony = markNamedPart(makeMesh('tower_side_sky_balcony', makeRoundedBox(1.55 * S, 0.42 * S, 2.65 * S, 0.08 * S, 1, 2.5), matTrim));
    skyBalcony.position.set(balconyX, balconyY, 0.25 * S);
    animGroup.add(skyBalcony);

    const balconyRail = makeMesh('tower_side_balcony_rail', makeRoundedBox(1.38 * S, 0.62 * S, 2.42 * S, 0.05 * S, 1, 2.5), matCanopyGlass, false);
    balconyRail.position.set(balconyX + 0.04 * S, balconyY + 0.48 * S, 0.25 * S);
    animGroup.add(balconyRail);

    for (const sz of [-0.95, 0.95]) {
        makeStrutBetween(
            `tower_balcony_brace_${sz > 0 ? 'f' : 'b'}`,
            [L.shaftBaseW * 0.46, balconyY - 1.45 * S, 0.25 * S + sz * S],
            [balconyX + 0.48 * S, balconyY - 0.10 * S, 0.25 * S + sz * S],
            0.09 * S, matDark, { embed: 0.06 * S, parent: animGroup }
        );
    }

    // 4. Sculpted Architectural Crown, Rooftop Mechanical Penthouse, Helipad & Spire
    const crownBaseY = shaftStartY + L.shaftTotalH;
    const crownCore = markNamedPart(makeMesh('tower_crown_core', bakeConvexEdgeHighlight(makeRoundedBox(topTierW * 0.86, L.crownH, topTierD * 0.86, 0.14 * S, 2, 2.55, 0.82)), matDark));
    crownCore.position.set(0, crownBaseY + L.crownH * 0.5 - 0.04 * S, 0);
    animGroup.add(crownCore);

    const crownRingGlow = makeMesh('tower_crown_accent_ring', makeRoundedBox(topTierW * 0.90, 0.24 * S, topTierD * 0.90, 0.05 * S, 1, 2.5), matGlow, false);
    crownRingGlow.position.set(0, crownBaseY + L.crownH * 0.72, 0);
    animGroup.add(crownRingGlow);

    const crownFinGeo = makeRoundedBox(0.28 * S, L.crownH * 1.18, 0.65 * S, 0.06 * S, 1, 2.5, 0.72);
    for (const [fi, fx, fz, fy] of [
        [1, 0, topTierD * 0.44, 0],
        [2, 0, -topTierD * 0.44, 0],
        [3, topTierW * 0.44, 0, Math.PI * 0.5],
        [4, -topTierW * 0.44, 0, Math.PI * 0.5]
    ]) {
        const fin = makeMesh(`tower_crown_fin_${fi}`, crownFinGeo, matTrim);
        fin.position.set(fx, crownBaseY + L.crownH * 0.56, fz);
        fin.rotation.y = fy;
        animGroup.add(fin);
    }
    crownFinGeo.dispose();

    const roofDeckY = crownBaseY + L.crownH - 0.04 * S;

    // Asymmetric rooftop mechanical penthouse (-X, -Z) + HVAC chiller
    const mechPenthouse = markNamedPart(makeMesh('tower_roof_mech_penthouse', makeRoundedBox(topTierW * 0.38, 1.05 * S, topTierD * 0.42, 0.08 * S, 1, 2.5), matStone));
    mechPenthouse.position.set(-topTierW * 0.18, roofDeckY + 0.50 * S, -topTierD * 0.14);
    animGroup.add(mechPenthouse);

    const hvacChiller = makeMesh('tower_roof_hvac_unit', makeRoundedBox(0.95 * S, 0.62 * S, 1.15 * S, 0.06 * S, 1, 2.5), matTrim);
    hvacChiller.position.set(-topTierW * 0.20, roofDeckY + 0.29 * S, topTierD * 0.18);
    animGroup.add(hvacChiller);

    // Rooftop Helipad Pad (+X side) with circular 512px 'H' decal
    const rHelipad = Math.min(topTierW, topTierD) * 0.26;
    const heliGeo = makeLatheProfile([[0, 0], [rHelipad, 0], [rHelipad, 0.24 * S], [0, 0.24 * S]], 20);
    const helipad = markNamedPart(makeMesh('tower_roof_helipad', heliGeo, matDark));
    helipad.position.set(topTierW * 0.16, roofDeckY - 0.02 * S, 0.06 * S);
    animGroup.add(helipad);
    heliGeo.dispose();

    const matHeliDecal = makeCanvasDecal('mat_tower_helipad_mark', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#FFBE42';
        ctx2d.lineWidth = 22;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 260px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H', w * 0.5, h * 0.52, w * 0.55);
    }, { size: 512, clipCircle: true, dayEmissive: '#FFBE42', dayEmissiveIntensity: 0.14, nightEmissive: '#FFBE42', nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('tower_helipad_decal', helipad, matHeliDecal, [rHelipad * 1.78, rHelipad * 1.78], {
        face: '+y', shape: 'circle', surfaceOffset: 0.018 * S, parent: animGroup
    });

    // Tapered Communications Spire + Helical Ribbon + Aviation Beacon
    const spireX = -topTierW * 0.16;
    const spireZ = -topTierD * 0.12;
    const spireBaseY = roofDeckY + 0.98 * S;
    const spireGeo = makeLatheProfile([
        [0, 0],
        [L.rSpireBase, 0],
        [L.rSpireBase * 0.72, L.spireH * 0.22],
        [L.rSpireBase * 0.34, L.spireH * 0.65],
        [L.rSpireBase * 0.16, L.spireH],
        [0, L.spireH]
    ], 12);
    const spireMast = markNamedPart(makeMesh('tower_comm_spire', spireGeo, matTrim));
    spireMast.position.set(spireX, spireBaseY, spireZ);
    animGroup.add(spireMast);
    spireGeo.dispose();

    const spireRibbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rSpireBase * (0.76 - 0.52 * t) + 0.04 * S,
        0.35 * S, L.spireH * 0.76,
        { turns: 1.5, samples: 24, thickness: 0.06 * S, width: 0.14 * S, embed: 0.015 * S }
    );
    const spireRibbon = makeMesh('tower_spire_helical_trim', spireRibbonGeo, matStone);
    spireRibbon.position.set(spireX, spireBaseY, spireZ);
    animGroup.add(spireRibbon);
    spireRibbonGeo.dispose();

    const crossArmGeo = makeRoundedBox(1.35 * S, 0.10 * S, 0.12 * S, 0.02 * S, 1, 2.4);
    const crossArm1 = makeMesh('tower_spire_crossarm_1', crossArmGeo, matTrim);
    crossArm1.position.set(spireX, spireBaseY + L.spireH * 0.56, spireZ);
    const crossArm2 = makeMesh('tower_spire_crossarm_2', crossArmGeo, matTrim);
    crossArm2.position.set(spireX, spireBaseY + L.spireH * 0.74, spireZ);
    crossArm2.rotation.y = Math.PI * 0.5;
    crossArm2.scale.set(0.72, 1, 1);
    animGroup.add(crossArm1, crossArm2);
    crossArmGeo.dispose();

    const spireTipY = spireBaseY + L.spireH;
    const beacon = markNamedPart(makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(spireX, spireTipY + L.rBeacon * 0.75, spireZ);
    animGroup.add(beacon);

    // 5. Optional Plaza Floodlights & Rooftop Corner Beacons
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.46 * S, 0.76 * S, 0.46 * S, 0.07 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.36], [0.84, 0.36], [-0.84, -0.80], [0.84, -0.80]]) {
            const bollard = makeMesh(`tower_plaza_floodlight_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lampGeo, matDark);
            placeOnPlinth(bollard, plinth, { xRatio: fx, zRatio: fz, margin: 0.22 * S, embed: 0.04 * S });
            animGroup.add(bollard);
            const lens = makeMesh(`tower_plaza_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(bollard.position.x, bollard.position.y + 0.44 * S, bollard.position.z);
            animGroup.add(lens);
        }
        for (const sx of [-1, 1]) {
            const rBeacon = makeMesh(`tower_roof_marker_${sx > 0 ? 'l' : 'r'}`, lensGeo, matGlow, false);
            rBeacon.position.set(sx * (topTierW * 0.40), roofDeckY + 0.14 * S, topTierD * 0.40);
            animGroup.add(rBeacon);
        }
        lampGeo.dispose(); lensGeo.dispose();
    }

    // 6. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.podiumD * 0.5 + 0.92 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [topTierW * 0.16, roofDeckY + 0.26 * S, 0.06 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('wall_mount', animGroup, [0, podiumBaseY + 3.42 * S, L.podiumD * 0.5 + 0.30 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, podiumCore, entryPortal], { name: 'col_tower_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(tierColliderNodes, { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([crownCore, spireMast, beacon], { name: 'col_tower_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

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