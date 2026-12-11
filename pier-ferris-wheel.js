// Asset: pier_ferris_wheel | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama (+ rotor_pivot autonomous wheel joint)
// Height: ~28.8m (24-34m monumental range) | Front: +Z boardwalk boarding deck

export const meta = {
    id: 'pier_ferris_wheel',
    name: 'Pier Ferris Wheel',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 10.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'coastal_attraction'],
    sceneTags: ['landmark', 'ferris_wheel', 'pier', 'boardwalk', 'carnival', 'coastal', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_carnival', options: ['coastal_carnival', 'sunset_gold', 'harbor_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wheelRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        gondolaCount: { type: 'number', group: 'structure', default: 12, min: 8, max: 16, step: 2 },
        hasPierLights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Coastal Carnival Wheel', values: { colorway: 'coastal_carnival', accentColor: '', wheelRatio: 1.0, gondolaCount: 12, hasPierLights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Harbor Wheel', values: { colorway: 'harbor_navy', accentColor: '', wheelRatio: 0.9, gondolaCount: 8, hasPierLights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Boardwalk Giant', values: { colorway: 'sunset_gold', accentColor: '', wheelRatio: 1.12, gondolaCount: 16, hasPierLights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Neon Pier Night', values: { colorway: 'coastal_carnival', accentColor: '#FF9E2C', wheelRatio: 1.02, gondolaCount: 12, hasPierLights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Harbor Minimalist', values: { colorway: 'harbor_navy', accentColor: '#00E5FF', wheelRatio: 1.06, gondolaCount: 10, hasPierLights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['boardwalk_ticket_booth', 'coastal_lighthouse_tower', 'pier_wooden_deck_segment', 'harbor_promenade_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeFlaredRoof, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, placeOnPlinth,
        bakeConvexEdgeHighlight, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_carnival', 'sunset_gold', 'harbor_navy'], 'coastal_carnival');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wheelRatio = clamp(options.wheelRatio, 0.9, 1.12, 1.0);
    const rawGondolas = clampInt(options.gondolaCount, 8, 16, 12);
    const gondolaCount = rawGondolas % 2 === 0 ? rawGondolas : rawGondolas + 1;
    const hasPierLights = options.hasPierLights !== undefined ? Boolean(options.hasPierLights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, wheelRatio, gondolaCount, hasPierLights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        coastal_carnival: {
            steel: '#F4F1EA',
            iron: '#3A4656',
            brass: '#D9A74A',
            cabinA: '#D94350',
            cabinB: '#2E7CC9',
            wood: '#9E7047',
            darkWood: '#634329',
            concrete: '#8A9099',
            glow: '#FFAE42'
        },
        sunset_gold: {
            steel: '#EFE6D5',
            iron: '#453A36',
            brass: '#E2A83B',
            cabinA: '#E86A33',
            cabinB: '#358597',
            wood: '#A6754B',
            darkWood: '#6A462B',
            concrete: '#948B80',
            glow: '#FFD166'
        },
        harbor_navy: {
            steel: '#DDE4EC',
            iron: '#28364A',
            brass: '#C99E4E',
            cabinA: '#2B5B84',
            cabinB: '#E05A47',
            wood: '#8F6A4A',
            darkWood: '#593F2A',
            concrete: '#7D8794',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_carnival;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rWheel = 10.6 * S * wheelRatio;
    const L = strictLayout({
        S,
        gondolaCount,
        hasPierLights,
        pilingH: 2.6 * S,
        rPiling: 0.34 * S,
        pierW: 18.2 * S,
        pierD: 12.4 * S,
        deckH: 0.62 * S,
        deckTopY: 3.22 * S,
        boardW: 13.4 * S,
        boardD: 7.8 * S,
        boardH: 0.76 * S,
        boardTopY: 3.98 * S,
        rWheel,
        rInner: rWheel * 0.62,
        rHub: 1.55 * S,
        wheelHalfZ: 1.28 * S,
        towerFootX: 6.1 * S,
        towerFootZ: 3.45 * S,
        hubBearingZ: 2.05 * S,
        hubY: 6.25 * S + rWheel,
        gondolaW: 1.32 * S,
        gondolaH: 1.62 * S,
        gondolaD: 1.55 * S,
        gondolaDrop: 1.18 * S,
        kioskW: 2.55 * S,
        kioskH: 2.65 * S,
        kioskD: 2.25 * S,
        kioskX: 6.85 * S,
        kioskZ: 3.85 * S
    });

    const matWood = makeMat('mat_fw_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood' });
    const matDarkWood = makeMat('mat_fw_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'wood' });
    const matConcrete = makeMat('mat_fw_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone' });
    const matSteel = makeMat('mat_fw_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84 });
    const matIron = makeMat('mat_fw_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_fw_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matCabinA = makeMat('mat_fw_cabin_a', 'primary_surface', { color: pal.cabinA, roughness: 0.42, metalness: 0.04 });
    const matCabinB = makeMat('mat_fw_cabin_b', 'secondary_trim', { color: pal.cabinB, roughness: 0.44, metalness: 0.04 });
    const matGlass = makeMat('mat_fw_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false,
        dayEmissive: '#386078', dayEmissiveIntensity: 0.06,
        nightEmissive: '#FFD699', nightEmissiveIntensity: 0.65
    });
    const matGlow = makeMat('mat_fw_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_carnival;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fw_steel) matByName.mat_fw_steel.color.set(p.steel);
        if (matByName.mat_fw_iron) matByName.mat_fw_iron.color.set(p.iron);
        if (matByName.mat_fw_brass) matByName.mat_fw_brass.color.set(p.brass);
        if (matByName.mat_fw_cabin_a) matByName.mat_fw_cabin_a.color.set(p.cabinA);
        if (matByName.mat_fw_cabin_b) matByName.mat_fw_cabin_b.color.set(p.cabinB);
        if (matByName.mat_fw_wood) matByName.mat_fw_wood.color.set(p.wood);
        if (matByName.mat_fw_dark_wood) matByName.mat_fw_dark_wood.color.set(p.darkWood);
        if (matByName.mat_fw_concrete) matByName.mat_fw_concrete.color.set(p.concrete);
        if (matByName.mat_fw_glow) {
            matByName.mat_fw_glow.color.set(g);
            setDayEmissive(matByName.mat_fw_glow, g, 0.32);
            setNightEmissive(matByName.mat_fw_glow, g, 1.75);
        }
    });

    // 1. Pier Pilings, Concrete Footings & Timber Boardwalk Deck
    const pilingGeo = new THREE.CylinderGeometry(L.rPiling * 0.92, L.rPiling * 1.06, L.pilingH + 0.16 * S, 8);
    const footingGeo = makeRoundedBox(L.rPiling * 2.9, 0.44 * S, L.rPiling * 2.9, 0.08 * S, 1, 2.4);
    const pilingXs = [-L.pierW * 0.42, -L.pierW * 0.14, L.pierW * 0.14, L.pierW * 0.42];
    const pilingZs = [-L.pierD * 0.38, 0, L.pierD * 0.38];
    for (let xi = 0; xi < pilingXs.length; xi++) {
        for (let zi = 0; zi < pilingZs.length; zi++) {
            const px = pilingXs[xi];
            const pz = pilingZs[zi];
            const foot = makeMesh(`pier_footing_${xi}_${zi}`, footingGeo, matConcrete);
            foot.position.set(px, 0.22 * S, pz);
            animGroup.add(foot);

            const pile = makeMesh(`pier_piling_${xi}_${zi}`, pilingGeo, matDarkWood);
            pile.position.set(px, L.pilingH * 0.5 + 0.08 * S, pz);
            animGroup.add(pile);
        }
    }
    pilingGeo.dispose();
    footingGeo.dispose();

    // Diagonal piling cross-braces on outer bays
    for (const pz of [-L.pierD * 0.38, L.pierD * 0.38]) {
        const tag = pz > 0 ? 'f' : 'b';
        for (let xi = 0; xi < pilingXs.length - 1; xi++) {
            makeStrutBetween(
                `pier_brace_${tag}_${xi}`,
                [pilingXs[xi], 0.65 * S, pz],
                [pilingXs[xi + 1], L.pilingH - 0.25 * S, pz],
                0.11 * S, matDarkWood, { embed: 0.16 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Main pier structural beams & wooden boardwalk deck (stepped >= 0.16*S to prevent coplanar Z-fighting)
    const pierSubFrame = markNamedPart(makeMesh(
        'pier_subframe_apron',
        makeRoundedBox(L.pierW - 0.36 * S, 0.42 * S, L.pierD - 0.36 * S, 0.08 * S, 1, 2.4),
        matDarkWood
    ));
    pierSubFrame.position.set(0, L.pilingH - 0.05 * S, 0);
    animGroup.add(pierSubFrame);

    const pierDeck = markNamedPart(makeMesh(
        'pier_boardwalk_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.deckH, L.pierD, 0.12 * S, 2, 2.45)),
        matWood
    ));
    pierDeck.position.set(0, L.pilingH + L.deckH * 0.5, 0);
    animGroup.add(pierDeck);

    // Raised concrete & timber boarding platform under the wheel
    const boardPlinth = markNamedPart(makeMesh(
        'pier_boarding_platform',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.14 * S, 2, 2.45, 0.96)),
        matConcrete
    ));
    boardPlinth.position.set(0, L.deckTopY + L.boardH * 0.5 - 0.03 * S, 0);
    animGroup.add(boardPlinth);

    const boardTrim = makeMesh(
        'pier_boarding_coping',
        makeRoundedBox(L.boardW + 0.28 * S, 0.18 * S, L.boardD + 0.28 * S, 0.05 * S, 1, 2.4),
        matDarkWood
    );
    boardTrim.position.set(0, L.boardTopY - 0.08 * S, 0);
    animGroup.add(boardTrim);

    // Front (+Z) & back (-Z) stepped boarding stairs
    const stairStep1 = makeMesh('pier_entry_step_1', makeRoundedBox(4.4 * S, 0.38 * S, 1.35 * S, 0.06 * S, 1, 2.4), matWood);
    stairStep1.position.set(0, L.deckTopY + 0.17 * S, L.boardD * 0.5 + 0.62 * S);
    const stairStep2 = makeMesh('pier_entry_step_2', makeRoundedBox(4.0 * S, 0.36 * S, 0.85 * S, 0.06 * S, 1, 2.4), matWood);
    stairStep2.position.set(0, L.deckTopY + 0.52 * S, L.boardD * 0.5 + 0.34 * S);
    const backStep = makeMesh('pier_exit_step_back', makeRoundedBox(3.8 * S, 0.42 * S, 1.15 * S, 0.06 * S, 1, 2.4), matWood);
    backStep.position.set(0, L.deckTopY + 0.19 * S, -L.boardD * 0.5 - 0.52 * S);
    animGroup.add(stairStep1, stairStep2, backStep);

    // Pier perimeter wooden safety railings (front gap for entry + back full rail + side rails)
    const postGeo = makeRoundedBox(0.24 * S, 1.12 * S, 0.24 * S, 0.04 * S, 1, 2.4);
    const railPostPositions = [
        [-L.pierW * 0.47, L.pierD * 0.46], [-L.pierW * 0.24, L.pierD * 0.46],
        [L.pierW * 0.24, L.pierD * 0.46], [L.pierW * 0.47, L.pierD * 0.46],
        [-L.pierW * 0.47, -L.pierD * 0.46], [-L.pierW * 0.18, -L.pierD * 0.46],
        [L.pierW * 0.18, -L.pierD * 0.46], [L.pierW * 0.47, -L.pierD * 0.46],
        [-L.pierW * 0.47, 0], [L.pierW * 0.47, 0]
    ];
    for (let pi = 0; pi < railPostPositions.length; pi++) {
        const [rx, rz] = railPostPositions[pi];
        const post = makeMesh(`pier_rail_post_${pi + 1}`, postGeo, matDarkWood);
        post.position.set(rx, L.deckTopY + 0.52 * S, rz);
        animGroup.add(post);
    }
    postGeo.dispose();

    const railSegments = [
        [[-L.pierW * 0.47, L.deckTopY + 0.94 * S, L.pierD * 0.46], [-L.pierW * 0.24, L.deckTopY + 0.94 * S, L.pierD * 0.46]],
        [[L.pierW * 0.24, L.deckTopY + 0.94 * S, L.pierD * 0.46], [L.pierW * 0.47, L.deckTopY + 0.94 * S, L.pierD * 0.46]],
        [[-L.pierW * 0.47, L.deckTopY + 0.94 * S, -L.pierD * 0.46], [L.pierW * 0.47, L.deckTopY + 0.94 * S, -L.pierD * 0.46]],
        [[-L.pierW * 0.47, L.deckTopY + 0.94 * S, -L.pierD * 0.46], [-L.pierW * 0.47, L.deckTopY + 0.94 * S, L.pierD * 0.46]],
        [[L.pierW * 0.47, L.deckTopY + 0.94 * S, -L.pierD * 0.46], [L.pierW * 0.47, L.deckTopY + 0.94 * S, L.pierD * 0.46]]
    ];
    for (let ri = 0; ri < railSegments.length; ri++) {
        makeStrutBetween(`pier_top_rail_${ri + 1}`, railSegments[ri][0], railSegments[ri][1], 0.09 * S, matSteel, { embed: 0.08 * S, radialSeg: 6, parent: animGroup });
    }

    // 2. Hero Asymmetry: Coastal Ticket Kiosk (+X front corner) & Mooring Bollards (-X side)
    const kioskBase = markNamedPart(makeMesh(
        'pier_ticket_kiosk_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW, L.kioskH, L.kioskD, 0.10 * S, 2, 2.45)),
        matCabinA
    ));
    kioskBase.position.set(L.kioskX, L.deckTopY + L.kioskH * 0.5 - 0.03 * S, L.kioskZ);
    animGroup.add(kioskBase);

    const kioskWindow = makeMesh(
        'pier_ticket_kiosk_window',
        makeRecessedPanel(L.kioskW * 0.66, L.kioskH * 0.44, 0.36 * S, 0.14 * S, 0.24 * S, 0.04 * S),
        matSteel
    );
    kioskWindow.position.set(L.kioskX, L.deckTopY + L.kioskH * 0.58, L.kioskZ + L.kioskD * 0.5 - 0.04 * S);
    animGroup.add(kioskWindow);

    const kioskGlass = makeMesh(
        'pier_ticket_kiosk_glass',
        makeRoundedBox(L.kioskW * 0.48, L.kioskH * 0.30, 0.08 * S, 0.02 * S, 1, 2.4),
        matGlass, false
    );
    kioskGlass.position.set(L.kioskX, L.deckTopY + L.kioskH * 0.58, L.kioskZ + L.kioskD * 0.5 + 0.02 * S);
    animGroup.add(kioskGlass);

    const kioskCounter = makeMesh(
        'pier_ticket_kiosk_counter',
        makeRoundedBox(L.kioskW * 0.78, 0.16 * S, 0.46 * S, 0.04 * S, 1, 2.4),
        matWood
    );
    kioskCounter.position.set(L.kioskX, L.deckTopY + L.kioskH * 0.34, L.kioskZ + L.kioskD * 0.5 + 0.18 * S);
    animGroup.add(kioskCounter);

    const kioskRoof = markNamedPart(makeMesh(
        'pier_ticket_kiosk_roof',
        makeFlaredRoof(L.kioskW + 0.68 * S, 0.92 * S, L.kioskD + 0.68 * S, 0.16 * S, 0.12 * S, { ridgeAxis: 'x' }),
        matCabinB
    ));
    kioskRoof.position.set(L.kioskX, L.deckTopY + L.kioskH - 0.04 * S, L.kioskZ);
    animGroup.add(kioskRoof);

    // Asymmetric marine mooring cleats & lifebuoy ring on -X side of pier
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.24 * S, 0.12 * S], [0.16 * S, 0.16 * S],
        [0.14 * S, 0.58 * S], [0.22 * S, 0.66 * S], [0.20 * S, 0.76 * S], [0, 0.78 * S]
    ], 10);
    for (const [bi, bx, bz] of [[1, -L.pierW * 0.42, L.pierD * 0.34], [2, -L.pierW * 0.42, -L.pierD * 0.34]]) {
        const mb = makeMesh(`pier_mooring_bollard_${bi}`, bollardGeo, matIron);
        mb.position.set(bx, L.deckTopY - 0.03 * S, bz);
        animGroup.add(mb);
    }
    bollardGeo.dispose();

    const lifeBuoy = makeMesh('pier_lifebuoy_ring', new THREE.TorusGeometry(0.42 * S, 0.12 * S, 8, 16), matCabinA);
    lifeBuoy.position.set(-L.pierW * 0.47 - 0.12 * S, L.deckTopY + 0.58 * S, L.pierD * 0.18);
    lifeBuoy.rotation.y = Math.PI * 0.5;
    animGroup.add(lifeBuoy);

    // 3. Boarding Entry Arch & 512px Coastal Marquee Signboard
    const archSpan = 4.6 * S;
    const archH = 3.55 * S;
    const archZ = L.boardD * 0.5 + 0.08 * S;
    for (const sx of [-1, 1]) {
        const archCol = makeMesh(
            `pier_arch_col_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.36 * S, archH, 0.36 * S, 0.06 * S, 1, 2.4),
            matIron
        );
        archCol.position.set(sx * archSpan * 0.5, L.boardTopY + archH * 0.5 - 0.06 * S, archZ);
        animGroup.add(archCol);
    }

    const marqueeBoard = markNamedPart(makeMesh(
        'pier_marquee_fascia',
        bakeConvexEdgeHighlight(makeRoundedBox(archSpan + 1.1 * S, 1.38 * S, 0.48 * S, 0.10 * S, 2, 2.45)),
        matCabinB
    ));
    marqueeBoard.position.set(0, L.boardTopY + archH + 0.38 * S, archZ);
    animGroup.add(marqueeBoard);

    const matMarquee = makeCanvasDecal('mat_fw_marquee', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C2838';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 14; i++) {
            const bx = 28 + i * ((w - 56) / 13);
            ctx2d.beginPath();
            ctx2d.arc(bx, 22, 5, 0, Math.PI * 2);
            ctx2d.arc(bx, h - 22, 5, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 62px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PIER WHEEL', w * 0.5, h * 0.52, w - 64);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('pier_marquee_sign_decal', marqueeBoard, matMarquee, [archSpan + 0.72 * S, 1.06 * S], {
        face: '+z', surfaceOffset: 0.020 * S, parent: animGroup
    });

    // 4. Twin A-Frame Steel Support Towers (front +Z and back -Z straddling the wheel)
    const pedGeo = makeRoundedBox(1.55 * S, 0.92 * S, 1.55 * S, 0.12 * S, 2, 2.45, 0.85);
    const bearingGeo = makeRoundedBox(1.58 * S, 1.58 * S, 0.92 * S, 0.18 * S, 2, 2.45);
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const bearingZ = sz * L.hubBearingZ;
        const footZ = sz * L.towerFootZ;

        const bearingBox = markNamedPart(makeMesh(`tower_hub_bearing_${zTag}`, bearingGeo, matIron));
        bearingBox.position.set(0, L.hubY, bearingZ);
        animGroup.add(bearingBox);

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const ped = makeMesh(`tower_pedestal_${zTag}_${xTag}`, pedGeo, matIron);
            ped.position.set(sx * L.towerFootX, L.boardTopY + 0.42 * S, footZ);
            animGroup.add(ped);

            // Primary inclined A-frame leg
            markNamedPart(makeStrutBetween(
                `tower_aframe_leg_${zTag}_${xTag}`,
                [sx * L.towerFootX, L.boardTopY + 0.62 * S, footZ],
                [sx * 0.46 * S, L.hubY - 0.15 * S, bearingZ],
                [0.42 * S, 0.30 * S],
                matSteel,
                { embed: 0.22 * S, radialSeg: 8, parent: animGroup }
            ));
        }

        // Mid-height horizontal tie beam & X-brace on each A-frame
        const midY = L.boardTopY + (L.hubY - L.boardTopY) * 0.48;
        const midX = L.towerFootX * 0.54;
        const midZ = footZ + (bearingZ - footZ) * 0.48;
        makeStrutBetween(`tower_tie_mid_${zTag}`, [-midX, midY, midZ], [midX, midY, midZ], 0.22 * S, matIron, { embed: 0.18 * S, radialSeg: 8, parent: animGroup });

        const hiY = L.boardTopY + (L.hubY - L.boardTopY) * 0.74;
        const hiX = L.towerFootX * 0.30;
        const hiZ = footZ + (bearingZ - footZ) * 0.74;
        makeStrutBetween(`tower_tie_hi_${zTag}`, [-hiX, hiY, hiZ], [hiX, hiY, hiZ], 0.18 * S, matIron, { embed: 0.15 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`tower_xbrace_a_${zTag}`, [-midX * 0.94, midY, midZ], [hiX * 0.94, hiY, hiZ], 0.12 * S, matBrass, { embed: 0.14 * S, radialSeg: 6, parent: animGroup });
        makeStrutBetween(`tower_xbrace_b_${zTag}`, [midX * 0.94, midY, midZ], [-hiX * 0.94, hiY, hiZ], 0.12 * S, matBrass, { embed: 0.14 * S, radialSeg: 6, parent: animGroup });
    }
    pedGeo.dispose();
    bearingGeo.dispose();

    // Static top crown spire & aviation beacon bridging above the front bearing housing
    const crownCap = makeMesh('tower_front_crown_cap', makeRoundedBox(1.12 * S, 0.48 * S, 0.78 * S, 0.10 * S, 1, 2.4), matBrass);
    crownCap.position.set(0, L.hubY + 0.92 * S, L.hubBearingZ);
    animGroup.add(crownCap);

    // 5. Rotating Ferris Wheel Assembly (`rotor_pivot` centered at [0, L.hubY, 0])
    const rotorPivot = mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hubY, 0], {
        role: 'wheel_rotor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 1.5, spinAxis: 'z' }
    });

    // Central axle & twin sculpted hub drums
    const axleGeo = new THREE.CylinderGeometry(0.46 * S, 0.46 * S, L.hubBearingZ * 2.18, 12);
    axleGeo.rotateX(Math.PI * 0.5);
    const axleShaft = markNamedPart(makeMesh('wheel_central_axle', axleGeo, matIron));
    rotorPivot.add(axleShaft);
    axleGeo.dispose();

    const hubDrumGeo = new THREE.CylinderGeometry(L.rHub, L.rHub * 1.04, 0.42 * S, 16);
    hubDrumGeo.rotateX(Math.PI * 0.5);
    const starCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHub * 0.58, 0)));
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const drum = markNamedPart(makeMesh(`wheel_hub_drum_${zTag}`, hubDrumGeo, matBrass));
        drum.position.set(0, 0, sz * L.wheelHalfZ);
        rotorPivot.add(drum);

        const medallion = makeMesh(`wheel_hub_star_${zTag}`, starCoreGeo, matGlow, false);
        medallion.scale.set(1.0, 1.0, 0.36);
        medallion.position.set(0, 0, sz * (L.wheelHalfZ + 0.24 * S));
        rotorPivot.add(medallion);
    }
    hubDrumGeo.dispose();
    starCoreGeo.dispose();

    // Twin outer structural wheel rims & twin inner truss rings
    const outerRimGeo = new THREE.TorusGeometry(L.rWheel, 0.24 * S, 8, 36);
    const innerRimGeo = new THREE.TorusGeometry(L.rInner, 0.16 * S, 6, 28);
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const outerRim = markNamedPart(makeMesh(`wheel_outer_rim_${zTag}`, outerRimGeo, matSteel));
        outerRim.position.set(0, 0, sz * L.wheelHalfZ);
        rotorPivot.add(outerRim);

        const innerRim = markNamedPart(makeMesh(`wheel_inner_rim_${zTag}`, innerRimGeo, matCabinA));
        innerRim.position.set(0, 0, sz * L.wheelHalfZ);
        rotorPivot.add(innerRim);
    }
    outerRimGeo.dispose();
    innerRimGeo.dispose();

    // Radial spokes, rim cross-bars, LED garland bulbs, and hanging passenger gondolas
    const gondolaHullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW, L.gondolaH * 0.54, L.gondolaD, 0.16 * S, 1, 2.35, 1.12));
    const gondolaWinGeo = makeRoundedBox(L.gondolaW * 0.90, L.gondolaH * 0.34, L.gondolaD * 0.88, 0.08 * S, 1, 2.3);
    const gondolaRoofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW * 1.14, L.gondolaH * 0.26, L.gondolaD * 1.12, 0.14 * S, 1, 2.4, 0.72));
    const hangerYokeGeo = makeRoundedBox(0.32 * S, 0.34 * S, L.wheelHalfZ * 1.92, 0.06 * S, 1, 2.3);
    const hangerStemGeo = new THREE.CylinderGeometry(0.08 * S, 0.08 * S, L.gondolaDrop * 0.62, 6);
    const bulbGeo = new THREE.SphereGeometry(0.19 * S, 6, 4);

    for (let i = 0; i < L.gondolaCount; i++) {
        const ang = (i / L.gondolaCount) * Math.PI * 2;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const rx = cosA * L.rWheel;
        const ry = sinA * L.rWheel;
        const hx = cosA * (L.rHub * 0.82);
        const hy = sinA * (L.rHub * 0.82);

        // Front & back radial spokes
        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(
                `wheel_spoke_${i + 1}_${zTag}`,
                [hx, hy, sz * L.wheelHalfZ],
                [rx, ry, sz * L.wheelHalfZ],
                0.11 * S, matSteel,
                { embed: 0.16 * S, radialSeg: 6, parent: rotorPivot }
            );
        }

        // Cross-tie axle bar spanning between front and back rims at each gondola station
        makeStrutBetween(
            `wheel_rim_crossbar_${i + 1}`,
            [rx, ry, -L.wheelHalfZ],
            [rx, ry, L.wheelHalfZ],
            0.10 * S, matIron,
            { embed: 0.14 * S, radialSeg: 6, parent: rotorPivot }
        );

        // Rim perimeter LED bulbs (toggled by hasPierLights)
        if (L.hasPierLights) {
            for (const sz of [-1, 1]) {
                const bulb = makeMesh(`wheel_rim_bulb_${i + 1}_${sz > 0 ? 'f' : 'b'}`, bulbGeo, matGlow, false);
                bulb.position.set(cosA * (L.rWheel + 0.24 * S), sinA * (L.rWheel + 0.24 * S), sz * (L.wheelHalfZ + 0.14 * S));
                rotorPivot.add(bulb);
            }
        }

        // Hanging passenger gondola (alternating carnival colors, hangs vertically downward -Y)
        const cabinMat = i % 2 === 0 ? matCabinA : matCabinB;
        const roofMat = i % 2 === 0 ? matCabinB : matBrass;

        const yoke = makeMesh(`gondola_yoke_${i + 1}`, hangerYokeGeo, matIron);
        yoke.position.set(rx, ry, 0);
        rotorPivot.add(yoke);

        const stem = makeMesh(`gondola_stem_${i + 1}`, hangerStemGeo, matBrass);
        stem.position.set(rx, ry - L.gondolaDrop * 0.32, 0);
        rotorPivot.add(stem);

        const roofY = ry - L.gondolaDrop * 0.62;
        const gRoof = makeMesh(`gondola_roof_${i + 1}`, gondolaRoofGeo, roofMat);
        gRoof.position.set(rx, roofY, 0);
        rotorPivot.add(gRoof);

        const winY = roofY - L.gondolaH * 0.28;
        const gWin = makeMesh(`gondola_win_${i + 1}`, gondolaWinGeo, matGlass, false);
        gWin.position.set(rx, winY, 0);
        rotorPivot.add(gWin);

        const hullY = winY - L.gondolaH * 0.40;
        const gHull = markNamedPart(makeMesh(`gondola_cabin_${i + 1}`, gondolaHullGeo, cabinMat));
        gHull.position.set(rx, hullY, 0);
        rotorPivot.add(gHull);
    }
    gondolaHullGeo.dispose();
    gondolaWinGeo.dispose();
    gondolaRoofGeo.dispose();
    hangerYokeGeo.dispose();
    hangerStemGeo.dispose();
    bulbGeo.dispose();

    // 6. Optional Pier Boardwalk Lamp Posts & Wheel Uplights (`hasPierLights`)
    if (L.hasPierLights) {
        const lampPoleGeo = new THREE.CylinderGeometry(0.09 * S, 0.14 * S, 2.85 * S, 8);
        const lampGlobeGeo = new THREE.SphereGeometry(0.28 * S, 8, 6);
        const lampCapGeo = makeRoundedBox(0.46 * S, 0.16 * S, 0.46 * S, 0.04 * S, 1, 2.4);
        const lampSpots = [
            [-0.86, 0.84], [0.46, 0.84], [-0.86, -0.84], [0.86, -0.84]
        ];
        for (let li = 0; li < lampSpots.length; li++) {
            const [xr, zr] = lampSpots[li];
            const pole = makeMesh(`pier_lamp_post_${li + 1}`, lampPoleGeo, matIron);
            placeOnPlinth(pole, pierDeck, { xRatio: xr, zRatio: zr, margin: 0.45 * S, embed: 0.05 * S });
            animGroup.add(pole);

            const globe = makeMesh(`pier_lamp_globe_${li + 1}`, lampGlobeGeo, matGlow, false);
            globe.position.set(pole.position.x, pole.position.y + 1.56 * S, pole.position.z);
            animGroup.add(globe);

            const cap = makeMesh(`pier_lamp_cap_${li + 1}`, lampCapGeo, matBrass);
            cap.position.set(pole.position.x, pole.position.y + 1.82 * S, pole.position.z);
            animGroup.add(cap);
        }
        lampPoleGeo.dispose();
        lampGlobeGeo.dispose();
        lampCapGeo.dispose();

        // Twin base uplights aimed at the Ferris wheel from the boarding deck
        const uplightGeo = makeRoundedBox(0.54 * S, 0.42 * S, 0.54 * S, 0.08 * S, 1, 2.4);
        const uplightLensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const box = makeMesh(`pier_uplight_box_${sx > 0 ? 'l' : 'r'}`, uplightGeo, matIron);
            box.position.set(sx * 3.4 * S, L.boardTopY + 0.18 * S, L.boardD * 0.42);
            animGroup.add(box);

            const lens = makeMesh(`pier_uplight_lens_${sx > 0 ? 'l' : 'r'}`, uplightLensGeo, matGlow, false);
            lens.position.set(sx * 3.4 * S, L.boardTopY + 0.40 * S, L.boardD * 0.42);
            animGroup.add(lens);
        }
        uplightGeo.dispose();
        uplightLensGeo.dispose();
    }

    // Top-of-wheel static aviation beacon mast mounted above the back/front crown
    const spireTopY = L.hubY + L.rWheel + 0.85 * S;
    const beaconMast = makeTaperedTube(
        [[0, L.hubY + 0.92 * S, L.hubBearingZ], [0, L.hubY + 2.35 * S, L.hubBearingZ]],
        [0.14 * S, 0.07 * S], 6, 8
    );
    animGroup.add(makeMesh('tower_beacon_mast', beaconMast, matBrass));
    beaconMast.dispose();

    const aviationBeacon = makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(0.26 * S, 8, 6), matGlow, false);
    aviationBeacon.position.set(0, L.hubY + 2.52 * S, L.hubBearingZ);
    animGroup.add(aviationBeacon);

    // 7. Standard Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.boardD * 0.5 + 1.45 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, spireTopY + 0.45 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addCollider({
        name: 'col_pier_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [L.pierW * 0.5, L.deckTopY * 0.5, L.pierD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_wheel_tower',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.boardTopY + (L.hubY + L.rWheel - L.boardTopY) * 0.5, 0],
        halfExtents: [L.rWheel + 0.4 * S, (L.hubY + L.rWheel - L.boardTopY) * 0.5, L.towerFootZ + 0.4 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ticket_kiosk',
        type: 'box',
        parentNode: animGroup,
        center: [L.kioskX, L.deckTopY + L.kioskH * 0.62, L.kioskZ],
        halfExtents: [L.kioskW * 0.55, L.kioskH * 0.62, L.kioskD * 0.55],
        layer: 'architecture'
    });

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