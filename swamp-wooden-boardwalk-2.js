// Asset: swamp_wooden_boardwalk | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Vinyl-chibi swamp diorama boardwalk with weathered cypress planks, pilings, rope rails, lantern post & marsh flora.

export const meta = {
    id: 'swamp_wooden_boardwalk',
    name: 'Swamp Wooden Boardwalk',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkway_surface', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['swamp', 'marsh', 'boardwalk', 'wooden', 'bridge', 'pier', 'bayou', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bayou_cypress', options: ['bayou_cypress', 'mossy_bog', 'twilight_fen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boardwalkLength: { type: 'number', group: 'proportion', default: 4.2, min: 3.4, max: 5.0, step: 0.4 },
        hasLanternAndSign: { type: 'boolean', group: 'structure', default: true },
        hasRopeRailing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bayou Cypress Walk', values: { colorway: 'bayou_cypress', accentColor: '', boardwalkLength: 4.2, hasLanternAndSign: true, hasRopeRailing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Bog Crossing', values: { colorway: 'bayou_cypress', accentColor: '', boardwalkLength: 3.4, hasLanternAndSign: false, hasRopeRailing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mossy Pier', values: { colorway: 'mossy_bog', accentColor: '', boardwalkLength: 5.0, hasLanternAndSign: true, hasRopeRailing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Lantern Span', values: { colorway: 'twilight_fen', accentColor: '#FF9E2C', boardwalkLength: 4.6, hasLanternAndSign: true, hasRopeRailing: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Roped Marsh Footway', values: { colorway: 'mossy_bog', accentColor: '#66F0A8', boardwalkLength: 3.8, hasLanternAndSign: false, hasRopeRailing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['swamp_stilt_hut', 'swamp_cypress_tree', 'swamp_wooden_rowboat', 'swamp_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bayou_cypress', 'mossy_bog', 'twilight_fen'], 'bayou_cypress');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boardwalkLength = clamp(options.boardwalkLength, 3.4, 5.0, 4.2);
    const hasLanternAndSign = options.hasLanternAndSign !== undefined ? Boolean(options.hasLanternAndSign) : true;
    const hasRopeRailing = options.hasRopeRailing !== undefined ? Boolean(options.hasRopeRailing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boardwalkLength, hasLanternAndSign, hasRopeRailing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bayou_cypress: {
            wood: '#8B6240', timber: '#5B3E26', mud: '#4E4436', water: '#2A4E44',
            moss: '#4D8B46', rope: '#B89B6A', iron: '#3A4048', mushroom: '#D97B48', glow: '#FF9E2C'
        },
        mossy_bog: {
            wood: '#7A5E44', timber: '#4B3A29', mud: '#423D32', water: '#23463A',
            moss: '#5CA64A', rope: '#A89468', iron: '#3D4446', mushroom: '#C4D952', glow: '#98F56E'
        },
        twilight_fen: {
            wood: '#6A534B', timber: '#433434', mud: '#3A353E', water: '#213548',
            moss: '#3A7858', rope: '#9C8B74', iron: '#343A46', mushroom: '#8D6CE0', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bayou_cypress;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plankCount = Math.max(7, Math.round(boardwalkLength / 0.40));
    const pilingPairs = boardwalkLength >= 4.6 ? 4 : 3;

    const L = strictLayout({
        S,
        boardwalkL: boardwalkLength * S,
        deckW: 1.72 * S,
        deckY: 0.62 * S,
        plankH: 0.085 * S,
        deckTopY: 0.62 * S + 0.085 * S,
        plinthW: 3.15 * S,
        plinthH: 0.24 * S,
        plinthD: (boardwalkLength + 0.85) * S,
        waterY: 0.26 * S,
        stringerH: 0.14 * S,
        stringerW: 0.13 * S,
        rPiling: 0.095 * S,
        postTopY: 1.48 * S,
        plankCount,
        pilingPairs
    });

    const matMud = makeMat('mat_swamp_mud', 'stone_mineral', {
        color: pal.mud, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWater = makeMat('mat_swamp_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matWood = makeMat('mat_swamp_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.75, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matTimber = makeMat('mat_swamp_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.80, metalness: 0.03, microKind: 'bark', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_swamp_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matRope = makeMat('mat_swamp_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_swamp_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMushroom = makeMat('mat_swamp_mushroom', 'organic_skin', {
        color: pal.mushroom, roughness: 0.44, metalness: 0.04
    });
    const matGlow = makeMat('mat_swamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bayou_cypress;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_swamp_mud) matByName.mat_swamp_mud.color.set(p.mud);
        if (matByName.mat_swamp_water) matByName.mat_swamp_water.color.set(p.water);
        if (matByName.mat_swamp_wood) matByName.mat_swamp_wood.color.set(p.wood);
        if (matByName.mat_swamp_timber) matByName.mat_swamp_timber.color.set(p.timber);
        if (matByName.mat_swamp_moss) matByName.mat_swamp_moss.color.set(p.moss);
        if (matByName.mat_swamp_rope) matByName.mat_swamp_rope.color.set(p.rope);
        if (matByName.mat_swamp_iron) matByName.mat_swamp_iron.color.set(p.iron);
        if (matByName.mat_swamp_mushroom) matByName.mat_swamp_mushroom.color.set(p.mushroom);
        if (matByName.mat_swamp_glow) {
            matByName.mat_swamp_glow.color.set(g);
            setDayEmissive(matByName.mat_swamp_glow, g, 0.28);
            setNightEmissive(matByName.mat_swamp_glow, g, 1.55);
        }
    });

    // 1. Primary Diorama Mud Plinth & Glossy Swamp Water Basin
    const mudPlinth = markNamedPart(makeMesh(
        'swamp_mud_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35),
        matMud
    ));
    mudPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(mudPlinth);

    const waterSlab = markNamedPart(makeMesh(
        'swamp_water_surface',
        makeRoundedBox(L.plinthW - 0.36 * S, 0.07 * S, L.plinthD - 0.42 * S, 0.03 * S, 2, 2.4),
        matWater
    ));
    waterSlab.position.set(0, L.waterY - 0.035 * S, 0);
    animGroup.add(waterSlab);

    // Raised mossy bank mounds at both ends (+Z and -Z) and flanks to frame the water
    const bankEndGeo = makeRoundedBox(L.deckW + 0.52 * S, 0.26 * S, 0.54 * S, 0.09 * S, 2, 2.35, 0.90);
    for (const sgn of [-1, 1]) {
        const bank = markNamedPart(makeMesh(`swamp_mud_bank_${sgn > 0 ? 'f' : 'b'}`, bankEndGeo, matMud));
        bank.position.set(0, L.plinthH + 0.09 * S, sgn * (L.plinthD * 0.5 - 0.34 * S));
        animGroup.add(bank);

        const mossCap = makeMesh(`swamp_bank_moss_${sgn > 0 ? 'f' : 'b'}`, makeRoundedBox(L.deckW + 0.36 * S, 0.06 * S, 0.40 * S, 0.025 * S, 2, 2.4), matMoss);
        mossCap.position.set(0, L.plinthH + 0.21 * S, sgn * (L.plinthD * 0.5 - 0.35 * S));
        animGroup.add(mossCap);
    }
    bankEndGeo.dispose();

    // 2. Submerged Pilings, Longitudinal Stringers, Cross-Joists & Knee Braces
    const stringerX = L.deckW * 0.36;
    const stringerY = L.deckY - L.stringerH * 0.5 + 0.015 * S;
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stringerW, L.stringerH, L.boardwalkL - 0.14 * S, 0.025 * S, 2, 2.45));
    for (const sgn of [-1, 1]) {
        const str = markNamedPart(makeMesh(`boardwalk_stringer_${sgn > 0 ? 'l' : 'r'}`, stringerGeo, matTimber));
        str.position.set(sgn * stringerX, stringerY, 0);
        animGroup.add(str);
    }
    stringerGeo.dispose();

    const pilingX = L.deckW * 0.45;
    const pilingZList = [];
    for (let i = 0; i < L.pilingPairs; i++) {
        const u = L.pilingPairs > 1 ? i / (L.pilingPairs - 1) : 0.5;
        pilingZList.push((-0.42 + u * 0.84) * L.boardwalkL);
    }

    const shortPilingH = L.deckY + 0.18 * S;
    const tallPilingH = L.postTopY;
    const makePilingGeo = (h, rBase, rTop) => makeLatheProfile([
        [0, 0],
        [rBase * 1.24, 0],
        [rBase * 1.15, 0.14 * S],
        [rBase, 0.32 * S],
        [rTop * 1.03, h - 0.07 * S],
        [rTop * 0.86, h - 0.015 * S],
        [0, h]
    ], 10);

    const shortPileGeo = makePilingGeo(shortPilingH, L.rPiling, L.rPiling * 0.88);
    const tallPileGeo = makePilingGeo(tallPilingH, L.rPiling * 1.04, L.rPiling * 0.84);
    const joistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.08 * S, 0.11 * S, 0.12 * S, 0.02 * S, 1, 2.5));
    const capRingGeo = makeLatheProfile([
        [0, 0],
        [L.rPiling * 0.96, 0],
        [L.rPiling * 0.98, 0.055 * S],
        [L.rPiling * 0.88, 0.07 * S],
        [0, 0.07 * S]
    ], 10);

    for (let i = 0; i < pilingZList.length; i++) {
        const pz = pilingZList[i];
        const joist = makeMesh(`boardwalk_joist_${i + 1}`, joistGeo, matTimber);
        joist.position.set(0, stringerY - 0.04 * S, pz);
        animGroup.add(joist);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const isTall = hasRopeRailing;
            const pile = markNamedPart(makeMesh(`boardwalk_piling_${tag}_${i + 1}`, isTall ? tallPileGeo : shortPileGeo, matTimber));
            pile.position.set(sgn * pilingX, L.plinthH * 0.45, pz);
            pile.rotation.z = (rand() - 0.5) * 0.045;
            pile.rotation.x = (rand() - 0.5) * 0.035;
            animGroup.add(pile);

            if (isTall) {
                const cap = makeMesh(`piling_iron_cap_${tag}_${i + 1}`, capRingGeo, matIron);
                cap.position.set(sgn * pilingX, L.plinthH * 0.45 + tallPilingH - 0.04 * S, pz);
                animGroup.add(cap);
            }

            // Diagonal knee brace connecting piling to cross-joist
            makeStrutBetween(
                `piling_brace_${tag}_${i + 1}`,
                [sgn * pilingX, L.waterY + 0.02 * S, pz],
                [sgn * (pilingX - 0.34 * S), stringerY - 0.04 * S, pz],
                0.036 * S,
                matTimber,
                { parent: animGroup, embed: 0.025 * S, radialSeg: 7 }
            );
        }
    }
    shortPileGeo.dispose(); tallPileGeo.dispose(); joistGeo.dispose(); capRingGeo.dispose();

    // 3. Weathered Cypress Boardwalk Planks & Iron Bolts
    const usableL = L.boardwalkL - 0.24 * S;
    const stepZ = usableL / L.plankCount;
    const plankD = stepZ * 0.80;
    const boltGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
    ], 6);

    for (let i = 0; i < L.plankCount; i++) {
        const pz = -usableL * 0.5 + (i + 0.5) * stepZ;
        const wJitter = (rand() - 0.5) * 0.14 * S;
        const xJitter = (rand() - 0.5) * 0.05 * S;
        const pW = L.deckW + wJitter;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(pW, L.plankH, plankD, 0.022 * S, 2, 2.4));
        const plank = markNamedPart(makeMesh(`boardwalk_plank_${i + 1}`, plankGeo, matWood));
        const tiltZ = (rand() - 0.5) * 0.052;
        const tiltY = (rand() - 0.5) * 0.042;
        const tiltX = (rand() - 0.5) * 0.032;
        plank.position.set(xJitter, L.deckY + L.plankH * 0.5 + (rand() - 0.5) * 0.008 * S, pz);
        plank.rotation.set(tiltX, tiltY, tiltZ);
        animGroup.add(plank);

        // Chunky iron nail bolts seated over both stringers
        for (const sgn of [-1, 1]) {
            const bolt = makeMesh(`plank_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matIron);
            bolt.position.set(sgn * stringerX + (rand() - 0.5) * 0.03 * S, L.deckTopY - 0.004 * S, pz + (rand() - 0.5) * 0.03 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // Sloped Entry Ramp Planks bridging boardwalk ends down to mud banks
    const rampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.06 * S, L.plankH * 1.05, 0.44 * S, 0.024 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const ramp = markNamedPart(makeMesh(`boardwalk_entry_ramp_${sgn > 0 ? 'f' : 'b'}`, rampGeo, matWood));
        ramp.position.set(0, L.deckY - 0.06 * S, sgn * (L.boardwalkL * 0.5 + 0.06 * S));
        ramp.rotation.x = sgn * 0.34;
        animGroup.add(ramp);
    }
    rampGeo.dispose();

    // 4. Optional Sagging Hemp Rope Railings & Post Lashings
    if (hasRopeRailing) {
        const rRope = 0.032 * S;
        const ropeAttachY = L.plinthH * 0.45 + tallPilingH - 0.16 * S;
        const lashGeo = makeLatheProfile([
            [0, 0], [L.rPiling * 1.12, 0], [L.rPiling * 1.18, 0.045 * S], [L.rPiling * 1.12, 0.09 * S], [0, 0.09 * S]
        ], 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let i = 0; i < pilingZList.length; i++) {
                const lash = makeMesh(`rope_lashing_${tag}_${i + 1}`, lashGeo, matRope);
                lash.position.set(sgn * pilingX, ropeAttachY - 0.045 * S, pilingZList[i]);
                animGroup.add(lash);
            }
            for (let i = 0; i < pilingZList.length - 1; i++) {
                const z0 = pilingZList[i];
                const z1 = pilingZList[i + 1];
                const pts = [];
                for (let k = 0; k <= 6; k++) {
                    const t = k / 6;
                    const sag = Math.sin(t * Math.PI) * 0.16 * S;
                    const sway = Math.sin(t * Math.PI) * sgn * 0.02 * S;
                    pts.push([sgn * pilingX + sway, ropeAttachY - sag, z0 + (z1 - z0) * t]);
                }
                const ropeGeo = makeTaperedTube(pts, rRope, 14, 7, { profile: 'round', capEnds: true });
                const rope = markNamedPart(makeMesh(`boardwalk_rope_${tag}_${i + 1}`, ropeGeo, matRope));
                animGroup.add(rope);
            }
        }
        lashGeo.dispose();
    }

    // 5. Optional Asymmetric Hero Swamp Lantern Post & Twin-Chain Hanging Signboard
    if (hasLanternAndSign) {
        const postX = L.deckW * 0.5 + 0.24 * S;
        const postZ = L.boardwalkL * 0.16;
        const postH = 2.18 * S;
        const rPost = 0.088 * S;

        const lPostGeo = makeLatheProfile([
            [0, 0], [rPost * 1.32, 0], [rPost * 1.12, 0.24 * S],
            [rPost * 0.92, postH * 0.55], [rPost * 0.80, postH - 0.06 * S],
            [rPost * 0.65, postH], [0, postH]
        ], 10);
        const lPost = markNamedPart(makeMesh('swamp_lantern_post', lPostGeo, matTimber));
        lPost.position.set(postX, L.plinthH * 0.5, postZ);
        animGroup.add(lPost);

        // Cross-arm extending inward over walkway (+X -> -X) and outward (+X) for signboard
        const armY = L.plinthH * 0.5 + postH - 0.22 * S;
        const armMesh = markNamedPart(makeMesh(
            'lantern_cross_arm',
            bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.095 * S, 0.095 * S, 0.02 * S, 2, 2.4)),
            matTimber
        ));
        armMesh.position.set(postX - 0.10 * S, armY, postZ);
        animGroup.add(armMesh);

        makeStrutBetween(
            'lantern_arm_brace',
            [postX - 0.04 * S, armY - 0.36 * S, postZ],
            [postX - 0.40 * S, armY - 0.02 * S, postZ],
            0.032 * S,
            matTimber,
            { parent: animGroup, embed: 0.025 * S, radialSeg: 7 }
        );

        // Hanging Harbor Lantern (inward side, over boardwalk edge)
        const lanX = postX - 0.46 * S;
        const lanTopY = armY - 0.24 * S;
        makeStrutBetween(
            'lantern_hang_chain',
            [lanX, armY - 0.02 * S, postZ],
            [lanX, lanTopY + 0.04 * S, postZ],
            0.015 * S,
            matIron,
            { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
        );

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.13 * S, 0.06 * S], [0.06 * S, 0.13 * S], [0, 0.15 * S]
        ], 8);
        const lanCap = markNamedPart(makeMesh('swamp_lantern_cap', lanCapGeo, matIron));
        lanCap.position.set(lanX, lanTopY - 0.08 * S, postZ);
        animGroup.add(lanCap);

        const lanBaseGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.14 * S, 0.05 * S], [0.11 * S, 0.07 * S], [0, 0.07 * S]
        ], 8);
        const lanBase = makeMesh('swamp_lantern_base', lanBaseGeo, matIron);
        lanBase.position.set(lanX, lanTopY - 0.36 * S, postZ);
        animGroup.add(lanBase);

        const lanCoreGeo = makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.098 * S, 0.11 * S], [0.082 * S, 0.22 * S], [0, 0.22 * S]
        ], 10);
        const lanCore = markNamedPart(makeMesh('swamp_lantern_glow', lanCoreGeo, matGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.30 * S, postZ);
        animGroup.add(lanCore);

        for (let c = 0; c < 4; c++) {
            const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = lanX + Math.cos(ang) * 0.115 * S;
            const cz = postZ + Math.sin(ang) * 0.115 * S;
            makeStrutBetween(
                `lantern_cage_bar_${c + 1}`,
                [cx, lanTopY - 0.33 * S, cz],
                [cx, lanTopY - 0.06 * S, cz],
                0.011 * S,
                matIron,
                { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
            );
        }

        // Twin-Chain Hanging Swamp Signboard (outward side, clamped inside plinth)
        const signX = Math.min(L.plinthW * 0.5 - 0.28 * S, postX + 0.26 * S);
        const signY = armY - 0.36 * S;
        const signW = 0.44 * S;
        const signH = 0.34 * S;
        const signBoard = markNamedPart(makeMesh(
            'swamp_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.065 * S, 0.016 * S, 2, 2.4)),
            matWood
        ));
        signBoard.position.set(signX, signY, postZ);
        animGroup.add(signBoard);

        for (const dx of [-signW * 0.30, signW * 0.30]) {
            makeStrutBetween(
                `sign_chain_${dx > 0 ? 'l' : 'r'}`,
                [signX + dx, armY - 0.02 * S, postZ],
                [signX + dx, signY + signH * 0.5 - 0.01 * S, postZ],
                0.012 * S,
                matIron,
                { parent: animGroup, embed: 0.018 * S, radialSeg: 6 }
            );
        }

        const signDecalMat = makeCanvasDecal('mat_swamp_sign_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: pal.timber, primaryColor: '#E8C476', accentColor: pal.moss
            });
            ctx2d.fillStyle = '#F6E8C8';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAYOU', w * 0.5, h * 0.88, w * 0.82);
        }, { width: 512, height: 512, roughness: 0.48, metalness: 0.08 });

        mountSurfaceDecal('swamp_sign_decal_front', signBoard, signDecalMat, [signW * 0.84, signH * 0.82], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });
        mountSurfaceDecal('swamp_sign_decal_back', signBoard, signDecalMat, [signW * 0.84, signH * 0.82], {
            face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 6. Swamp Flora & Storytelling Scatter (Lily Pads, Cattail Reeds, Mossy Boulders, Marsh Mushrooms)
    const lilyShape = [];
    for (let k = 0; k < 14; k++) {
        const a = 0.28 + (k / 13) * (Math.PI * 2 - 0.56);
        lilyShape.push([Math.cos(a) * 0.20 * S, Math.sin(a) * 0.20 * S]);
    }
    lilyShape.push([0, 0]);
    const lilyGeo = makeBeveledExtrude(lilyShape, 0.024 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.01 * S });

    const lilyCoords = [
        [-L.deckW * 0.68, L.boardwalkL * 0.26, 0.4, 1.05],
        [-L.deckW * 0.58, -L.boardwalkL * 0.14, 2.1, 0.85],
        [L.deckW * 0.66, -L.boardwalkL * 0.28, 1.3, 1.12],
        [L.deckW * 0.58, L.boardwalkL * 0.34, 3.8, 0.80]
    ];
    for (let i = 0; i < lilyCoords.length; i++) {
        const [lx, lz, lRot, lSc] = lilyCoords[i];
        const clampedX = clamp(lx, -(L.plinthW * 0.5 - 0.30 * S), L.plinthW * 0.5 - 0.30 * S, lx);
        const clampedZ = clamp(lz, -(L.plinthD * 0.5 - 0.48 * S), L.plinthD * 0.5 - 0.48 * S, lz);
        const pad = makeMesh(`swamp_lilypad_${i + 1}`, lilyGeo, matMoss);
        pad.position.set(clampedX, L.waterY + 0.006 * S, clampedZ);
        pad.rotation.y = lRot;
        pad.scale.set(lSc, 1, lSc);
        animGroup.add(pad);
    }
    lilyGeo.dispose();

    // Cattail Reed Clusters rooted on opposite marsh corners (front-right & back-left)
    const reedHeadGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0.02 * S], [0.032 * S, 0.10 * S],
        [0.030 * S, 0.20 * S], [0.018 * S, 0.24 * S], [0, 0.26 * S]
    ], 8);
    const reedClusters = [
        [-L.deckW * 0.66, L.boardwalkL * 0.34],
        [L.deckW * 0.64, -L.boardwalkL * 0.32],
        [-L.deckW * 0.68, -L.boardwalkL * 0.26]
    ];
    for (let ci = 0; ci < reedClusters.length; ci++) {
        const cx = clamp(reedClusters[ci][0], -(L.plinthW * 0.5 - 0.24 * S), L.plinthW * 0.5 - 0.24 * S, reedClusters[ci][0]);
        const cz = clamp(reedClusters[ci][1], -(L.plinthD * 0.5 - 0.32 * S), L.plinthD * 0.5 - 0.32 * S, reedClusters[ci][1]);
        for (let r = 0; r < 3; r++) {
            const ang = (r / 3) * Math.PI * 2 + ci * 0.9;
            const ox = cx + Math.cos(ang) * 0.09 * S;
            const oz = cz + Math.sin(ang) * 0.09 * S;
            const rH = (0.72 + (r % 2) * 0.18) * S;
            const leanX = Math.cos(ang) * 0.09 * S;
            const leanZ = Math.sin(ang) * 0.09 * S;
            const stalkGeo = makeTaperedTube(
                [[ox, L.plinthH * 0.6, oz], [ox + leanX * 0.4, L.plinthH + rH * 0.55, oz + leanZ * 0.4], [ox + leanX, L.plinthH + rH, oz + leanZ]],
                [0.016 * S, 0.012 * S, 0.008 * S],
                8, 6, { profile: 'round', capEnds: true }
            );
            animGroup.add(makeMesh(`swamp_reed_stalk_${ci + 1}_${r + 1}`, stalkGeo, matMoss));

            const head = makeMesh(`swamp_cattail_head_${ci + 1}_${r + 1}`, reedHeadGeo, matTimber);
            head.position.set(ox + leanX * 0.82, L.plinthH + rH * 0.72, oz + leanZ * 0.82);
            head.rotation.set(leanZ * 0.8, 0, -leanX * 0.8);
            animGroup.add(head);
        }
    }
    reedHeadGeo.dispose();

    // Mossy Boulders & Glowing Marsh Mushrooms (Asymmetric back-right focal cluster)
    const rockGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.76, scaleZ: 1.05, seed: 17 });
    const rockCoords = [
        [-L.deckW * 0.64, -L.boardwalkL * 0.36, 1.0],
        [L.deckW * 0.65, L.boardwalkL * 0.36, 0.78]
    ];
    for (let i = 0; i < rockCoords.length; i++) {
        const [rx, rz, rSc] = rockCoords[i];
        const boulder = makeMesh(`swamp_moss_boulder_${i + 1}`, rockGeo, matMud);
        boulder.position.set(
            clamp(rx, -(L.plinthW * 0.5 - 0.28 * S), L.plinthW * 0.5 - 0.28 * S, rx),
            L.plinthH + 0.04 * S,
            clamp(rz, -(L.plinthD * 0.5 - 0.30 * S), L.plinthD * 0.5 - 0.30 * S, rz)
        );
        boulder.scale.setScalar(rSc);
        animGroup.add(boulder);
    }
    rockGeo.dispose();

    const mushStemGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.026 * S, 0.12 * S], [0.028 * S, 0.18 * S], [0, 0.18 * S]], 8);
    const mushCapGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.03 * S], [0.075 * S, 0.08 * S], [0, 0.10 * S]], 10);
    const mushSpots = [
        [-L.deckW * 0.58, -L.boardwalkL * 0.42, 1.0],
        [-L.deckW * 0.48, -L.boardwalkL * 0.45, 0.72]
    ];
    for (let i = 0; i < mushSpots.length; i++) {
        const [mx, mz, mSc] = mushSpots[i];
        const cmx = clamp(mx, -(L.plinthW * 0.5 - 0.22 * S), L.plinthW * 0.5 - 0.22 * S, mx);
        const cmz = clamp(mz, -(L.plinthD * 0.5 - 0.26 * S), L.plinthD * 0.5 - 0.26 * S, mz);
        const stem = makeMesh(`swamp_mushroom_stem_${i + 1}`, mushStemGeo, matRope);
        stem.position.set(cmx, L.plinthH + 0.10 * S, cmz);
        stem.scale.setScalar(mSc);
        const cap = makeMesh(`swamp_mushroom_cap_${i + 1}`, mushCapGeo, i === 0 ? matMushroom : matGlow, i === 0);
        cap.position.set(cmx, L.plinthH + (0.10 + 0.16 * mSc) * S, cmz);
        cap.scale.setScalar(mSc);
        animGroup.add(stem, cap);
    }
    mushStemGeo.dispose(); mushCapGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.boardwalkL * 0.5 + 0.14 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('back_entry', animGroup, [0, L.deckTopY, -(L.boardwalkL * 0.5 + 0.14 * S)], [0, Math.PI, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(mudPlinth, { name: 'col_swamp_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_boardwalk_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}