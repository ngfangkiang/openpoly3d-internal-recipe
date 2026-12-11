// Asset: lighthouse_tower | Pack: airport_port | OpenPoly3D V1.0 Recipe
// Monumental 28.8m coastal harbor lighthouse landmark with rotating Fresnel beacon,
// recessed masonry vestibule, spiral stairwell windows, corbelled gallery, and optional keeper annex.

export const meta = {
    id: 'lighthouse_tower',
    name: 'Harbor Lighthouse Tower',
    pack: 'airport_port',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'maritime_navigation'],
    sceneTags: ['landmark', 'lighthouse', 'tower', 'port', 'harbor', 'coastal', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_stripe', options: ['crimson_stripe', 'navy_harbor', 'weathered_stone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.15, step: 0.05 },
        hasKeeperAnnex: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Harbor Beacon',
            values: { colorway: 'crimson_stripe', accentColor: '', spireRatio: 1.0, hasKeeperAnnex: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Coastal Keep',
            values: { colorway: 'weathered_stone', accentColor: '', spireRatio: 0.88, hasKeeperAnnex: false, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Maritime Citadel',
            values: { colorway: 'crimson_stripe', accentColor: '', spireRatio: 1.15, hasKeeperAnnex: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Midnight Harbor Watch',
            values: { colorway: 'navy_harbor', accentColor: '#FF9E2C', spireRatio: 1.05, hasKeeperAnnex: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solitary Navy Spire',
            values: { colorway: 'navy_harbor', accentColor: '#00E5FF', spireRatio: 1.0, hasKeeperAnnex: false, hasFloodlights: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['harbor_cargo_crane', 'coastal_breakwater_pier', 'harbor_tugboat', 'port_radar_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeFlaredRoof, evalFlaredRoofY, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_stripe', 'navy_harbor', 'weathered_stone'], 'crimson_stripe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.88, 1.15, 1.0);
    const hasKeeperAnnex = options.hasKeeperAnnex !== undefined ? Boolean(options.hasKeeperAnnex) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasKeeperAnnex, hasFloodlights, nightMode, scale: S });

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
        crimson_stripe: {
            primary: '#F4EFE4',
            stripe: '#C4383E',
            stone: '#8B9098',
            darkStone: '#4B525C',
            roof: '#8A2B31',
            iron: '#2E343D',
            brass: '#D4A24C',
            wood: '#6E4726',
            glow: '#FFAE38',
            winGlow: '#FFBF66'
        },
        navy_harbor: {
            primary: '#EDF2F6',
            stripe: '#244A7A',
            stone: '#7E8894',
            darkStone: '#3E4754',
            roof: '#1E3A5E',
            iron: '#28303B',
            brass: '#D9AE5B',
            wood: '#5E3D22',
            glow: '#00E5FF',
            winGlow: '#FFD27D'
        },
        weathered_stone: {
            primary: '#C9C0B0',
            stripe: '#6F6658',
            stone: '#847F76',
            darkStone: '#4D4B47',
            roof: '#3B5E52',
            iron: '#363A3E',
            brass: '#B89048',
            wood: '#5C4028',
            glow: '#FF9E2C',
            winGlow: '#FFB85C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_stripe;
    const beaconHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        hasKeeperAnnex,
        hasFloodlights,
        footingW: 10.6 * S,
        footingH: 0.62 * S,
        plinthW: 9.4 * S,
        plinthH: 1.60 * S,
        copingW: 9.68 * S,
        copingH: 0.24 * S,
        rPodiumBot: 3.92 * S,
        rPodiumTop: 3.50 * S,
        podiumH: 2.40 * S,
        rShaftBot: 3.22 * S,
        rShaftTop: 1.88 * S,
        shaftH: 16.8 * S * spireRatio,
        galleryH: 1.15 * S,
        rGallery: 2.66 * S,
        rRail: 2.50 * S,
        railH: 1.08 * S,
        lanternParapetH: 1.05 * S,
        lanternGlassH: 2.15 * S,
        rLanternParapet: 1.78 * S,
        rLanternGlass: 1.66 * S,
        domeH: 2.20 * S,
        rDome: 1.88 * S,
        finialH: 1.45 * S,
        annexW: 3.60 * S,
        annexH: 2.75 * S,
        annexD: 4.20 * S,
        annexX: -3.55 * S,
        annexZ: -0.35 * S
    });

    const shaftBaseY = L.plinthH + L.podiumH - 0.06 * S;
    const galleryBaseY = shaftBaseY + L.shaftH - 0.06 * S;
    const galleryDeckTopY = galleryBaseY + L.galleryH + 0.16 * S;
    const lanternBaseY = galleryDeckTopY - 0.04 * S;
    const lanternGlassBotY = lanternBaseY + L.lanternParapetH;
    const domeBaseY = lanternGlassBotY + L.lanternGlassH - 0.04 * S;
    const finialBaseY = domeBaseY + L.domeH - 0.05 * S;

    const evalShaftRadius = (t) => L.rShaftBot + (L.rShaftTop - L.rShaftBot) * t;

    const matPrimary = makeMat('mat_lh_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.72,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_lh_stripe', 'secondary_trim', {
        color: pal.stripe,
        roughness: 0.54,
        metalness: 0.05,
        weathering: roleProfile.weatheringPreset
    });
    const matRoof = makeMat('mat_lh_roof', 'secondary_trim', {
        color: pal.roof,
        roughness: 0.44,
        metalness: 0.18,
        hdrMetalness: 0.48
    });
    const matStone = makeMat('mat_lh_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone'
    });
    const matDarkStone = makeMat('mat_lh_dark_stone', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.90,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone'
    });
    const matWood = makeMat('mat_lh_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_lh_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_lh_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_lh_glass', 'glass_clear', {
        color: '#BCE8FA',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_lh_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matWinGlow = makeMat('mat_lh_window_glow', 'emissive_core', {
        color: pal.winGlow,
        roughness: 0.14,
        metalness: 0.06,
        emissive: pal.winGlow,
        emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: pal.winGlow,
        dayEmissiveIntensity: 0.16,
        nightEmissive: pal.winGlow,
        nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_stripe;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lh_primary) matByName.mat_lh_primary.color.set(p.primary);
        if (matByName.mat_lh_stripe) matByName.mat_lh_stripe.color.set(p.stripe);
        if (matByName.mat_lh_roof) matByName.mat_lh_roof.color.set(p.roof);
        if (matByName.mat_lh_stone) matByName.mat_lh_stone.color.set(p.stone);
        if (matByName.mat_lh_dark_stone) matByName.mat_lh_dark_stone.color.set(p.darkStone);
        if (matByName.mat_lh_wood) matByName.mat_lh_wood.color.set(p.wood);
        if (matByName.mat_lh_iron) matByName.mat_lh_iron.color.set(p.iron);
        if (matByName.mat_lh_brass) matByName.mat_lh_brass.color.set(p.brass);
        if (matByName.mat_lh_beacon) {
            matByName.mat_lh_beacon.color.set(g);
            setDayEmissive(matByName.mat_lh_beacon, g, 0.45);
            setNightEmissive(matByName.mat_lh_beacon, g, 1.85);
        }
        if (matByName.mat_lh_window_glow) {
            matByName.mat_lh_window_glow.color.set(p.winGlow);
            setDayEmissive(matByName.mat_lh_window_glow, p.winGlow, 0.16);
            setNightEmissive(matByName.mat_lh_window_glow, p.winGlow, 1.35);
        }
    });

    const segTower = lodSeg(18, 12);
    const segSmall = lodSeg(10, 8);

    // 1. Stepped Seawall Plinth & Mooring Bollards
    const footing = markNamedPart(makeMesh('lighthouse_seawall_footing', makeRoundedBox(L.footingW, L.footingH, L.footingW, 0.14 * S, 2, 2.4), matDarkStone));
    footing.position.set(0, L.footingH * 0.5, 0);
    animGroup.add(footing);

    const plinth = markNamedPart(makeMesh('lighthouse_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, 2.45), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const coping = makeMesh('lighthouse_plinth_coping', makeRoundedBox(L.copingW, L.copingH, L.copingW, 0.06 * S, 1, 2.4), matDarkStone);
    coping.position.set(0, L.plinthH + L.copingH * 0.5 - 0.04 * S, 0);
    animGroup.add(coping);

    const stepW = [3.6 * S, 3.24 * S, 2.88 * S];
    const stepD = [1.45 * S, 1.05 * S, 0.65 * S];
    const stepH = [0.54 * S, 0.54 * S, 0.54 * S];
    for (let si = 0; si < 3; si++) {
        const stGeo = makeRoundedBox(stepW[si], stepH[si], stepD[si], 0.05 * S, 1, 2.4);
        const stMesh = makeMesh(`lighthouse_entry_step_${si + 1}`, stGeo, si % 2 === 0 ? matStone : matDarkStone);
        stMesh.position.set(0, stepH[si] * (si + 0.5), L.plinthW * 0.5 + stepD[si] * 0.5 - 0.04 * S);
        animGroup.add(stMesh);
        stGeo.dispose();
    }

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.28 * S, 0.14 * S], [0.20 * S, 0.18 * S],
        [0.18 * S, 0.62 * S], [0.26 * S, 0.68 * S], [0.26 * S, 0.80 * S], [0.16 * S, 0.86 * S], [0, 0.86 * S]
    ], segSmall);
    for (const [bx, bz, tag] of [[-0.86, 0.86, 'fl'], [0.86, 0.86, 'fr'], [-0.86, -0.86, 'bl'], [0.86, -0.86, 'br']]) {
        const bol = makeMesh(`lighthouse_mooring_bollard_${tag}`, bollardGeo, matIron);
        placeOnPlinth(bol, plinth, { xRatio: bx, zRatio: bz, margin: 0.36 * S, embed: 0.05 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // 2. Masonry Base Podium & Recessed Entrance Vestibule
    const podiumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPodiumBot + 0.12 * S, 0],
        [L.rPodiumBot + 0.12 * S, 0.36 * S],
        [L.rPodiumBot, 0.44 * S],
        [L.rPodiumTop, L.podiumH - 0.28 * S],
        [L.rPodiumTop + 0.20 * S, L.podiumH - 0.22 * S],
        [L.rPodiumTop + 0.20 * S, L.podiumH],
        [0, L.podiumH]
    ], segTower));
    const podium = markNamedPart(makeMesh('lighthouse_podium_drum', podiumGeo, matDarkStone));
    podium.position.set(0, L.plinthH - 0.05 * S, 0);
    animGroup.add(podium);
    podiumGeo.dispose();

    const porchW = 2.55 * S;
    const porchH = 2.48 * S;
    const porchD = 1.15 * S;
    const porchZ = L.rPodiumBot - 0.22 * S;
    const porchHost = markNamedPart(makeMesh('lighthouse_entry_porch', makeRoundedBox(porchW, porchH, porchD, 0.08 * S, 2, 2.4), matStone));
    porchHost.position.set(0, L.plinthH + porchH * 0.5 - 0.04 * S, porchZ);
    animGroup.add(porchHost);

    const vestibule = markNamedPart(makeMesh('lighthouse_entry_vestibule', makeRecessedPanel(1.88 * S, 2.02 * S, 0.58 * S, 0.24 * S, 0.36 * S, 0.04 * S), matDarkStone));
    vestibule.position.set(0, L.plinthH + 1.00 * S, porchZ + porchD * 0.5 + 0.04 * S);
    animGroup.add(vestibule);

    const doorMesh = markNamedPart(makeMesh('lighthouse_entry_door', makeRoundedBox(1.34 * S, 1.72 * S, 0.16 * S, 0.04 * S, 1, 2.4), matWood));
    doorMesh.position.set(0, L.plinthH + 0.94 * S, porchZ + porchD * 0.5 + 0.02 * S);
    animGroup.add(doorMesh);

    const doorHandle = makeMesh('lighthouse_door_handle', new THREE.SphereGeometry(0.08 * S, 8, 6), matBrass);
    doorHandle.position.set(0.46 * S, L.plinthH + 0.96 * S, porchZ + porchD * 0.5 + 0.14 * S);
    animGroup.add(doorHandle);

    const lintelCap = makeMesh('lighthouse_porch_lintel', makeRoundedBox(porchW + 0.34 * S, 0.34 * S, porchD + 0.26 * S, 0.06 * S, 1, 2.4), matDarkStone);
    lintelCap.position.set(0, L.plinthH + porchH + 0.10 * S, porchZ + 0.04 * S);
    animGroup.add(lintelCap);

    const signBoard = makeMesh('lighthouse_plaque_board', makeRoundedBox(2.20 * S, 0.58 * S, 0.18 * S, 0.04 * S, 1, 2.4), matIron);
    signBoard.position.set(0, L.plinthH + porchH + 0.52 * S, porchZ + porchD * 0.5 - 0.06 * S);
    animGroup.add(signBoard);

    const matPlaque = makeCanvasDecal('mat_lh_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        drawCivilizationMotif(ctx2d, h - 28, h - 28, 'maritime_compass', {
            bgColor: '#1D242E',
            primaryColor: pal.brass,
            accentColor: beaconHex,
            transparentBg: true
        });
        ctx2d.fillStyle = '#F4EFE4';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HARBOR LIGHT 04', w * 0.58, h * 0.52, w * 0.68);
    }, { width: 512, height: 160, dayEmissive: pal.winGlow, dayEmissiveIntensity: 0.18, nightEmissive: pal.winGlow, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('lighthouse_harbor_plaque', signBoard, matPlaque, [2.04 * S, 0.48 * S], {
        face: '+z',
        surfaceOffset: 0.018 * S,
        parent: animGroup
    });

    const entryLamp = makeMesh('lighthouse_porch_lantern', new THREE.SphereGeometry(0.16 * S, 8, 6), matWinGlow, false);
    entryLamp.position.set(0, L.plinthH + porchH - 0.18 * S, porchZ + porchD * 0.5 + 0.28 * S);
    animGroup.add(entryLamp);

    // 3. Tapered Striated Tower Shaft (5 Interlocking Painted & Stripe Drums)
    const bandCount = 5;
    const bandH = L.shaftH / bandCount;
    for (let bi = 0; bi < bandCount; bi++) {
        const t0 = bi / bandCount;
        const t1 = (bi + 1) / bandCount;
        const isStripe = bi % 2 === 1;
        const rReveal = isStripe ? 0.032 * S : 0;
        const r0 = evalShaftRadius(t0) + rReveal;
        const r1 = evalShaftRadius(t1) + rReveal;
        const y0 = shaftBaseY + bi * bandH - (bi > 0 ? 0.04 * S : 0);
        const y1 = shaftBaseY + (bi + 1) * bandH + (bi < bandCount - 1 ? 0.02 * S : 0);
        const drumGeo = makeLatheProfile([
            [0, 0],
            [r0, 0],
            [r1, y1 - y0],
            [0, y1 - y0]
        ], segTower);
        const drum = markNamedPart(makeMesh(`lighthouse_shaft_band_${bi + 1}`, drumGeo, isStripe ? matStripe : matPrimary));
        drum.position.set(0, y0, 0);
        animGroup.add(drum);
        drumGeo.dispose();
    }

    // Proud masonry belt courses & lightning conduit
    for (const [ci, tRing] of [[1, 0.38], [2, 0.78]]) {
        const rRing = evalShaftRadius(tRing) + 0.14 * S;
        const ringGeo = makeLatheProfile([
            [0, 0], [rRing - 0.06 * S, 0], [rRing, 0.08 * S], [rRing, 0.24 * S], [rRing - 0.06 * S, 0.32 * S], [0, 0.32 * S]
        ], segTower);
        const ring = makeMesh(`lighthouse_shaft_belt_${ci}`, ringGeo, matStone);
        ring.position.set(0, shaftBaseY + L.shaftH * tRing - 0.16 * S, 0);
        animGroup.add(ring);
        ringGeo.dispose();
    }

    const conduitGeo = wrapRibbonOnSurface((y, t) => evalShaftRadius(t) + 0.06 * S, shaftBaseY + 0.4 * S, shaftBaseY + L.shaftH - 0.4 * S, {
        turns: 0.65,
        samples: 26,
        thickness: 0.09 * S,
        width: 0.16 * S,
        embed: 0.02 * S,
        startDeg: 135
    });
    animGroup.add(markNamedPart(makeMesh('lighthouse_lightning_conduit', conduitGeo, matBrass)));
    conduitGeo.dispose();

    // 6 Spiral Stairwell Windows (covering front_34, sides, and back_34)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 1.24 * S, 0.34 * S, 0.12 * S, 0.18 * S, 0.03 * S);
    const winSillGeo = makeRoundedBox(0.94 * S, 0.16 * S, 0.44 * S, 0.03 * S, 1, 2.4);
    const winPaneGeo = makeRoundedBox(0.50 * S, 0.96 * S, 0.08 * S, 0.02 * S, 1, 2.4);
    const spiralSpecs = [
        [0.14, 0],
        [0.28, 72],
        [0.44, 155],
        [0.58, 228],
        [0.72, 305],
        [0.86, 18]
    ];
    for (let wi = 0; wi < spiralSpecs.length; wi++) {
        const [tWin, azDeg] = spiralSpecs[wi];
        const az = THREE.MathUtils.degToRad(azDeg);
        const wy = shaftBaseY + L.shaftH * tWin;
        const rSurf = evalShaftRadius(tWin) - 0.04 * S;
        const wx = Math.sin(az) * rSurf;
        const wz = Math.cos(az) * rSurf;

        const wFrame = makeMesh(`lighthouse_stair_win_frame_${wi + 1}`, winFrameGeo, matDarkStone);
        wFrame.position.set(wx, wy, wz);
        wFrame.rotation.y = az;
        animGroup.add(wFrame);

        const wSill = makeMesh(`lighthouse_stair_win_sill_${wi + 1}`, winSillGeo, matStone);
        wSill.position.set(Math.sin(az) * (rSurf + 0.04 * S), wy - 0.64 * S, Math.cos(az) * (rSurf + 0.04 * S));
        wSill.rotation.y = az;
        animGroup.add(wSill);

        const wPane = makeMesh(`lighthouse_stair_win_glass_${wi + 1}`, winPaneGeo, matWinGlow, false);
        wPane.position.set(Math.sin(az) * (rSurf + 0.08 * S), wy, Math.cos(az) * (rSurf + 0.08 * S));
        wPane.rotation.y = az;
        animGroup.add(wPane);
    }
    winFrameGeo.dispose();
    winSillGeo.dispose();
    winPaneGeo.dispose();

    // 4. Corbelled Gallery Deck & Cast-Iron Balustrade
    const corbelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaftTop + 0.08 * S, 0],
        [L.rShaftTop + 0.24 * S, L.galleryH * 0.35],
        [L.rGallery - 0.12 * S, L.galleryH * 0.78],
        [L.rGallery, L.galleryH],
        [L.rGallery + 0.08 * S, L.galleryH + 0.04 * S],
        [L.rGallery + 0.08 * S, L.galleryH + 0.22 * S],
        [0, L.galleryH + 0.22 * S]
    ], segTower));
    const galleryDeck = markNamedPart(makeMesh('lighthouse_gallery_deck', corbelGeo, matDarkStone));
    galleryDeck.position.set(0, galleryBaseY, 0);
    animGroup.add(galleryDeck);
    corbelGeo.dispose();

    const bracketGeo = makeRoundedBox(0.24 * S, 0.88 * S, 0.54 * S, 0.04 * S, 1, 2.4, 1.25);
    const postGeo = new THREE.CylinderGeometry(0.055 * S, 0.065 * S, L.railH, 6);
    const postCount = 12;
    for (let pi = 0; pi < postCount; pi++) {
        const ang = (pi / postCount) * Math.PI * 2;
        const br = makeMesh(`lighthouse_gallery_corbel_${pi + 1}`, bracketGeo, matStone);
        br.position.set(Math.sin(ang) * (L.rShaftTop + 0.26 * S), galleryBaseY + L.galleryH * 0.46, Math.cos(ang) * (L.rShaftTop + 0.26 * S));
        br.rotation.y = ang;
        animGroup.add(br);

        const post = makeMesh(`lighthouse_railing_post_${pi + 1}`, postGeo, matIron);
        post.position.set(Math.sin(ang) * L.rRail, galleryDeckTopY + L.railH * 0.5 - 0.04 * S, Math.cos(ang) * L.rRail);
        animGroup.add(post);
    }
    bracketGeo.dispose();
    postGeo.dispose();

    const topRailGeo = new THREE.TorusGeometry(L.rRail, 0.065 * S, 6, segTower);
    topRailGeo.rotateX(Math.PI * 0.5);
    const topRail = markNamedPart(makeMesh('lighthouse_gallery_handrail_top', topRailGeo, matIron));
    topRail.position.set(0, galleryDeckTopY + L.railH - 0.04 * S, 0);
    const midRail = makeMesh('lighthouse_gallery_handrail_mid', topRailGeo, matIron);
    midRail.position.set(0, galleryDeckTopY + L.railH * 0.52, 0);
    animGroup.add(topRail, midRail);
    topRailGeo.dispose();

    // Asymmetric Weather Vane Mast on +X Gallery Edge
    const vaneMast = markNamedPart(makeMesh('lighthouse_weather_mast', new THREE.CylinderGeometry(0.045 * S, 0.06 * S, 2.35 * S, 6), matBrass));
    vaneMast.position.set(L.rRail - 0.04 * S, galleryDeckTopY + 1.15 * S, 0.35 * S);
    animGroup.add(vaneMast);
    const vaneCross = makeMesh('lighthouse_weather_vane', makeRoundedBox(0.95 * S, 0.14 * S, 0.06 * S, 0.02 * S, 1, 2.4), matBrass);
    vaneCross.position.set(L.rRail - 0.04 * S, galleryDeckTopY + 2.18 * S, 0.35 * S);
    vaneCross.rotation.y = 0.42;
    animGroup.add(vaneCross);

    // 5. Lantern Room, Rotating Fresnel Beacon & Cupola Dome
    const parapetGeo = makeLatheProfile([
        [0, 0],
        [L.rLanternParapet + 0.06 * S, 0],
        [L.rLanternParapet + 0.06 * S, 0.16 * S],
        [L.rLanternParapet, 0.20 * S],
        [L.rLanternParapet, L.lanternParapetH - 0.12 * S],
        [L.rLanternParapet + 0.08 * S, L.lanternParapetH - 0.08 * S],
        [L.rLanternParapet + 0.08 * S, L.lanternParapetH],
        [0, L.lanternParapetH]
    ], segTower);
    const parapet = markNamedPart(makeMesh('lighthouse_lantern_parapet', parapetGeo, matIron));
    parapet.position.set(0, lanternBaseY, 0);
    animGroup.add(parapet);
    parapetGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rLanternGlass, 0],
        [L.rLanternGlass, L.lanternGlassH],
        [0, L.lanternGlassH]
    ], segTower);
    const lanternGlass = markNamedPart(makeMesh('lighthouse_lantern_glass', glassGeo, matGlass, false));
    lanternGlass.position.set(0, lanternGlassBotY - 0.02 * S, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const mullionGeo = makeRoundedBox(0.11 * S, L.lanternGlassH + 0.08 * S, 0.14 * S, 0.02 * S, 1, 2.4);
    for (let mi = 0; mi < 8; mi++) {
        const ang = (mi / 8) * Math.PI * 2 + Math.PI / 8;
        const mul = makeMesh(`lighthouse_lantern_mullion_${mi + 1}`, mullionGeo, matIron);
        mul.position.set(Math.sin(ang) * (L.rLanternGlass + 0.05 * S), lanternGlassBotY + L.lanternGlassH * 0.5, Math.cos(ang) * (L.rLanternGlass + 0.05 * S));
        mul.rotation.y = ang;
        animGroup.add(mul);
    }
    mullionGeo.dispose();

    // Rotating Fresnel Lens Assembly (Zeroed Rest Pose Rotary Pivot)
    const beaconCenterY = lanternGlassBotY + L.lanternGlassH * 0.48;
    const beaconRotorPivot = mountPivotAtLocal('beacon_rotor_pivot', animGroup, [0, beaconCenterY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y' }
    });

    const lensPedestalGeo = makeLatheProfile([
        [0, -0.95 * S], [0.72 * S, -0.95 * S], [0.58 * S, -0.62 * S], [0.44 * S, -0.52 * S], [0, -0.52 * S]
    ], segSmall);
    beaconRotorPivot.add(makeMesh('beacon_turntable_base', lensPedestalGeo, matBrass));
    lensPedestalGeo.dispose();

    const coreMesh = markNamedPart(makeMesh('beacon_core', new THREE.SphereGeometry(0.56 * S, 12, 10), matBeacon, false));
    beaconRotorPivot.add(coreMesh);

    const lensRingGeo = new THREE.TorusGeometry(0.68 * S, 0.10 * S, 8, 14);
    for (const [li, lz] of [[1, 0.46 * S], [2, -0.46 * S]]) {
        const fRing = makeMesh(`beacon_fresnel_ring_${li}`, lensRingGeo, matBrass);
        fRing.position.set(0, 0, lz);
        beaconRotorPivot.add(fRing);
    }
    lensRingGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.76 * S, 0.05 * S, 6, 14);
    cageRingGeo.rotateX(Math.PI * 0.5);
    const cageTop = makeMesh('beacon_cage_top', cageRingGeo, matBrass);
    cageTop.position.set(0, 0.58 * S, 0);
    const cageBot = makeMesh('beacon_cage_bot', cageRingGeo, matBrass);
    cageBot.position.set(0, -0.52 * S, 0);
    beaconRotorPivot.add(cageTop, cageBot);
    cageRingGeo.dispose();

    // Cupola Dome, Ribs & Lightning Finial
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDome + 0.14 * S, 0],
        [L.rDome + 0.14 * S, 0.22 * S],
        [L.rDome, 0.30 * S],
        [L.rDome * 0.92, L.domeH * 0.34],
        [L.rDome * 0.68, L.domeH * 0.68],
        [L.rDome * 0.34, L.domeH * 0.92],
        [0.24 * S, L.domeH],
        [0, L.domeH]
    ], segTower));
    const cupola = markNamedPart(makeMesh('lighthouse_cupola_dome', domeGeo, matRoof));
    cupola.position.set(0, domeBaseY, 0);
    animGroup.add(cupola);
    domeGeo.dispose();

    const ventBall = makeMesh('lighthouse_ventilator_ball', new THREE.SphereGeometry(0.32 * S, 10, 8), matBrass);
    ventBall.position.set(0, finialBaseY + 0.22 * S, 0);
    animGroup.add(ventBall);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.09 * S, 0.35 * S], [0.05 * S, L.finialH - 0.18 * S], [0.02 * S, L.finialH], [0, L.finialH]
    ], segSmall);
    const finial = markNamedPart(makeMesh('lighthouse_lightning_finial', finialGeo, matBrass));
    finial.position.set(0, finialBaseY + 0.36 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const topBeacon = makeMesh('lighthouse_aviation_beacon', new THREE.SphereGeometry(0.18 * S, 8, 6), matBeacon, false);
    topBeacon.position.set(0, finialBaseY + L.finialH + 0.34 * S, 0);
    animGroup.add(topBeacon);

    // 6. Optional Keeper's Asymmetric Stone Annex & Chimney
    const annexNodes = [];
    if (hasKeeperAnnex) {
        const annexBaseY = L.plinthH - 0.04 * S;
        const annexBody = markNamedPart(makeMesh('lighthouse_keeper_annex', makeRoundedBox(L.annexW, L.annexH, L.annexD, 0.10 * S, 2, 2.45), matPrimary));
        annexBody.position.set(L.annexX, annexBaseY + L.annexH * 0.5, L.annexZ);
        animGroup.add(annexBody);
        annexNodes.push(annexBody);

        const annexPlinthTrim = makeMesh('lighthouse_annex_plinth_trim', makeRoundedBox(L.annexW + 0.18 * S, 0.56 * S, L.annexD + 0.18 * S, 0.06 * S, 1, 2.4), matDarkStone);
        annexPlinthTrim.position.set(L.annexX, annexBaseY + 0.28 * S, L.annexZ);
        animGroup.add(annexPlinthTrim);

        const roofPitchH = 1.45 * S;
        const roofGeo = makeFlaredRoof(L.annexW + 0.56 * S, roofPitchH, L.annexD + 0.56 * S, 0.22 * S, 0.06, { ridgeAxis: 'z' });
        const annexRoof = markNamedPart(makeMesh('lighthouse_annex_roof', roofGeo, matRoof));
        annexRoof.position.set(L.annexX, annexBaseY + L.annexH - 0.06 * S, L.annexZ);
        animGroup.add(annexRoof);
        annexNodes.push(annexRoof);
        roofGeo.dispose();

        const chimLocalX = -L.annexW * 0.34;
        const chimLocalZ = -L.annexD * 0.26;
        const roofYAtChim = evalFlaredRoofY(chimLocalX, chimLocalZ, L.annexW + 0.56 * S, roofPitchH, L.annexD + 0.56 * S, 0.06, 'z');
        const chimH = 2.05 * S;
        const chimney = markNamedPart(makeMesh('lighthouse_annex_chimney', makeRoundedBox(0.72 * S, chimH, 0.72 * S, 0.06 * S, 1, 2.4), matDarkStone));
        chimney.position.set(L.annexX + chimLocalX, annexBaseY + L.annexH + roofYAtChim + chimH * 0.32, L.annexZ + chimLocalZ);
        animGroup.add(chimney);

        const chimCap = makeMesh('lighthouse_chimney_cap', makeRoundedBox(0.88 * S, 0.20 * S, 0.88 * S, 0.04 * S, 1, 2.4), matIron);
        chimCap.position.set(chimney.position.x, chimney.position.y + chimH * 0.5 + 0.06 * S, chimney.position.z);
        animGroup.add(chimCap);

        // Front & Back Annex Windows
        const aWinFrameGeo = makeRecessedPanel(1.10 * S, 1.15 * S, 0.26 * S, 0.14 * S, 0.14 * S, 0.03 * S);
        const aWinGlassGeo = makeRoundedBox(0.82 * S, 0.88 * S, 0.08 * S, 0.02 * S, 1, 2.4);
        for (const [sz, tag] of [[1, 'front'], [-1, 'back']]) {
            const wf = makeMesh(`lighthouse_annex_win_${tag}`, aWinFrameGeo, matDarkStone);
            wf.position.set(L.annexX - 0.35 * S, annexBaseY + L.annexH * 0.54, L.annexZ + sz * (L.annexD * 0.5 + 0.04 * S));
            if (sz < 0) wf.rotation.y = Math.PI;
            animGroup.add(wf);

            const wg = makeMesh(`lighthouse_annex_glass_${tag}`, aWinGlassGeo, matWinGlow, false);
            wg.position.set(L.annexX - 0.35 * S, annexBaseY + L.annexH * 0.54, L.annexZ + sz * (L.annexD * 0.5 + 0.06 * S));
            animGroup.add(wg);
        }
        aWinFrameGeo.dispose();
        aWinGlassGeo.dispose();
    }

    // 7. Optional Harbor Floodlights & Gallery Foghorn
    if (hasFloodlights) {
        const lampBodyGeo = makeRoundedBox(0.48 * S, 0.62 * S, 0.48 * S, 0.06 * S, 1, 2.4);
        const lampLensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        for (const [fx, fz, tag] of [[-0.68, 0.78, 'fl'], [0.68, 0.78, 'fr'], [-0.68, -0.78, 'bl'], [0.68, -0.78, 'br']]) {
            if (hasKeeperAnnex && fx < 0 && fz < 0) continue;
            const post = makeMesh(`lighthouse_floodlight_${tag}`, lampBodyGeo, matIron);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`lighthouse_flood_lens_${tag}`, lampLensGeo, matBeacon, false);
            lens.position.set(post.position.x, post.position.y + 0.36 * S, post.position.z);
            animGroup.add(lens);
        }
        lampBodyGeo.dispose();
        lampLensGeo.dispose();

        // Twin Brass Diaphone Foghorn on +X Gallery Parapet
        const hornGeo = makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.12 * S, 0.42 * S], [0.24 * S, 0.78 * S], [0.34 * S, 0.96 * S], [0, 0.96 * S]
        ], segSmall);
        hornGeo.rotateZ(-Math.PI * 0.5);
        for (const [hi, hz] of [[1, -0.22 * S], [2, 0.22 * S]]) {
            const horn = makeMesh(`lighthouse_foghorn_${hi}`, hornGeo, matBrass);
            horn.position.set(L.rLanternParapet + 0.02 * S, lanternBaseY + 0.55 * S, hz);
            animGroup.add(horn);
        }
        hornGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, porchZ + porchD * 0.5 + 0.75 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, finialBaseY + L.finialH + 0.56 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('beacon_fx', beaconRotorPivot, [0, 0, 0.62 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([footing, plinth, podium, porchHost], { name: 'col_lighthouse_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([galleryDeck, parapet, cupola], { name: 'col_lighthouse_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasKeeperAnnex && annexNodes.length > 0) {
        addAutoCollider(annexNodes, { name: 'col_lighthouse_annex', type: 'box', parentNode: animGroup, layer: 'architecture' });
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