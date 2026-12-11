// Asset: harbor_wooden_pier | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Standalone vinyl_chibi miniature diorama harbor wooden pier with pilings, planked deck,
// stone quay abutment, lantern post, optional harbor booth & jib crane, and maritime cargo props.

export const meta = {
    id: 'harbor_wooden_pier',
    name: 'Harbor Wooden Pier',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['pier', 'harbor', 'dock', 'maritime', 'pirate_cove', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_oak', options: ['weathered_oak', 'crimson_wharf', 'navy_port'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pierLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.0, max: 6.4, step: 0.6 },
        hasDockHouseAndCrane: { type: 'boolean', group: 'structure', default: true },
        hasCargoProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Weathered Oak Pier', values: { colorway: 'weathered_oak', accentColor: '', pierLength: 5.2, hasDockHouseAndCrane: true, hasCargoProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quiet Fishing Jetty', values: { colorway: 'weathered_oak', accentColor: '', pierLength: 4.0, hasDockHouseAndCrane: false, hasCargoProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Trading Wharf', values: { colorway: 'crimson_wharf', accentColor: '', pierLength: 6.4, hasDockHouseAndCrane: true, hasCargoProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Harbor', values: { colorway: 'navy_port', accentColor: '#FF9E2C', pierLength: 5.2, hasDockHouseAndCrane: true, hasCargoProps: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Cargo Dock', values: { colorway: 'crimson_wharf', accentColor: '#FFBE42', pierLength: 5.8, hasDockHouseAndCrane: false, hasCargoProps: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_fishing_boat', 'harbor_lighthouse_tower', 'stylized_treasure_chest', 'dockside_cargo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_oak', 'crimson_wharf', 'navy_port'], 'weathered_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pierLength = clamp(options.pierLength, 4.0, 6.4, 5.2);
    const hasDockHouseAndCrane = options.hasDockHouseAndCrane !== undefined ? Boolean(options.hasDockHouseAndCrane) : true;
    const hasCargoProps = options.hasCargoProps !== undefined ? Boolean(options.hasCargoProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pierLength, hasDockHouseAndCrane, hasCargoProps, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_oak: {
            woodMain: '#9C6B3F', woodDark: '#6A4527', stone: '#767E8A', roof: '#3B566E',
            canvas: '#C93B4B', water: '#2A7F9E', rope: '#CBB286', glow: '#FF9E2C'
        },
        crimson_wharf: {
            woodMain: '#A66F42', woodDark: '#633B22', stone: '#6E737D', roof: '#8E323C',
            canvas: '#D4A24C', water: '#287694', rope: '#D1BA90', glow: '#FFAE38'
        },
        navy_port: {
            woodMain: '#8D6748', woodDark: '#563D28', stone: '#687380', roof: '#264463',
            canvas: '#2F6FD6', water: '#1F6384', rope: '#C6B089', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pilingPairs = pierLength <= 4.3 ? 3 : (pierLength >= 6.0 ? 5 : 4);
    const totalLen = pierLength * S;
    const deckW = 2.48 * S;
    const quayD = 1.12 * S;
    const quayZ = -totalLen * 0.5 + quayD * 0.5;
    const quayFrontZ = quayZ + quayD * 0.5;
    const deckFrontZ = totalLen * 0.5;
    const deckSpanLen = deckFrontZ - quayFrontZ;
    const deckY = 1.04 * S;
    const plankH = 0.11 * S;
    const deckTopY = deckY + plankH;

    const L = strictLayout({
        S,
        pilingPairs,
        totalLen,
        baseW: deckW + 1.48 * S,
        baseD: totalLen + 0.92 * S,
        rimH: 0.14 * S,
        waterH: 0.24 * S,
        deckW,
        quayD,
        quayW: deckW + 0.54 * S,
        quayZ,
        quayFrontZ,
        deckFrontZ,
        deckSpanLen,
        deckY,
        plankH,
        deckTopY,
        pilingX: deckW * 0.45,
        pilingTopY: deckTopY + 0.62 * S,
        rPiling: 0.135 * S,
        boothW: 1.12 * S,
        boothD: 1.34 * S,
        boothH: 1.66 * S,
        boothX: -deckW * 0.25,
        boothZ: quayFrontZ + 0.46 * S,
        hasDockHouseAndCrane,
        hasCargoProps
    });

    const weatherOpt = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;
    const matWoodMain = makeMat('mat_pier_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.72, metalness: 0.03, weathering: weatherOpt });
    const matWoodDark = makeMat('mat_pier_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, weathering: weatherOpt });
    const matStone = makeMat('mat_pier_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weatherOpt });
    const matRoof = makeMat('mat_pier_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matCanvas = makeMat('mat_pier_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matCream = makeMat('mat_pier_cream', 'secondary_trim', { color: '#F2E7D3', roughness: 0.72, metalness: 0.02 });
    const matRope = makeMat('mat_pier_rope', 'secondary_trim', { color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', { color: '#383F49', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86 });
    const matWater = makeMat('mat_pier_water', 'glass_clear', { color: pal.water, roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.84, depthWrite: false });
    const matGlow = makeMat('mat_pier_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pier_wood_main) matByName.mat_pier_wood_main.color.set(p.woodMain);
        if (matByName.mat_pier_wood_dark) matByName.mat_pier_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pier_stone) matByName.mat_pier_stone.color.set(p.stone);
        if (matByName.mat_pier_roof) matByName.mat_pier_roof.color.set(p.roof);
        if (matByName.mat_pier_canvas) matByName.mat_pier_canvas.color.set(p.canvas);
        if (matByName.mat_pier_water) matByName.mat_pier_water.color.set(p.water);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_lantern_glow) {
            matByName.mat_pier_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pier_lantern_glow, g, 0.26);
            setNightEmissive(matByName.mat_pier_lantern_glow, g, 1.55);
        }
    });

    // 1. Seabed Rim & Coastal Water Diorama Plinth
    const seabedRim = markNamedPart(makeMesh('pier_seabed_rim', makeRoundedBox(L.baseW, L.rimH, L.baseD, 0.06 * S, 2, 2.4), matStone));
    seabedRim.position.set(0, L.rimH * 0.5, 0);
    animGroup.add(seabedRim);

    const waterBase = markNamedPart(makeMesh('pier_water_surface', makeRoundedBox(L.baseW - 0.14 * S, L.waterH, L.baseD - 0.14 * S, 0.08 * S, 2, 2.4), matWater, false));
    waterBase.position.set(0, 0.04 * S + L.waterH * 0.5, 0);
    animGroup.add(waterBase);

    // 2. Shoreline Stone Quay Abutment (-Z Anchor)
    const quayH = L.deckTopY - L.rimH + 0.02 * S;
    const quayWall = markNamedPart(makeMesh('pier_quay_wall', makeRoundedBox(L.quayW, quayH, L.quayD, 0.07 * S, 2, 2.45, 0.94), matStone));
    quayWall.position.set(0, L.rimH - 0.02 * S + quayH * 0.5, L.quayZ);
    animGroup.add(quayWall);

    const quayCap = makeMesh('pier_quay_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.quayW + 0.10 * S, 0.12 * S, L.quayD + 0.10 * S, 0.03 * S, 2, 2.5)), matStone);
    quayCap.position.set(0, L.deckTopY - 0.02 * S, L.quayZ);
    animGroup.add(quayCap);

    // Stone entrance steps on the -Z rear face (clamped strictly inside plinth)
    const stepW = 1.24 * S;
    const step1 = makeMesh('quay_rear_step_1', makeRoundedBox(stepW, 0.24 * S, 0.30 * S, 0.03 * S, 1, 2.5), matStone);
    step1.position.set(0, L.rimH + 0.12 * S, L.quayZ - L.quayD * 0.5 - 0.12 * S);
    const step2 = makeMesh('quay_rear_step_2', makeRoundedBox(stepW - 0.08 * S, 0.50 * S, 0.22 * S, 0.03 * S, 1, 2.5), matStone);
    step2.position.set(0, L.rimH + 0.25 * S, L.quayZ - L.quayD * 0.5 - 0.04 * S);
    animGroup.add(step1, step2);

    // Shoreline boulders flanking the stone quay (clamped inside baseW/baseD)
    const rockGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.12, seed: 17 });
    for (const [ri, rx, rz, rs] of [
        [1, L.quayW * 0.5 + 0.14 * S, L.quayZ + 0.12 * S, 1.0],
        [2, -(L.quayW * 0.5 + 0.12 * S), L.quayZ - 0.06 * S, 0.86]
    ]) {
        const rock = makeMesh(`shore_boulder_${ri}`, rockGeo, matStone);
        rock.position.set(rx, L.rimH + 0.14 * S * rs, rz);
        rock.scale.setScalar(rs);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 3. Timber Pilings, Waterline Collars, Cross-Beams & Diagonal Bracing
    const pilingBotY = 0.06 * S;
    const pilingH = L.pilingTopY - pilingBotY;
    const rP = L.rPiling;
    const pilingGeo = makeLatheProfile([
        [0, 0],
        [rP * 1.12, 0],
        [rP * 1.06, pilingH * 0.35],
        [rP * 0.96, pilingH * 0.88],
        [rP * 0.88, pilingH * 0.98],
        [rP * 0.74, pilingH],
        [0, pilingH]
    ], 10);
    const collarGeo = makeLatheProfile([
        [0, 0],
        [rP * 1.24, 0],
        [rP * 1.28, 0.14 * S],
        [rP * 1.14, 0.28 * S],
        [0, 0.28 * S]
    ], 10);
    const bandGeo = makeLatheProfile([
        [0, 0],
        [rP * 1.04, 0],
        [rP * 1.04, 0.08 * S],
        [0, 0.08 * S]
    ], 10);

    const pilingZs = [];
    const zFirstPiling = L.quayFrontZ + 0.42 * S;
    const zLastPiling = L.deckFrontZ - 0.28 * S;
    for (let i = 0; i < L.pilingPairs; i++) {
        const t = L.pilingPairs > 1 ? i / (L.pilingPairs - 1) : 0;
        const pz = zFirstPiling + t * (zLastPiling - zFirstPiling);
        pilingZs.push(pz);

        for (const [si, sx] of [-1, 1].entries()) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const px = sx * L.pilingX;
            const post = makeMesh(`pier_piling_${i}_${sideTag}`, pilingGeo, (i + si) % 2 === 0 ? matWoodDark : matWoodMain);
            post.position.set(px, pilingBotY, pz);
            post.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(post);

            const collar = makeMesh(`piling_waterline_${i}_${sideTag}`, collarGeo, matWoodDark);
            collar.position.set(px, L.waterH - 0.06 * S, pz);
            animGroup.add(collar);

            const ring = makeMesh(`piling_iron_band_${i}_${sideTag}`, bandGeo, matIron);
            ring.position.set(px, L.pilingTopY - 0.16 * S, pz);
            animGroup.add(ring);
        }

        const crossBeam = makeMesh(`pier_crossbeam_${i}`, makeRoundedBox(L.deckW + 0.12 * S, 0.14 * S, 0.15 * S, 0.025 * S, 1, 2.5), matWoodDark);
        crossBeam.position.set(0, L.deckY - 0.08 * S, pz);
        animGroup.add(crossBeam);

        // X-braces offset cleanly in Z so they never coplanar-collide
        makeStrutBetween(`pier_xbrace_${i}_a`, [-L.pilingX, L.waterH + 0.08 * S, pz + 0.04 * S], [L.pilingX, L.deckY - 0.10 * S, pz + 0.04 * S], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`pier_xbrace_${i}_b`, [L.pilingX, L.waterH + 0.08 * S, pz - 0.04 * S], [-L.pilingX, L.deckY - 0.10 * S, pz - 0.04 * S], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
    }
    pilingGeo.dispose(); collarGeo.dispose(); bandGeo.dispose();

    // Longitudinal timber stringers under the planks
    const stringerLen = L.deckSpanLen + 0.10 * S;
    const stringerZ = L.quayFrontZ + L.deckSpanLen * 0.5 - 0.05 * S;
    const stringerGeo = makeRoundedBox(0.14 * S, 0.12 * S, stringerLen, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const st = makeMesh(`pier_stringer_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matWoodDark);
        st.position.set(sx * (L.deckW * 0.30), L.deckY - 0.03 * S, stringerZ);
        animGroup.add(st);
    }
    stringerGeo.dispose();

    // 4. Individual Chunky Wooden Deck Planks & Curbs
    const plankCount = Math.max(10, Math.round(L.deckSpanLen / (0.31 * S)));
    const plankStep = L.deckSpanLen / plankCount;
    const plankD = plankStep * 0.86;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plankH, plankD, 0.024 * S, 1, 2.4));
    for (let i = 0; i < plankCount; i++) {
        const pz = L.quayFrontZ + (i + 0.5) * plankStep;
        const plank = makeMesh(`deck_plank_${i}`, plankGeo, i % 3 === 0 ? matWoodDark : matWoodMain);
        plank.position.set((rand() - 0.5) * 0.04 * S, L.deckY + L.plankH * 0.5, pz);
        plank.rotation.y = (rand() - 0.5) * 0.028;
        plank.rotation.z = (rand() - 0.5) * 0.016;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const curbGeo = makeRoundedBox(0.12 * S, 0.08 * S, L.deckSpanLen - 0.14 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`pier_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matWoodDark);
        curb.position.set(sx * (L.deckW * 0.37), L.deckTopY + 0.035 * S, L.quayFrontZ + L.deckSpanLen * 0.5);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 5. Boarding Ladder on +X Side Descending into Water
    const ladderX = L.deckW * 0.5 + 0.04 * S;
    const ladderZ = zLastPiling - 0.62 * S;
    const ladderHalfW = 0.24 * S;
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `boarding_ladder_rail_${sz > 0 ? 'f' : 'b'}`,
            [ladderX, L.rimH + 0.04 * S, ladderZ + sz * ladderHalfW],
            [ladderX - 0.06 * S, L.deckTopY + 0.14 * S, ladderZ + sz * ladderHalfW],
            0.032 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S }
        );
    }
    for (let r = 0; r < 4; r++) {
        const ry = L.waterH + 0.14 * S + r * 0.24 * S;
        makeStrutBetween(
            `boarding_ladder_rung_${r}`,
            [ladderX - 0.02 * S, ry, ladderZ - ladderHalfW],
            [ladderX - 0.02 * S, ry, ladderZ + ladderHalfW],
            0.022 * S, matWoodMain, { parent: animGroup, embed: 0.02 * S }
        );
    }

    // 6. Rope Railing Along -X Pilings & Cast-Iron Mooring Bollards
    for (let i = 0; i < pilingZs.length - 1; i++) {
        const z0 = pilingZs[i];
        const z1 = pilingZs[i + 1];
        const zMid = (z0 + z1) * 0.5;
        const ropeY = L.pilingTopY - 0.12 * S;
        const rx = -L.pilingX;
        const ropeGeo = makeTaperedTube([
            [rx, ropeY, z0],
            [rx, ropeY - 0.14 * S, zMid],
            [rx, ropeY, z1]
        ], 0.034 * S, 10, 7);
        animGroup.add(makeMesh(`pier_rope_rail_${i}`, ropeGeo, matRope));
    }

    const rBollard = 0.075 * S;
    const bollardGeo = makeLatheProfile([
        [0, 0],
        [rBollard * 1.45, 0],
        [rBollard * 1.38, 0.05 * S],
        [rBollard * 0.88, 0.08 * S],
        [rBollard * 0.82, 0.24 * S],
        [rBollard * 1.24, 0.28 * S],
        [rBollard * 1.18, 0.34 * S],
        [0, 0.34 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const bx = sx * (L.deckW * 0.32);
        const bz = L.deckFrontZ - 0.24 * S;
        const bollard = markNamedPart(makeMesh(`mooring_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matIron));
        bollard.position.set(bx, L.deckTopY - 0.015 * S, bz);
        animGroup.add(bollard);
    }
    bollardGeo.dispose();

    // 7. Hero Harbor Lantern Post (+X Front-Right Piling, Active in All Presets for Night Mode)
    const lampX = L.pilingX;
    const lampZ = zLastPiling;
    const lampPostTopY = L.pilingTopY + 1.38 * S;
    makeStrutBetween('harbor_lamp_post', [lampX, L.pilingTopY - 0.10 * S, lampZ], [lampX, lampPostTopY, lampZ], [0.068 * S, 0.056 * S], matWoodDark, { parent: animGroup, embed: 0.04 * S });
    const lampArmEndX = lampX - 0.42 * S;
    const lampArmY = lampPostTopY - 0.08 * S;
    makeStrutBetween('harbor_lamp_arm', [lampX + 0.04 * S, lampArmY, lampZ], [lampArmEndX, lampArmY, lampZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('harbor_lamp_brace', [lampX, lampArmY - 0.28 * S, lampZ], [lampX - 0.24 * S, lampArmY, lampZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternTopY = lampArmY - 0.18 * S;
    makeStrutBetween('harbor_lamp_chain', [lampArmEndX, lampArmY, lampZ], [lampArmEndX, lanternTopY, lampZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanternCapGeo = makeLatheProfile([
        [0, 0],
        [0.16 * S, 0],
        [0.14 * S, 0.04 * S],
        [0.05 * S, 0.14 * S],
        [0, 0.16 * S]
    ], 8);
    const lanternCap = makeMesh('harbor_lantern_cap', lanternCapGeo, matIron);
    lanternCap.position.set(lampArmEndX, lanternTopY - 0.12 * S, lampZ);
    const lanternCore = markNamedPart(makeMesh('harbor_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.5), matGlow, false));
    lanternCore.position.set(lampArmEndX, lanternTopY - 0.24 * S, lampZ);
    const lanternBase = makeMesh('harbor_lantern_base', makeRoundedBox(0.22 * S, 0.05 * S, 0.22 * S, 0.015 * S, 1, 2.5), matIron);
    lanternBase.position.set(lampArmEndX, lanternTopY - 0.37 * S, lampZ);
    animGroup.add(lanternCap, lanternCore, lanternBase);
    lanternCapGeo.dispose();

    // 8. Pier-Head Plaque + 512px Maritime Compass Medallion Decal
    const headPlaque = makeMesh('pier_head_plaque', makeRoundedBox(0.68 * S, 0.44 * S, 0.10 * S, 0.025 * S, 2, 2.5), matWoodDark);
    headPlaque.position.set(0, L.deckY - 0.08 * S, L.deckFrontZ + 0.01 * S);
    animGroup.add(headPlaque);

    const compassMat = makeCanvasDecal('mat_pier_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#2B3A4A', primaryColor: '#E6B84C', accentColor: pal.canvas });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('pier_compass_medallion', headPlaque, compassMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 9. Optional Asymmetric Harbor Master's Booth & Timber Cargo Jib Crane
    let roofMountPos = [lampX, lampPostTopY + 0.08 * S, lampZ];
    if (L.hasDockHouseAndCrane) {
        const bBaseY = L.deckTopY - 0.02 * S;
        const boothWalls = markNamedPart(makeMesh('harbor_booth_walls', makeRoundedBox(L.boothW, L.boothH, L.boothD, 0.05 * S, 2, 2.45, 0.94), matWoodMain));
        boothWalls.position.set(L.boothX, bBaseY + L.boothH * 0.5, L.boothZ);
        animGroup.add(boothWalls);

        // Corner timber posts on booth
        const bPostGeo = makeRoundedBox(0.11 * S, L.boothH + 0.02 * S, 0.11 * S, 0.02 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bp = makeMesh(`booth_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bPostGeo, matWoodDark);
                bp.position.set(L.boothX + sx * (L.boothW * 0.47), bBaseY + L.boothH * 0.5, L.boothZ + sz * (L.boothD * 0.47));
                animGroup.add(bp);
            }
        }
        bPostGeo.dispose();

        // Recessed service window on +X wall facing the walkway
        const boothWin = makeMesh('booth_service_window', makeRecessedPanel(0.16 * S, 0.64 * S, 0.74 * S, 0.07 * S, 0.09 * S, 0.015 * S, { upAxis: '+x' }), matWoodDark);
        boothWin.position.set(L.boothX + L.boothW * 0.5 + 0.02 * S, bBaseY + 1.02 * S, L.boothZ);
        const boothGlow = makeMesh('booth_window_glow', makeRoundedBox(0.04 * S, 0.48 * S, 0.56 * S, 0.01 * S, 1, 2.5), matGlow, false);
        boothGlow.position.set(L.boothX + L.boothW * 0.5 + 0.03 * S, bBaseY + 1.02 * S, L.boothZ);
        const boothShelf = makeMesh('booth_counter_shelf', makeRoundedBox(0.24 * S, 0.07 * S, 0.86 * S, 0.018 * S, 1, 2.5), matWoodDark);
        boothShelf.position.set(L.boothX + L.boothW * 0.5 + 0.10 * S, bBaseY + 0.68 * S, L.boothZ);
        animGroup.add(boothWin, boothGlow, boothShelf);

        // Striped canvas awning over service window
        const awning = makeMesh('booth_awning', makeRoundedBox(0.56 * S, 0.07 * S, 0.96 * S, 0.02 * S, 2, 2.4), matCanvas);
        awning.position.set(L.boothX + L.boothW * 0.5 + 0.24 * S, bBaseY + 1.44 * S, L.boothZ);
        awning.rotation.z = -0.32;
        animGroup.add(awning);
        for (const sz of [-1, 1]) {
            makeStrutBetween(`awning_brace_${sz > 0 ? 'f' : 'b'}`, [L.boothX + L.boothW * 0.48, bBaseY + 1.12 * S, L.boothZ + sz * 0.38 * S], [L.boothX + L.boothW * 0.5 + 0.44 * S, bBaseY + 1.36 * S, L.boothZ + sz * 0.38 * S], 0.022 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S });
        }

        // Flared pitched roof (ridgeAxis: 'x') + matched gable infill
        const bRoofBaseY = bBaseY + L.boothH - 0.05 * S;
        const bRoofW = L.boothW + 0.46 * S;
        const bRoofD = L.boothD + 0.44 * S;
        const bPitchH = 0.74 * S;
        const bSag = 0.06 * S;
        const boothRoof = markNamedPart(makeMesh('harbor_booth_roof', makeFlaredRoof(bRoofW, bPitchH, bRoofD, 0.10 * S, bSag, { ridgeAxis: 'x' }), matRoof));
        boothRoof.position.set(L.boothX, bRoofBaseY, L.boothZ);
        animGroup.add(boothRoof);

        const gHalfD = L.boothD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -gHalfD + (k / 6) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.boothW * 0.46, gz, bRoofW, bPitchH, bRoofD, bSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.12 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S });
        for (const sx of [-1, 1]) {
            const gMesh = makeMesh(`booth_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWoodMain);
            gMesh.position.set(L.boothX + sx * (L.boothW * 0.44), bRoofBaseY, L.boothZ);
            animGroup.add(gMesh);
        }
        gableGeo.dispose();

        // Hanging harbor signboard on +Z front face of booth
        const signY = bBaseY + 1.38 * S;
        const signArmZ = L.boothZ + L.boothD * 0.5 + 0.44 * S;
        makeStrutBetween('harbor_sign_bracket', [L.boothX, signY, L.boothZ + L.boothD * 0.45], [L.boothX, signY, signArmZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        const signBoard = markNamedPart(makeMesh('harbor_sign_board', makeRoundedBox(0.54 * S, 0.36 * S, 0.08 * S, 0.02 * S, 2, 2.5), matWoodDark));
        signBoard.position.set(L.boothX, signY - 0.30 * S, signArmZ - 0.14 * S);
        animGroup.add(signBoard);
        for (const dx of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`harbor_sign_chain_${dx > 0 ? 'l' : 'r'}`, [L.boothX + dx, signY, signArmZ - 0.14 * S], [L.boothX + dx, signY - 0.14 * S, signArmZ - 0.14 * S], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        const anchorMat = makeCanvasDecal('mat_harbor_anchor_sign', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', { bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: pal.canvas });
        }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });
        mountSurfaceDecal('harbor_sign_crest', signBoard, anchorMat, [0.42 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

        roofMountPos = [L.boothX, bRoofBaseY + bPitchH + 0.12 * S, L.boothZ];

        // Timber Cargo Jib Crane on +X Mid-Pier Piling
        const craneIdx = Math.min(1, pilingZs.length - 1);
        const craneX = L.pilingX;
        const craneZ = pilingZs[craneIdx];
        const mastTopY = L.pilingTopY + 1.56 * S;
        makeStrutBetween('crane_mast', [craneX, L.pilingTopY - 0.12 * S, craneZ], [craneX, mastTopY, craneZ], [0.085 * S, 0.072 * S], matWoodDark, { parent: animGroup, embed: 0.04 * S });
        const boomTip = [craneX + 0.88 * S, mastTopY + 0.34 * S, craneZ + 0.36 * S];
        makeStrutBetween('crane_jib_boom', [craneX, mastTopY - 0.14 * S, craneZ], boomTip, [0.062 * S, 0.048 * S], matWoodMain, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('crane_brace', [craneX, L.pilingTopY + 0.62 * S, craneZ], [craneX + 0.50 * S, mastTopY + 0.12 * S, craneZ + 0.20 * S], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });

        const pulleyGeo = makeLatheProfile([[0, -0.04 * S], [0.11 * S, -0.04 * S], [0.11 * S, 0.04 * S], [0, 0.04 * S]], 10);
        const pulley = makeMesh('crane_pulley_wheel', pulleyGeo, matBrass);
        pulley.position.set(boomTip[0], boomTip[1] - 0.04 * S, boomTip[2]);
        pulley.rotation.z = Math.PI * 0.5;
        animGroup.add(pulley);
        pulleyGeo.dispose();

        const hookY = boomTip[1] - 0.92 * S;
        makeStrutBetween('crane_hoist_rope', [boomTip[0], boomTip[1] - 0.06 * S, boomTip[2]], [boomTip[0], hookY, boomTip[2]], 0.016 * S, matRope, { parent: animGroup, embed: 0.02 * S });
        const hookBlock = markNamedPart(makeMesh('crane_hook_block', makeRoundedBox(0.14 * S, 0.20 * S, 0.10 * S, 0.025 * S, 1, 2.5), matIron));
        hookBlock.position.set(boomTip[0], hookY - 0.08 * S, boomTip[2]);
        animGroup.add(hookBlock);
    }

    // 10. Optional Dockside Cargo Props (Crates, Rum Barrel, Coiled Rope, Lifebuoy)
    if (L.hasCargoProps) {
        const crateBaseY = L.deckTopY - 0.015 * S;
        const crateX = L.deckW * 0.24;
        const crateZ = L.quayFrontZ + 0.42 * S;
        const crateLarge = markNamedPart(makeMesh('dock_cargo_crate_1', makeRoundedBox(0.64 * S, 0.56 * S, 0.64 * S, 0.03 * S, 2, 2.4), matWoodMain));
        crateLarge.position.set(crateX, crateBaseY + 0.28 * S, crateZ);
        crateLarge.rotation.y = 0.16;
        const crateSmall = makeMesh('dock_cargo_crate_2', makeRoundedBox(0.44 * S, 0.40 * S, 0.44 * S, 0.025 * S, 2, 2.4), matWoodDark);
        crateSmall.position.set(crateX - 0.04 * S, crateBaseY + 0.56 * S + 0.19 * S, crateZ + 0.02 * S);
        crateSmall.rotation.y = -0.24;
        animGroup.add(crateLarge, crateSmall);

        // Bulged oak rum barrel with twin iron hoops
        const rBarrel = 0.24 * S;
        const barrelH = 0.62 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0],
            [rBarrel * 0.84, 0],
            [rBarrel * 1.0, barrelH * 0.34],
            [rBarrel * 1.0, barrelH * 0.66],
            [rBarrel * 0.84, barrelH],
            [0, barrelH]
        ], 12);
        const barrel = markNamedPart(makeMesh('dock_rum_barrel', barrelGeo, matWoodDark));
        barrel.position.set(crateX + 0.48 * S, crateBaseY, crateZ + 0.44 * S);
        animGroup.add(barrel);
        barrelGeo.dispose();

        const hoopGeo = makeLatheProfile([[0, 0], [rBarrel * 0.99, 0], [rBarrel * 0.99, 0.05 * S], [0, 0.05 * S]], 12);
        for (const hy of [0.14 * S, 0.44 * S]) {
            const hoop = makeMesh(`barrel_hoop_${hy > 0.3 * S ? 'top' : 'bot'}`, hoopGeo, matIron);
            hoop.position.set(crateX + 0.48 * S, crateBaseY + hy, crateZ + 0.44 * S);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        // Coiled mooring rope stack near the front-left bollard
        const coilPts = [];
        for (let k = 0; k <= 14; k++) {
            const ang = (k / 14) * Math.PI * 3.6;
            const rad = (0.14 + (k / 14) * 0.14) * S;
            coilPts.push([-L.deckW * 0.20 + Math.cos(ang) * rad, L.deckTopY + 0.03 * S + (k / 14) * 0.05 * S, L.deckFrontZ - 0.72 * S + Math.sin(ang) * rad]);
        }
        const coilMesh = makeMesh('dock_coiled_rope', makeTaperedTube(coilPts, 0.032 * S, 18, 7), matRope);
        animGroup.add(coilMesh);

        // Lifebuoy mounted flush onto the front-left piling
        const buoyPts = [];
        const rBuoy = 0.22 * S;
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            buoyPts.push([Math.cos(ang) * rBuoy, Math.sin(ang) * rBuoy, 0]);
        }
        const buoyGeo = makeTaperedTube(buoyPts, 0.068 * S, 16, 8, { closed: true });
        const buoy = markNamedPart(makeMesh('dock_lifebuoy', buoyGeo, matCanvas));
        buoy.position.set(-L.pilingX - L.rPiling * 0.85, L.deckTopY + 0.28 * S, zLastPiling);
        buoy.rotation.y = -Math.PI * 0.5;
        animGroup.add(buoy);
        for (let b = 0; b < 4; b++) {
            const ang = b * Math.PI * 0.5;
            const strap = makeMesh(`lifebuoy_strap_${b}`, makeRoundedBox(0.15 * S, 0.08 * S, 0.15 * S, 0.02 * S, 1, 2.5), matCream);
            strap.position.set(-L.pilingX - L.rPiling * 0.85, L.deckTopY + 0.28 * S + Math.sin(ang) * rBuoy, zLastPiling + Math.cos(ang) * rBuoy);
            animGroup.add(strap);
        }
    }

    // 11. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.deckFrontZ - 0.34 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, roofMountPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('dock_mooring_l', animGroup, [L.deckW * 0.5 + 0.15 * S, L.deckTopY, zLastPiling], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(seabedRim, { name: 'col_pier_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_pier_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });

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