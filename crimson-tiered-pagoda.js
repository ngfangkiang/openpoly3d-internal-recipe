// Asset: crimson_tiered_pagoda | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (static_diorama) | Multi-story East Asian timber pagoda
// Features: 2-5 tapered tiers, sweeping flared roofs, golden spire, 512px wadang plaque & garden plinth

export const meta = {
    id: 'crimson_tiered_pagoda',
    name: 'Crimson Tiered Pagoda',
    pack: 'ancient_china',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'pagoda', 'tower', 'ancient_china', 'east_asian', 'temple', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_vermilion', options: ['imperial_vermilion', 'jade_celadon', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        floors: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasLanternsAndGarden: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial 3-Tier Pagoda', values: { colorway: 'imperial_vermilion', accentColor: '', floors: 3, footprintWidth: 4.4, hasLanternsAndGarden: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Jade Garden Pavilion', values: { colorway: 'jade_celadon', accentColor: '', floors: 2, footprintWidth: 3.8, hasLanternsAndGarden: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 5-Tier Citadel', values: { colorway: 'imperial_vermilion', accentColor: '#FFBE42', floors: 5, footprintWidth: 5.0, hasLanternsAndGarden: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Sanctuary', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', floors: 4, footprintWidth: 4.4, hasLanternsAndGarden: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Celadon Shrine', values: { colorway: 'jade_celadon', accentColor: '#00E5FF', floors: 3, footprintWidth: 4.7, hasLanternsAndGarden: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['imperial_stone_archway', 'bronze_temple_bell_pavilion', 'jade_palace_lantern_post', 'ornate_dragon_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeStrutBetween, bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_vermilion', 'jade_celadon', 'obsidian_gold'], 'imperial_vermilion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const floors = clampInt(options.floors, 2, 5, 3);
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const hasLanternsAndGarden = options.hasLanternsAndGarden !== undefined ? Boolean(options.hasLanternsAndGarden) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, floors, footprintWidth, hasLanternsAndGarden, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_vermilion: {
            plaster: '#F3E9D8', lacquer: '#A92B2B', darkWood: '#522C1C',
            stone: '#8B9098', roof: '#2E4F5E', gold: '#D9A74A',
            foliage: '#3D7E4A', glow: '#FF9E2C'
        },
        jade_celadon: {
            plaster: '#F2EFE6', lacquer: '#7B3A2C', darkWood: '#483124',
            stone: '#91979A', roof: '#2D7362', gold: '#DFB65C',
            foliage: '#4B8E52', glow: '#FFBE42'
        },
        obsidian_gold: {
            plaster: '#E7DFD1', lacquer: '#4A2528', darkWood: '#2F2422',
            stone: '#6B7079', roof: '#2B3240', gold: '#E0AE4B',
            foliage: '#2F6A44', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_vermilion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        floors,
        hasLanternsAndGarden,
        plinthLowW: (footprintWidth + 1.55) * S,
        plinthLowH: 0.34 * S,
        plinthLowD: (footprintWidth + 1.55) * S,
        plinthTopW: (footprintWidth + 0.72) * S,
        plinthTopH: 0.28 * S,
        plinthTopD: (footprintWidth + 0.72) * S,
        baseWallW: footprintWidth * S,
        baseWallD: footprintWidth * S,
        groundTierH: 2.15 * S,
        upperTierH: 1.58 * S,
        roofOverhang: 1.18 * S,
        roofThick: 0.16 * S,
        roofSag: Math.max(0.13, roleProfile.roofSag || 0.14) * S,
        spireH: 1.55 * S,
        rPost: 0.115 * S
    });

    const matStone = makeMat('mat_pagoda_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matPlaster = makeMat('mat_pagoda_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02 });
    const matLacquer = makeMat('mat_pagoda_lacquer', 'wood_natural', { color: pal.lacquer, roughness: 0.46, metalness: 0.05 });
    const matDarkWood = makeMat('mat_pagoda_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_pagoda_roof', 'primary_surface', { color: pal.roof, roughness: 0.34, metalness: 0.08, microKind: 'roof_tiles' });
    const matGold = makeMat('mat_pagoda_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_pagoda_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_pagoda_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_vermilion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pagoda_stone) matByName.mat_pagoda_stone.color.set(p.stone);
        if (matByName.mat_pagoda_plaster) matByName.mat_pagoda_plaster.color.set(p.plaster);
        if (matByName.mat_pagoda_lacquer) matByName.mat_pagoda_lacquer.color.set(p.lacquer);
        if (matByName.mat_pagoda_dark_wood) matByName.mat_pagoda_dark_wood.color.set(p.darkWood);
        if (matByName.mat_pagoda_roof) matByName.mat_pagoda_roof.color.set(p.roof);
        if (matByName.mat_pagoda_gold) matByName.mat_pagoda_gold.color.set(p.gold);
        if (matByName.mat_pagoda_foliage) matByName.mat_pagoda_foliage.color.set(p.foliage);
        if (matByName.mat_pagoda_glow) {
            matByName.mat_pagoda_glow.color.set(g);
            setDayEmissive(matByName.mat_pagoda_glow, g, 0.22);
            setNightEmissive(matByName.mat_pagoda_glow, g, 1.45);
        }
    });

    // 1. Two-tier stepped stone plinth & front ceremonial stairs
    const plinthLow = markNamedPart(makeMesh('pagoda_plinth_base', makeRoundedBox(L.plinthLowW, L.plinthLowH, L.plinthLowD, 0.07 * S, 2, 2.45), matStone));
    plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
    animGroup.add(plinthLow);

    const plinthTop = markNamedPart(makeMesh('pagoda_plinth_terrace', makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.06 * S, 2, 2.45), matStone));
    plinthTop.position.set(0, L.plinthLowH + L.plinthTopH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthTop);

    const plinthDeckY = L.plinthLowH + L.plinthTopH - 0.015 * S;
    const stairW = 1.48 * S;
    for (let st = 0; st < 3; st++) {
        const stepH = (plinthDeckY / 3) * (3 - st);
        const stepD = 0.28 * S;
        const stepMesh = makeMesh(`pagoda_stair_${st + 1}`, makeRoundedBox(stairW - st * 0.02 * S, stepH, stepD, 0.025 * S, 1, 2.5), matStone);
        stepMesh.position.set(0, stepH * 0.5, L.plinthTopD * 0.5 + stepD * (st + 0.45));
        animGroup.add(stepMesh);
    }
    const cheekGeo = makeRoundedBox(0.16 * S, plinthDeckY * 0.92, 0.92 * S, 0.03 * S, 1, 2.45);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`pagoda_stair_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matStone);
        cheek.position.set(sgn * (stairW * 0.5 + 0.09 * S), plinthDeckY * 0.46, L.plinthTopD * 0.5 + 0.40 * S);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // 2. Multi-story pagoda tiers (walls, lacquer pillars, balconies, flared roofs, windows)
    let curBaseY = plinthDeckY - 0.02 * S;
    let topRoofPeakY = curBaseY;
    let groundDoorFrame = null;
    const lanternHooks = [];

    for (let i = 0; i < L.floors; i++) {
        const isGround = i === 0;
        const isTop = i === L.floors - 1;
        const tierFrac = 1 - i * 0.135;
        const tierW = L.baseWallW * tierFrac;
        const tierD = L.baseWallD * tierFrac;
        const tierH = (isGround ? L.groundTierH : L.upperTierH * (1 - (i - 1) * 0.05));
        const roofW = tierW + L.roofOverhang * (1 - i * 0.08);
        const roofD = tierD + L.roofOverhang * (1 - i * 0.08);
        const pitchH = (isTop ? 1.38 : 0.86) * S * (1 - i * 0.05);

        // Tapered plaster core wall
        const wallMesh = markNamedPart(makeMesh(`pagoda_tier_${i + 1}_wall`, makeRoundedBox(tierW, tierH, tierD, 0.05 * S, 2, 2.45, 0.93), matPlaster));
        wallMesh.position.set(0, curBaseY + tierH * 0.5, 0);
        animGroup.add(wallMesh);

        // Ground stone dado / upper balcony deck & balustrade
        if (isGround) {
            const dado = makeMesh('pagoda_ground_dado', makeRoundedBox(tierW + 0.10 * S, 0.36 * S, tierD + 0.10 * S, 0.04 * S, 1, 2.5), matStone);
            dado.position.set(0, curBaseY + 0.18 * S, 0);
            animGroup.add(dado);
        } else {
            const deckW = tierW + 0.52 * S;
            const deckD = tierD + 0.52 * S;
            const deckH = 0.12 * S;
            const deck = makeMesh(`pagoda_tier_${i + 1}_balcony`, makeRoundedBox(deckW, deckH, deckD, 0.03 * S, 1, 2.5), matDarkWood);
            deck.position.set(0, curBaseY + deckH * 0.5, 0);
            animGroup.add(deck);

            const railY = curBaseY + deckH + 0.34 * S;
            const railThick = 0.065 * S;
            const railGeoX = makeRoundedBox(deckW - 0.16 * S, railThick, railThick, 0.015 * S, 1, 2.5);
            const railGeoZ = makeRoundedBox(railThick, railThick, deckD - 0.16 * S, 0.015 * S, 1, 2.5);
            for (const sz of [-1, 1]) {
                const rx = makeMesh(`pagoda_tier_${i + 1}_rail_z_${sz > 0 ? 'f' : 'b'}`, railGeoX, matLacquer);
                rx.position.set(0, railY, sz * (deckD * 0.5 - 0.07 * S));
                animGroup.add(rx);
            }
            for (const sx of [-1, 1]) {
                const rz = makeMesh(`pagoda_tier_${i + 1}_rail_x_${sx > 0 ? 'l' : 'r'}`, railGeoZ, matLacquer);
                rz.position.set(sx * (deckW * 0.5 - 0.07 * S), railY + 0.008 * S, 0);
                animGroup.add(rz);
            }
            railGeoX.dispose();
            railGeoZ.dispose();

            const balPostGeo = makeRoundedBox(0.08 * S, 0.42 * S, 0.08 * S, 0.015 * S, 1, 2.5);
            for (const sx of [-1, 1]) {
                for (const sz of [-1, 1]) {
                    const bp = makeMesh(`pagoda_tier_${i + 1}_balpost_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, balPostGeo, matLacquer);
                    bp.position.set(sx * (deckW * 0.5 - 0.07 * S), curBaseY + deckH + 0.19 * S, sz * (deckD * 0.5 - 0.07 * S));
                    animGroup.add(bp);
                }
            }
            balPostGeo.dispose();
        }

        // Chunky vermilion lacquer corner pillars & frieze beam
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 1.9, tierH + 0.04 * S, L.rPost * 1.9, 0.03 * S, 1, 2.55));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const p = makeMesh(`pagoda_tier_${i + 1}_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matLacquer);
                p.position.set(sx * (tierW * 0.48), curBaseY + tierH * 0.5, sz * (tierD * 0.48));
                animGroup.add(p);
            }
        }
        postGeo.dispose();

        const frieze = makeMesh(`pagoda_tier_${i + 1}_frieze`, makeRoundedBox(tierW + 0.18 * S, 0.22 * S, tierD + 0.18 * S, 0.03 * S, 1, 2.5), matLacquer);
        frieze.position.set(0, curBaseY + tierH - 0.11 * S, 0);
        animGroup.add(frieze);

        // Ground entrance doorway vs glowing shoji lattice windows
        const winH = (isGround ? 0.86 : 0.72) * S;
        const winW = Math.min(tierW * 0.34, 0.86 * S);
        const winY = curBaseY + tierH * 0.52;
        const taperAtWin = 1 - 0.07 * ((winY - curBaseY) / tierH);
        const slopeAng = Math.atan2(tierD * 0.5 * 0.07, tierH);
        const winFrameGeo = makeRecessedPanel(winW, winH, 0.16 * S, 0.075 * S, 0.09 * S, 0.015 * S);
        const winPaneGeo = makeRoundedBox(winW - 0.16 * S, winH - 0.16 * S, 0.04 * S, 0.01 * S, 1, 2.6);

        const faces = [
            { tag: 'f', x: 0, z: tierD * 0.5 * taperAtWin + 0.025 * S, ry: 0, isFront: true },
            { tag: 'b', x: 0, z: -(tierD * 0.5 * taperAtWin + 0.025 * S), ry: Math.PI, isFront: false },
            { tag: 'l', x: tierW * 0.5 * taperAtWin + 0.025 * S, z: 0, ry: Math.PI * 0.5, isFront: false },
            { tag: 'r', x: -(tierW * 0.5 * taperAtWin + 0.025 * S), z: 0, ry: -Math.PI * 0.5, isFront: false }
        ];

        for (const f of faces) {
            if (isGround && f.isFront) {
                const doorW = 1.24 * S;
                const doorH = 1.56 * S;
                groundDoorFrame = markNamedPart(makeMesh('pagoda_front_portal', makeRecessedPanel(doorW, doorH, 0.28 * S, 0.11 * S, 0.19 * S, 0.02 * S), matDarkWood));
                groundDoorFrame.position.set(0, curBaseY + doorH * 0.5 + 0.02 * S, tierD * 0.5 + 0.06 * S);
                animGroup.add(groundDoorFrame);

                const leafGeo = makeRoundedBox(doorW * 0.39, doorH - 0.24 * S, 0.06 * S, 0.015 * S, 1, 2.5);
                for (const sgn of [-1, 1]) {
                    const leaf = makeMesh(`pagoda_door_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matLacquer);
                    leaf.position.set(sgn * (doorW * 0.205), curBaseY + doorH * 0.5 + 0.02 * S, tierD * 0.5 + 0.03 * S);
                    animGroup.add(leaf);

                    const stud = makeMesh(`pagoda_door_ring_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.08 * S, 0.05 * S, 0.02 * S, 1, 2.5), matGold);
                    stud.position.set(sgn * (doorW * 0.09), curBaseY + doorH * 0.48, tierD * 0.5 + 0.068 * S);
                    animGroup.add(stud);
                }
                leafGeo.dispose();
            } else {
                const wf = makeMesh(`pagoda_t${i + 1}_win_frame_${f.tag}`, winFrameGeo, matDarkWood);
                wf.position.set(f.x, winY, f.z);
                wf.rotation.set(0, f.ry, 0);
                wf.rotateX(-slopeAng);

                const wp = makeMesh(`pagoda_t${i + 1}_win_glow_${f.tag}`, winPaneGeo, matGlow, false);
                wp.position.set(f.x + Math.sin(f.ry) * 0.022 * S, winY, f.z + Math.cos(f.ry) * 0.022 * S);
                wp.rotation.set(0, f.ry, 0);
                wp.rotateX(-slopeAng);
                animGroup.add(wf, wp);
            }
        }
        winFrameGeo.dispose();
        winPaneGeo.dispose();

        // Sweeping East Asian flared roof + gable fills + upturned corner eaves finials
        const roofBaseY = curBaseY + tierH - 0.06 * S;
        const roofMesh = markNamedPart(makeMesh(`pagoda_tier_${i + 1}_roof`, makeFlaredRoof(roofW, pitchH, roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, roofBaseY, 0);
        animGroup.add(roofMesh);

        // Matching left/right gable walls so front/back eaves never leak gaps
        const gHalfD = tierD * 0.47;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(tierW * 0.47, gz, roofW, pitchH, roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`pagoda_tier_${i + 1}_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
            g.position.set(sgn * (tierW * 0.45), roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        // Upturned corner eaves tips (4 corners per tier)
        const cornerY = roofBaseY + evalFlaredRoofY(roofW * 0.48, roofD * 0.48, roofW, pitchH, roofD, L.roofSag, 'x');
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cx = sx * (roofW * 0.48);
                const cz = sz * (roofD * 0.48);
                const tipPts = [
                    [cx - sx * 0.24 * S, cornerY + 0.04 * S, cz - sz * 0.24 * S],
                    [cx, cornerY + 0.06 * S, cz],
                    [cx + sx * 0.20 * S, cornerY + 0.24 * S, cz + sz * 0.20 * S]
                ];
                const tip = makeMesh(`pagoda_t${i + 1}_eave_tip_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeTaperedTube(tipPts, [0.075 * S, 0.065 * S, 0.032 * S], 6, 6), matGold);
                animGroup.add(tip);

                if (hasLanternsAndGarden && (isGround || isTop)) {
                    lanternHooks.push({ x: cx - sx * 0.08 * S, y: cornerY - 0.02 * S, z: cz - sz * 0.08 * S, tag: `t${i + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}` });
                }
            }
        }

        if (isTop) {
            const ridgeBeam = markNamedPart(makeMesh('pagoda_top_ridge', bakeConvexEdgeHighlight(makeRoundedBox(roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matGold));
            ridgeBeam.position.set(0, roofBaseY + pitchH + 0.05 * S, 0);
            animGroup.add(ridgeBeam);

            // Ornamental chiwen ridge end finials
            const finGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0.04 * S], [0.26 * S, 0.34 * S], [0.10 * S, 0.42 * S], [0, 0.24 * S]], 0.16 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.025 * S });
            for (const sgn of [-1, 1]) {
                const fin = makeMesh(`pagoda_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finGeo, matGold);
                fin.position.set(sgn * (roofW * 0.5 + 0.04 * S), roofBaseY + pitchH + 0.08 * S, 0);
                if (sgn < 0) fin.rotation.y = Math.PI;
                animGroup.add(fin);
            }
            finGeo.dispose();
            topRoofPeakY = roofBaseY + pitchH + 0.14 * S;
        } else {
            curBaseY = roofBaseY + pitchH * 0.52;
        }
    }

    // 3. Golden pagoda spire finial (Xianglun) — watertight lathe profile
    const spireProfile = [
        [0, 0],
        [0.24 * S, 0.02 * S],
        [0.28 * S, 0.14 * S],
        [0.16 * S, 0.26 * S],
        [0.19 * S, 0.36 * S],
        [0.10 * S, 0.44 * S],
        [0.17 * S, 0.54 * S],
        [0.09 * S, 0.62 * S],
        [0.15 * S, 0.72 * S],
        [0.08 * S, 0.80 * S],
        [0.13 * S, 0.90 * S],
        [0.06 * S, 0.98 * S],
        [0.11 * S, 1.14 * S],
        [0.045 * S, 1.32 * S],
        [0.02 * S, L.spireH - 0.04 * S],
        [0, L.spireH]
    ];
    const spireMesh = markNamedPart(makeMesh('pagoda_golden_spire', makeLatheProfile(spireProfile, 12), matGold));
    spireMesh.position.set(0, topRoofPeakY - 0.06 * S, 0);
    animGroup.add(spireMesh);

    // 4. 512px East Asian Wadang eaves plaque mounted above entrance portal
    if (groundDoorFrame) {
        const plaqueMat = makeCanvasDecal('mat_pagoda_wadang_plaque', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.lacquer, primaryColor: pal.gold, accentColor: pal.plaster });
        }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
        mountSurfaceDecal('pagoda_lintel_medallion', groundDoorFrame, plaqueMat, [0.46 * S, 0.46 * S], {
            face: '+z', shape: 'circle', offsetUV: [0, 0.62 * S], surfaceOffset: 0.012 * S, parent: animGroup
        });
    }

    // 5. Optional hanging lanterns & asymmetric miniature diorama garden (stone lantern, bonsai pine, bronze censer)
    if (hasLanternsAndGarden) {
        const lanternProfile = [
            [0, 0],
            [0.07 * S, 0.01 * S],
            [0.14 * S, 0.12 * S],
            [0.15 * S, 0.22 * S],
            [0.08 * S, 0.32 * S],
            [0, 0.34 * S]
        ];
        const lanternGeo = makeLatheProfile(lanternProfile, 10);
        const capGeo = makeRoundedBox(0.14 * S, 0.05 * S, 0.14 * S, 0.015 * S, 1, 2.5);
        for (const h of lanternHooks) {
            const topY = h.y - 0.22 * S;
            makeStrutBetween(`pagoda_lantern_chain_${h.tag}`, [h.x, h.y + 0.04 * S, h.z], [h.x, topY + 0.02 * S, h.z], 0.014 * S, matGold, { parent: animGroup, embed: 0.015 * S });
            const body = makeMesh(`pagoda_lantern_${h.tag}`, lanternGeo, matGlow, false);
            body.position.set(h.x, topY - 0.33 * S, h.z);
            const cap = makeMesh(`pagoda_lantern_cap_${h.tag}`, capGeo, matGold);
            cap.position.set(h.x, topY, h.z);
            animGroup.add(body, cap);
        }
        lanternGeo.dispose();
        capGeo.dispose();

        // Asymmetric Stone Lantern (Toro) on front-right plinth corner
        const toroGroup = markNamedPart(makeGroup('pagoda_stone_lantern'));
        const toroBase = makeMesh('toro_base', makeRoundedBox(0.42 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.45), matStone);
        toroBase.position.y = 0.07 * S;
        const toroShaft = makeMesh('toro_shaft', makeRoundedBox(0.18 * S, 0.48 * S, 0.18 * S, 0.03 * S, 1, 2.5), matStone);
        toroShaft.position.y = 0.36 * S;
        const toroBox = makeMesh('toro_firebox', makeRoundedBox(0.28 * S, 0.26 * S, 0.28 * S, 0.03 * S, 1, 2.45), matGlow, false);
        toroBox.position.y = 0.70 * S;
        const toroCap = makeMesh('toro_cap', makeFlaredRoof(0.56 * S, 0.22 * S, 0.56 * S, 0.07 * S, 0.04 * S, { ridgeAxis: 'x' }), matStone);
        toroCap.position.y = 0.82 * S;
        toroGroup.add(toroBase, toroShaft, toroBox, toroCap);
        placeOnPlinth(toroGroup, plinthLow, { xRatio: -0.78, zRatio: 0.76, margin: 0.10 * S, embed: 0.02 * S });
        animGroup.add(toroGroup);

        // Asymmetric Miniature Bonsai Pine on front-left plinth corner
        const bonsaiGroup = markNamedPart(makeGroup('pagoda_bonsai_pine'));
        const trunkPts = [[0, 0, 0], [0.06 * S, 0.34 * S, 0.02 * S], [-0.08 * S, 0.72 * S, -0.04 * S], [0.04 * S, 1.04 * S, 0.02 * S]];
        const bonsaiTrunk = makeMesh('bonsai_trunk', makeTaperedTube(trunkPts, [0.15 * S, 0.10 * S, 0.075 * S, 0.045 * S], 8, 8), matDarkWood);
        const puff1 = makeMesh('bonsai_puff_1', makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.25 }), matFoliage);
        puff1.position.set(0.06 * S, 1.12 * S, 0.02 * S);
        const puff2 = makeMesh('bonsai_puff_2', makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.15 }), matFoliage);
        puff2.position.set(-0.24 * S, 0.82 * S, 0.10 * S);
        const puff3 = makeMesh('bonsai_puff_3', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.15 }), matFoliage);
        puff3.position.set(0.26 * S, 0.76 * S, -0.10 * S);
        bonsaiGroup.add(bonsaiTrunk, puff1, puff2, puff3);
        placeOnPlinth(bonsaiGroup, plinthLow, { xRatio: 0.78, zRatio: 0.74, margin: 0.12 * S, embed: 0.02 * S });
        animGroup.add(bonsaiGroup);

        // Asymmetric Bronze Incense Burner (Ding) on rear-right plinth corner for back_34 storytelling
        const censerGroup = markNamedPart(makeGroup('pagoda_bronze_censer'));
        const censerPad = makeMesh('censer_pad', makeRoundedBox(0.46 * S, 0.12 * S, 0.46 * S, 0.03 * S, 1, 2.45), matStone);
        censerPad.position.y = 0.06 * S;
        const censerProfile = [
            [0, 0.10 * S],
            [0.14 * S, 0.12 * S],
            [0.10 * S, 0.24 * S],
            [0.20 * S, 0.38 * S],
            [0.18 * S, 0.50 * S],
            [0.22 * S, 0.54 * S],
            [0.15 * S, 0.54 * S],
            [0, 0.50 * S]
        ];
        const censerVessel = makeMesh('censer_vessel', makeLatheProfile(censerProfile, 10), matGold);
        censerGroup.add(censerPad, censerVessel);
        placeOnPlinth(censerGroup, plinthLow, { xRatio: -0.78, zRatio: -0.78, margin: 0.10 * S, embed: 0.02 * S });
        animGroup.add(censerGroup);
    }

    // 6. Standard Architecture Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthDeckY, L.baseWallD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, topRoofPeakY + L.spireH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.baseWallW * 0.34, plinthDeckY + 1.45 * S, L.baseWallD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthLow, { name: 'col_pagoda_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_pagoda_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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