// Asset: orc_watchtower_spiked | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Spiked Orc Watchtower: tapered timber-stone bastion, iron palisade spikes, flared hide roof, skinned war banner & signal brazier.

export const meta = {
    id: 'orc_watchtower_spiked',
    name: 'Spiked Orc Watchtower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_brazier', 'equippable_sockets', 'defensive_structure'],
    sceneTags: ['watchtower', 'orc', 'tower', 'spiked', 'fortification', 'rts', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironjaw_crimson', options: ['ironjaw_crimson', 'ash_bone', 'swamp_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.4, max: 6.6, step: 0.4 },
        spikeTier: { type: 'select', group: 'structure', default: 'fortified', options: ['standard', 'fortified'] },
        hasBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ironjaw Bastion',
            values: { colorway: 'ironjaw_crimson', accentColor: '', towerHeight: 5.4, spikeTier: 'fortified', hasBannerAndBrazier: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Lookout',
            values: { colorway: 'ash_bone', accentColor: '', towerHeight: 4.4, spikeTier: 'standard', hasBannerAndBrazier: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Warlord Citadel Tower',
            values: { colorway: 'ironjaw_crimson', accentColor: '', towerHeight: 6.6, spikeTier: 'fortified', hasBannerAndBrazier: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Watch Brazier',
            values: { colorway: 'swamp_moss', accentColor: '#FF6B24', towerHeight: 5.8, spikeTier: 'fortified', hasBannerAndBrazier: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bone Clan Sentinel',
            values: { colorway: 'ash_bone', accentColor: '#FF9E2C', towerHeight: 5.0, spikeTier: 'standard', hasBannerAndBrazier: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orc_spiked_barricade', 'orc_war_barracks', 'orc_raider_grunt', 'orc_signal_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeFaceted,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
        mountPivotAtLocal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironjaw_crimson', 'ash_bone', 'swamp_moss'], 'ironjaw_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.4, 6.6, 5.4);
    const spikeTier = pick(options.spikeTier, ['standard', 'fortified'], 'fortified');
    const hasBannerAndBrazier = options.hasBannerAndBrazier !== undefined ? Boolean(options.hasBannerAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, spikeTier, hasBannerAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironjaw_crimson: {
            stone: '#5E636B', timber: '#7A502E', darkWood: '#4E311B', roof: '#6E3B2B',
            cloth: '#B83232', bone: '#E5D8BE', iron: '#3A4048', ember: '#FF7B24'
        },
        ash_bone: {
            stone: '#6D6862', timber: '#6B523B', darkWood: '#463526', roof: '#594A3E',
            cloth: '#9E4B28', bone: '#EDE4D1', iron: '#43484F', ember: '#FF9E2C'
        },
        swamp_moss: {
            stone: '#58665C', timber: '#634A2D', darkWood: '#3F2F1D', roof: '#46543A',
            cloth: '#8C3B2B', bone: '#DFD6BC', iron: '#363D3E', ember: '#FF6B24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironjaw_crimson;
    const emberHex = resolveHex(accentColor, pal.ember);

    const isFortified = spikeTier === 'fortified';
    const shaftH = (towerHeight - 2.15) * S;
    const L = strictLayout({
        S,
        plinthW: 3.45 * S, plinthH: 0.28 * S, plinthD: 3.45 * S,
        dadoW: 2.38 * S, dadoH: 0.56 * S, dadoD: 2.38 * S,
        shaftW: 2.02 * S, shaftH, shaftD: 2.02 * S, shaftTaper: 0.84,
        deckW: 2.86 * S, deckH: 0.24 * S, deckD: 2.86 * S,
        parapetH: 0.72 * S, parapetThick: 0.16 * S,
        roofPostH: 1.42 * S,
        roofW: 3.38 * S, roofD: 3.38 * S, pitchH: 1.12 * S, roofThick: 0.15 * S, roofSag: 0.09 * S,
        isFortified: isFortified ? 1 : 0,
        hasBannerAndBrazier: hasBannerAndBrazier ? 1 : 0
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_tower_dark_wood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.72, metalness: 0.03, microKind: 'bark', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.66, metalness: 0.04, microKind: 'hide_wrinkle', weathering: 'subtle'
    });
    const matCloth = makeMat('mat_tower_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matBone = makeMat('mat_tower_bone', 'secondary_trim', {
        color: pal.bone, roughness: 0.48, metalness: 0.04, microKind: 'horn_bone'
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matEmber = makeMat('mat_tower_ember', 'emissive_core', {
        color: emberHex, roughness: 0.16, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironjaw_crimson;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_dark_wood) matByName.mat_tower_dark_wood.color.set(p.darkWood);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_cloth) matByName.mat_tower_cloth.color.set(p.cloth);
        if (matByName.mat_tower_bone) matByName.mat_tower_bone.color.set(p.bone);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_ember) {
            matByName.mat_tower_ember.color.set(eHex);
            setDayEmissive(matByName.mat_tower_ember, eHex, 0.32);
            setNightEmissive(matByName.mat_tower_ember, eHex, 1.65);
        }
    });

    // 1. Stepped Diorama Plinth & Chiseled Perimeter Boulders
    const plinth = markNamedPart(makeMesh(
        'tower_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35, 0.92),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const dadoBaseY = L.plinthH - 0.02 * S;
    const stoneDado = markNamedPart(makeMesh(
        'tower_stone_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW, L.dadoH, L.dadoD, 0.07 * S, 2, 2.45, 0.90)),
        matStone
    ));
    stoneDado.position.set(0, dadoBaseY + L.dadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const rockConfigs = [
        [1.18 * S, 1.12 * S, 0.30 * S, 0.22 * S],
        [-1.22 * S, 1.06 * S, 0.28 * S, 0.20 * S],
        [1.15 * S, -1.16 * S, 0.32 * S, 0.24 * S],
        [-1.16 * S, -1.18 * S, 0.26 * S, 0.19 * S]
    ];
    for (let i = 0; i < rockConfigs.length; i++) {
        const [rx, rz, radRock, hRock] = rockConfigs[i];
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(radRock, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: hRock / radRock, scaleZ: 1.08, seed: 41 + i * 7
        })));
        const rock = makeMesh(`plinth_boulder_${i + 1}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + hRock * 0.42, rz);
        rock.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(rock);
    }

    // 2. Tapered Central Bastion Shaft & Heavy Cantilevered Timber Legs
    const shaftBaseY = dadoBaseY + L.dadoH - 0.04 * S;
    const shaftMesh = markNamedPart(makeMesh(
        'tower_shaft_body',
        makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.06 * S, 2, 2.45, L.shaftTaper),
        matTimber
    ));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const deckY = shaftBaseY + L.shaftH - 0.04 * S;
    const legBotOffset = L.dadoW * 0.47;
    const legTopOffset = L.shaftW * L.shaftTaper * 0.48;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `tower_corner_log_${tag}`,
                [sx * legBotOffset, L.plinthH - 0.02 * S, sz * legBotOffset],
                [sx * legTopOffset, deckY + 0.08 * S, sz * legTopOffset],
                [0.145 * S, 0.125 * S],
                matDarkWood,
                { parent: animGroup, embed: 0.04 * S, radialSeg: lodSeg(10, 8) }
            );
        }
    }

    // Cross-braced timber X-beams on left/right/back faces (stepped in depth to prevent coplanar overlap)
    const midY = shaftBaseY + L.shaftH * 0.52;
    const tLow = 0.12, tHigh = 0.88;
    const xAtLow = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * tLow) + 0.03 * S;
    const xAtHigh = L.shaftW * 0.5 * (1 - (1 - L.shaftTaper) * tHigh) + 0.03 * S;
    const yLow = shaftBaseY + L.shaftH * tLow;
    const yHigh = shaftBaseY + L.shaftH * tHigh;
    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`shaft_brace_${sTag}_a`, [sx * xAtLow, yLow, -xAtLow * 0.78], [sx * xAtHigh, yHigh, xAtHigh * 0.78], 0.055 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`shaft_brace_${sTag}_b`, [sx * (xAtLow + 0.045 * S), yLow, xAtLow * 0.78], [sx * (xAtHigh + 0.045 * S), yHigh, -xAtHigh * 0.78], 0.055 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
    }

    // Iron reinforcement band around mid-shaft
    const bandTaper = 1 - (1 - L.shaftTaper) * 0.54;
    const ironBand = markNamedPart(makeMesh(
        'tower_iron_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * bandTaper + 0.16 * S, 0.22 * S, L.shaftD * bandTaper + 0.16 * S, 0.03 * S, 2, 2.6)),
        matIron
    ));
    ironBand.position.set(0, midY, 0);
    animGroup.add(ironBand);

    // 3. Recessed Iron-Banded Entry Gate (+Z front, strictly proud of tapered wall)
    const gateH = 1.24 * S;
    const gateW = 0.92 * S;
    const gateD = 0.24 * S;
    const gateBotY = dadoBaseY + 0.16 * S;
    const zWallAtGate = L.dadoD * 0.5;
    const gateFrame = markNamedPart(makeMesh(
        'tower_entry_gate',
        makeRecessedPanel(gateW, gateH, gateD, 0.11 * S, 0.14 * S, 0.02 * S),
        matDarkWood
    ));
    gateFrame.position.set(0, gateBotY + gateH * 0.5, zWallAtGate + 0.04 * S);
    animGroup.add(gateFrame);

    for (const hy of [-0.28 * S, 0.24 * S]) {
        const strap = makeMesh(`gate_iron_strap_${hy > 0 ? 'top' : 'bot'}`, bakeConvexEdgeHighlight(makeRoundedBox(gateW - 0.14 * S, 0.09 * S, 0.05 * S, 0.015 * S, 1, 2.6)), matIron);
        strap.position.set(0, gateBotY + gateH * 0.5 + hy, zWallAtGate + gateD * 0.5 + 0.02 * S);
        animGroup.add(strap);
    }

    // 4. Ground-Level Defensive Palisade Spikes (clamped inside plinth footprint)
    const spikeProfile = (len, rBase) => makeLatheProfile([
        [0, 0], [rBase, 0.02 * S], [rBase * 0.88, len * 0.24], [rBase * 0.52, len * 0.68], [rBase * 0.16, len * 0.94], [0, len]
    ], lodSeg(10, 8));
    const baseSpikeGeo = bakeConvexEdgeHighlight(spikeProfile(1.08 * S, 0.11 * S));
    const baseSpikeCount = isFortified ? 12 : 8;
    const spikeRingR = L.dadoW * 0.54;
    for (let i = 0; i < baseSpikeCount; i++) {
        const ang = (i / baseSpikeCount) * Math.PI * 2 + Math.PI / baseSpikeCount;
        // Keep front entry gate clear
        if (Math.cos(ang) > 0.84 && Math.abs(Math.sin(ang)) < 0.48) continue;
        const sx = Math.sin(ang) * spikeRingR;
        const sz = Math.cos(ang) * spikeRingR;
        const spike = makeMesh(`palisade_spike_${i + 1}`, baseSpikeGeo, (i % 2 === 0 || !isFortified) ? matDarkWood : matIron);
        spike.position.set(sx, dadoBaseY + 0.18 * S, sz);
        spike.rotation.order = 'YXZ';
        spike.rotation.y = ang;
        spike.rotation.x = 0.68 + (rand() - 0.5) * 0.08;
        animGroup.add(spike);
    }
    baseSpikeGeo.dispose();

    // 5. Overhanging Spiked Watch Deck & Corbel Braces
    const deckMesh = markNamedPart(makeMesh(
        'tower_watch_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.06 * S, 2, 2.45)),
        matTimber
    ));
    deckMesh.position.set(0, deckY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const corbelTopY = deckY + 0.02 * S;
    const corbelBotY = deckY - 0.68 * S;
    const shaftTopHalf = L.shaftW * L.shaftTaper * 0.46;
    const deckCorbelHalf = L.deckW * 0.43;
    for (const sgn of [-1, 1]) {
        for (const off of [-0.62 * S, 0.62 * S]) {
            const tagX = `${sgn > 0 ? 'l' : 'r'}_${off > 0 ? 'f' : 'b'}`;
            makeStrutBetween(`deck_corbel_x_${tagX}`, [sgn * shaftTopHalf, corbelBotY, off], [sgn * deckCorbelHalf, corbelTopY, off], 0.068 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
            const tagZ = `${sgn > 0 ? 'f' : 'b'}_${off > 0 ? 'l' : 'r'}`;
            makeStrutBetween(`deck_corbel_z_${tagZ}`, [off, corbelBotY, sgn * shaftTopHalf], [off, corbelTopY, sgn * deckCorbelHalf], 0.068 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S });
        }
    }

    // 6. Crenellated Battlement Parapet & Iron-Horn Spikes
    const deckTopY = deckY + L.deckH;
    const paraOffset = L.deckW * 0.5 - L.parapetThick * 0.5 - 0.04 * S;
    const paraPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.56 * S, L.parapetH, L.parapetThick, 0.035 * S, 2, 2.5));
    const paraRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.48 * S, 0.12 * S, L.parapetThick + 0.05 * S, 0.025 * S, 2, 2.5));
    const parapetSides = [
        ['front', 0, paraOffset, 0],
        ['back', 0, -paraOffset, Math.PI],
        ['left', paraOffset, 0, Math.PI * 0.5],
        ['right', -paraOffset, 0, -Math.PI * 0.5]
    ];
    let frontParapetMesh = null;
    for (const [sideName, px, pz, ry] of parapetSides) {
        const panel = makeMesh(`parapet_wall_${sideName}`, paraPanelGeo, matDarkWood);
        panel.position.set(px, deckTopY + L.parapetH * 0.5 - 0.02 * S, pz);
        panel.rotation.y = ry;
        const rim = makeMesh(`parapet_iron_rim_${sideName}`, paraRimGeo, matIron);
        rim.position.set(px, deckTopY + L.parapetH + 0.02 * S, pz);
        rim.rotation.y = ry;
        animGroup.add(panel, rim);
        if (sideName === 'front') frontParapetMesh = panel;
    }
    paraPanelGeo.dispose();
    paraRimGeo.dispose();

    // 4 Corner Roof Support Posts (full height from deck through parapet to roof eaves)
    const postOffset = L.deckW * 0.5 - 0.16 * S;
    const roofPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.roofPostH + L.parapetH, 0.22 * S, 0.035 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`roof_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, roofPostGeo, matDarkWood);
            p.position.set(sx * postOffset, deckTopY + (L.roofPostH + L.parapetH) * 0.5 - 0.03 * S, sz * postOffset);
            animGroup.add(p);
        }
    }
    roofPostGeo.dispose();

    // Outward-Angled Corner Horn/Iron Spikes on Watch Deck
    const cornerSpikeGeo = bakeConvexEdgeHighlight(spikeProfile(isFortified ? 0.96 * S : 0.74 * S, 0.095 * S));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ang = Math.atan2(sx, sz);
            const sp = makeMesh(`deck_corner_spike_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerSpikeGeo, isFortified ? matBone : matIron);
            sp.position.set(sx * (L.deckW * 0.48), deckTopY + L.parapetH * 0.56, sz * (L.deckD * 0.48));
            sp.rotation.order = 'YXZ';
            sp.rotation.y = ang;
            sp.rotation.x = 0.88;
            animGroup.add(sp);
        }
    }
    cornerSpikeGeo.dispose();

    // Extra Fortified Parapet Iron Spikes & Clan War Bucklers
    if (isFortified) {
        const midSpikeGeo = bakeConvexEdgeHighlight(spikeProfile(0.64 * S, 0.068 * S));
        for (const [sideName, px, pz, ry] of parapetSides) {
            for (const off of [-0.56 * S, 0.56 * S]) {
                const sp = makeMesh(`parapet_spike_${sideName}_${off > 0 ? 'a' : 'b'}`, midSpikeGeo, matIron);
                const wx = px + Math.cos(ry) * off + Math.sin(ry) * 0.05 * S;
                const wz = pz - Math.sin(ry) * off + Math.cos(ry) * 0.05 * S;
                sp.position.set(wx, deckTopY + L.parapetH * 0.62, wz);
                sp.rotation.order = 'YXZ';
                sp.rotation.y = ry;
                sp.rotation.x = 1.05;
                animGroup.add(sp);
            }
        }
        midSpikeGeo.dispose();
    }

    // Round Orc Clan War Shield on Front Parapet + 512px Canvas Decal
    const rShield = 0.44 * S;
    const shieldGeo = makeLatheProfile([
        [0, 0], [rShield, 0.02 * S], [rShield * 0.98, 0.08 * S], [rShield * 0.62, 0.13 * S], [0, 0.15 * S]
    ], lodSeg(18, 12));
    const frontShield = markNamedPart(makeMesh('orc_front_war_shield', shieldGeo, matIron));
    frontShield.position.set(0, deckTopY + L.parapetH * 0.50, paraOffset + L.parapetThick * 0.5 + 0.02 * S);
    frontShield.rotation.x = Math.PI * 0.5;
    animGroup.add(frontShield);

    const clanSigilMat = makeCanvasDecal('mat_orc_clan_sigil', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.fillStyle = pal.cloth;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.iron;
        ctx2d.lineWidth = w * 0.06;
        ctx2d.stroke();
        // Bold orcish twin-tusk & jagged jaw war glyph
        ctx2d.fillStyle = pal.bone;
        for (const sgn of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx + sgn * w * 0.16, cy + h * 0.18);
            ctx2d.quadraticCurveTo(cx + sgn * w * 0.30, cy - h * 0.04, cx + sgn * w * 0.18, cy - h * 0.28);
            ctx2d.quadraticCurveTo(cx + sgn * w * 0.16, cy - h * 0.04, cx + sgn * w * 0.06, cy + h * 0.12);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E1A18';
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.14, cy + h * 0.14);
        ctx2d.lineTo(cx + w * 0.14, cy + h * 0.14);
        ctx2d.lineTo(cx, cy + h * 0.28);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.14, clipCircle: true });

    if (frontParapetMesh) {
        mountSurfaceDecal('orc_shield_sigil_decal', frontShield, clanSigilMat, [rShield * 1.56, rShield * 1.56], {
            face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 7. Flared Hide-and-Timber Lookout Roof + Spiked Ridge Beam
    const roofBaseY = deckTopY + L.parapetH + L.roofPostH - 0.10 * S;
    const roofMesh = markNamedPart(makeMesh(
        'tower_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const gHalfD = L.deckD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.deckW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tower_roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matDarkWood);
        g.position.set(sgn * (L.deckW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const ridgeBeam = markNamedPart(makeMesh(
        'tower_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.24 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)),
        matDarkWood
    ));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    const ridgeSpikeGeo = bakeConvexEdgeHighlight(spikeProfile(0.62 * S, 0.075 * S));
    for (const rx of [-L.roofW * 0.34, 0, L.roofW * 0.34]) {
        const rsp = makeMesh(`roof_ridge_spike_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, ridgeSpikeGeo, matIron);
        rsp.position.set(rx, roofBaseY + L.pitchH + 0.12 * S, 0);
        animGroup.add(rsp);
    }
    ridgeSpikeGeo.dispose();

    // 8. Rear Climbing Ladder (-Z Back Detail) & Watch Deck War Drum (Top-Down Detail)
    const ladBotZ = -(L.dadoD * 0.5 + 0.22 * S);
    const ladTopZ = -(L.deckD * 0.5 - 0.04 * S);
    for (const lx of [-0.26 * S, 0.26 * S]) {
        makeStrutBetween(
            `rear_ladder_rail_${lx > 0 ? 'l' : 'r'}`,
            [lx, L.plinthH - 0.02 * S, ladBotZ],
            [lx, deckTopY + 0.04 * S, ladTopZ],
            0.042 * S,
            matTimber,
            { parent: animGroup, embed: 0.03 * S }
        );
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.5) / rungCount;
        const ry = L.plinthH + u * (deckTopY - L.plinthH - 0.06 * S);
        const rz = ladBotZ + u * (ladTopZ - ladBotZ);
        makeStrutBetween(`rear_ladder_rung_${r + 1}`, [-0.26 * S, ry, rz], [0.26 * S, ry, rz], 0.030 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
    }

    const drumGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.32 * S, 0.24 * S], [0.29 * S, 0.48 * S], [0, 0.48 * S]
    ], lodSeg(14, 10));
    const warDrum = markNamedPart(makeMesh('deck_war_drum', drumGeo, matBone));
    warDrum.position.set(0.68 * S, deckTopY - 0.01 * S, -0.58 * S);
    animGroup.add(warDrum);

    // 9. Hero Asymmetric Accents: Skinned War Banner (-X) & Hanging Signal Brazier (+X)
    let brazierPos = [L.deckW * 0.5 + 0.52 * S, deckTopY + 0.34 * S, 0.28 * S];
    if (hasBannerAndBrazier) {
        // War Banner Mast (-X side)
        const mastX = -(L.deckW * 0.5 + 0.14 * S);
        const mastZ = 0.42 * S;
        const mastTopY = roofBaseY + L.pitchH + 0.58 * S;
        makeStrutBetween('war_banner_mast', [mastX, deckY + 0.04 * S, mastZ], [mastX, mastTopY, mastZ], 0.052 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('war_banner_crossbar', [mastX, mastTopY - 0.18 * S, mastZ], [mastX - 0.86 * S, mastTopY - 0.18 * S, mastZ], 0.034 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const flagPivot = mountPivotAtLocal('flag_banner_pivot', animGroup, [mastX - 0.44 * S, mastTopY - 0.20 * S, mastZ], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 18], z: [-14, 14] },
            idleMotion: { swayAmpDeg: 8, swayHz: 0.65 }
        });
        const flagGeo = makeSubdividedSheet(0.76 * S, 1.38 * S, 0.025 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.68, curveZ: -0.06 * S, pleatAmp: 0.03 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('orc_war_banner_cloth', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot, ignoreGroundAlign: true
        });
        flagRig.mesh.receiveShadow = false;
        for (let bi = 0; bi < flagRig.bones.length; bi++) {
            registerJoint(flagRig.bones[bi], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-22, 22], y: [-18, 18], z: [-16, 16] }
            });
        }

        // Hanging Signal Brazier (+X side)
        const armY = deckTopY + L.parapetH + 0.56 * S;
        const armX0 = L.deckW * 0.5 - 0.10 * S;
        const armX1 = L.deckW * 0.5 + 0.64 * S;
        const armZ = 0.28 * S;
        makeStrutBetween('brazier_arm_beam', [armX0, armY, armZ], [armX1, armY + 0.14 * S, armZ], 0.046 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('brazier_arm_brace', [armX0, armY - 0.48 * S, armZ], [armX0 + 0.44 * S, armY + 0.06 * S, armZ], 0.034 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const bowlCenterX = armX1 - 0.12 * S;
        const bowlY = armY - 0.54 * S;
        brazierPos = [bowlCenterX, bowlY + 0.26 * S, armZ];

        const rBrazier = 0.32 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0], [rBrazier * 0.45, 0.03 * S], [rBrazier * 0.92, 0.16 * S], [rBrazier, 0.28 * S], [rBrazier * 0.84, 0.28 * S], [0, 0.16 * S]
        ], lodSeg(14, 10));
        const brazierBowl = markNamedPart(makeMesh('signal_brazier_bowl', bowlGeo, matIron));
        brazierBowl.position.set(bowlCenterX, bowlY, armZ);
        animGroup.add(brazierBowl);

        for (const dz of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`brazier_chain_${dz > 0 ? 'f' : 'b'}`, [bowlCenterX, armY + 0.10 * S, armZ + dz * 0.3], [bowlCenterX, bowlY + 0.26 * S, armZ + dz], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }

        const emberGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 88 });
        const emberCore = markNamedPart(makeMesh('signal_brazier_embers', emberGeo, matEmber, false));
        emberCore.position.set(bowlCenterX, bowlY + 0.25 * S, armZ);
        animGroup.add(emberCore);
    }

    // 10. Mandatory Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.dadoD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.24 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, deckTopY + L.parapetH + 0.06 * S, paraOffset], [0, 0, 0], { accepts: ['weapon_ranged', 'vfx_muzzle'] });
    if (hasBannerAndBrazier) {
        addSocket('vfx_emitter', animGroup, brazierPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_breath'] });
    }

    addAutoCollider(plinth, { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([stoneDado, shaftMesh], { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(deckMesh, { name: 'col_tower_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_tower_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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