// Asset: pier | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'pier',
    name: 'Harbor Wooden Pier',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['docking_platform', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['pier', 'dock', 'maritime', 'harbor', 'wood', 'pirate_cove', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'driftwood_brass', options: ['driftwood_brass', 'cedar_harbor', 'weathered_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pierLength: { type: 'number', group: 'proportion', default: 5.2, min: 4.0, max: 6.4, step: 0.6 },
        hasLanternAndCargo: { type: 'boolean', group: 'structure', default: true },
        hasSideLadderAndRopes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Driftwood Harbor Pier', values: { colorway: 'driftwood_brass', accentColor: '', pierLength: 5.2, hasLanternAndCargo: true, hasSideLadderAndRopes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Fishing Jetty', values: { colorway: 'driftwood_brass', accentColor: '', pierLength: 4.0, hasLanternAndCargo: false, hasSideLadderAndRopes: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cedar Wharf', values: { colorway: 'cedar_harbor', accentColor: '', pierLength: 6.4, hasLanternAndCargo: true, hasSideLadderAndRopes: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Night Pier', values: { colorway: 'weathered_slate', accentColor: '#FF9E2C', pierLength: 5.2, hasLanternAndCargo: true, hasSideLadderAndRopes: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Long Mooring Dock', values: { colorway: 'cedar_harbor', accentColor: '#00E5FF', pierLength: 5.8, hasLanternAndCargo: false, hasSideLadderAndRopes: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_rowboat', 'harbor_lighthouse', 'fishing_barrel_stack', 'pirate_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['driftwood_brass', 'cedar_harbor', 'weathered_slate'], 'driftwood_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pierLength = clamp(options.pierLength, 4.0, 6.4, 5.2);
    const hasLanternAndCargo = options.hasLanternAndCargo !== undefined ? Boolean(options.hasLanternAndCargo) : true;
    const hasSideLadderAndRopes = options.hasSideLadderAndRopes !== undefined ? Boolean(options.hasSideLadderAndRopes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pierLength, hasLanternAndCargo, hasSideLadderAndRopes, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        driftwood_brass: { woodMain: '#9C6B3F', woodDark: '#6E4726', stone: '#7A828E', sand: '#DEC08A', water: '#3C98B8', ring: '#C93B4B', rope: '#C8AE7D', glow: '#FF9E2C' },
        cedar_harbor: { woodMain: '#A65E38', woodDark: '#6A3B22', stone: '#737982', sand: '#E2C48D', water: '#2E89AC', ring: '#D4483B', rope: '#D1B886', glow: '#FFB443' },
        weathered_slate: { woodMain: '#7D7468', woodDark: '#524B43', stone: '#68717C', sand: '#C7B89B', water: '#337A96', ring: '#B8424F', rope: '#B5A58A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.driftwood_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pilingPairs = Math.max(3, Math.round(pierLength / 1.45) + 1);
    const plankCount = Math.max(8, Math.round(pierLength / 0.42));

    const L = strictLayout({
        S,
        plinthW: 3.7 * S,
        plinthH: 0.14 * S,
        plinthD: (pierLength + 0.85) * S,
        waterY: 0.17 * S,
        waterH: 0.04 * S,
        deckW: 2.55 * S,
        deckD: pierLength * S,
        deckY: 1.16 * S,
        plankH: 0.095 * S,
        rPilingBase: 0.145 * S,
        rPilingTop: 0.122 * S,
        bollardTopY: 1.78 * S,
        pilingX: 1.12 * S,
        pilingPairs,
        plankCount,
        hasLanternAndCargo,
        hasSideLadderAndRopes
    });

    const matSand = makeMat('mat_pier_sand', 'stone_mineral', { color: pal.sand, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStone = makeMat('mat_pier_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWoodMain = makeMat('mat_pier_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_pier_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle' });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', { color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matRing = makeMat('mat_pier_life_ring', 'primary_surface', { color: pal.ring, roughness: 0.46, metalness: 0.04 });
    const matCream = makeMat('mat_pier_cream', 'secondary_trim', { color: '#FFF6E5', roughness: 0.48, metalness: 0.03 });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_pier_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.76, depthWrite: false, side: THREE.FrontSide });
    const matGlass = makeMat('mat_pier_lantern_glass', 'glass_clear', { color: '#D6F3FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide });
    const matGlow = makeMat('mat_pier_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.driftwood_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pier_wood_main) matByName.mat_pier_wood_main.color.set(p.woodMain);
        if (matByName.mat_pier_wood_dark) matByName.mat_pier_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pier_stone) matByName.mat_pier_stone.color.set(p.stone);
        if (matByName.mat_pier_sand) matByName.mat_pier_sand.color.set(p.sand);
        if (matByName.mat_pier_water) matByName.mat_pier_water.color.set(p.water);
        if (matByName.mat_pier_life_ring) matByName.mat_pier_life_ring.color.set(p.ring);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_lantern_glow) {
            matByName.mat_pier_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pier_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_pier_lantern_glow, g, 1.65);
        }
    });

    const sandPlinth = markNamedPart(makeMesh('pier_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matSand));
    sandPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(sandPlinth);

    const waterSheet = markNamedPart(makeMesh('pier_water_surface', makeRoundedBox(L.plinthW - 0.16 * S, L.waterH, L.plinthD - 0.16 * S, 0.015 * S, 1, 2.5), matWater, false));
    waterSheet.position.set(0, L.waterY, 0);
    animGroup.add(waterSheet);

    const shoreBulkhead = markNamedPart(makeMesh('pier_shore_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.42 * S, L.deckY - 0.02 * S, 0.52 * S, 0.06 * S, 2, 2.45, 0.92)), matStone));
    shoreBulkhead.position.set(0, 0.06 * S + (L.deckY - 0.02 * S) * 0.5, -L.deckD * 0.5 + 0.08 * S);
    animGroup.add(shoreBulkhead);

    const shoreCap = makeMesh('pier_shore_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.52 * S, 0.14 * S, 0.60 * S, 0.04 * S, 2, 2.5)), matWoodDark);
    shoreCap.position.set(0, L.deckY + 0.03 * S, -L.deckD * 0.5 + 0.08 * S);
    animGroup.add(shoreCap);

    for (const [ri, rx, rz, rRad] of [[1, L.deckW * 0.5 + 0.26 * S, -L.deckD * 0.5 + 0.36 * S, 0.28 * S], [2, -(L.deckW * 0.5 + 0.24 * S), -L.deckD * 0.5 + 0.48 * S, 0.24 * S]]) {
        const rockGeo = makeSmoothBlob(rRad, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.12, seed: ri * 17 });
        const rock = makeMesh(`pier_shore_rock_${ri}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + rRad * 0.34, rz);
        animGroup.add(rock);
    }

    const pilingH = L.bollardTopY - 0.05 * S;
    const pilingGeo = makeLatheProfile([
        [0, 0],
        [L.rPilingBase, 0],
        [L.rPilingBase * 0.96, pilingH * 0.18],
        [L.rPilingTop * 1.04, pilingH * 0.65],
        [L.rPilingTop, pilingH * 0.94],
        [L.rPilingTop * 0.82, pilingH],
        [0, pilingH]
    ], 12);

    const bandGeo = makeLatheProfile([
        [0, 0],
        [L.rPilingTop + 0.016 * S, 0],
        [L.rPilingTop + 0.016 * S, 0.08 * S],
        [0, 0.08 * S]
    ], 12);

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.14 * S, 0.17 * S, 0.19 * S, 0.03 * S, 2, 2.5));
    const pilingZs = [];
    const zStart = -L.deckD * 0.5 + 0.55 * S;
    const zEnd = L.deckD * 0.5 - 0.36 * S;

    for (let i = 0; i < L.pilingPairs; i++) {
        const t = L.pilingPairs > 1 ? i / (L.pilingPairs - 1) : 0.5;
        const pz = zStart + t * (zEnd - zStart);
        pilingZs.push(pz);

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`pier_piling_${i + 1}_${sideTag}`, pilingGeo, matWoodDark));
            post.position.set(sx * L.pilingX, 0.05 * S, pz);
            animGroup.add(post);

            const band = makeMesh(`pier_bollard_band_${i + 1}_${sideTag}`, bandGeo, matIron);
            band.position.set(sx * L.pilingX, L.bollardTopY - 0.18 * S, pz);
            animGroup.add(band);
        }

        const cb = makeMesh(`pier_cross_beam_${i + 1}`, crossBeamGeo, matWoodDark);
        cb.position.set(0, L.deckY - 0.17 * S, pz);
        animGroup.add(cb);

        makeStrutBetween(`pier_brace_a_${i + 1}`, [-L.pilingX, 0.28 * S, pz - 0.025 * S], [L.pilingX, L.deckY - 0.18 * S, pz - 0.025 * S], 0.048 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`pier_brace_b_${i + 1}`, [L.pilingX, 0.28 * S, pz + 0.025 * S], [-L.pilingX, L.deckY - 0.18 * S, pz + 0.025 * S], 0.048 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
    }
    pilingGeo.dispose();
    bandGeo.dispose();
    crossBeamGeo.dispose();

    const stringerGeo = makeRoundedBox(0.16 * S, 0.13 * S, L.deckD - 0.12 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const st = makeMesh(`pier_stringer_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matWoodDark);
        st.position.set(sx * (L.deckW * 0.28), L.deckY - 0.055 * S, 0);
        animGroup.add(st);
    }
    stringerGeo.dispose();

    const plankStep = (L.deckD - 0.26 * S) / L.plankCount;
    const plankD = Math.min(0.35 * S, plankStep * 0.84);
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.plankH, plankD, 0.022 * S, 2, 2.45));
    const deckTopY = L.deckY + L.plankH;
    for (let k = 0; k < L.plankCount; k++) {
        const pz = -L.deckD * 0.5 + 0.28 * S + (k + 0.5) * plankStep;
        const plank = makeMesh(`pier_plank_${k + 1}`, plankGeo, k % 3 === 0 ? matWoodDark : matWoodMain);
        plank.position.set((rand() - 0.5) * 0.025 * S, L.deckY + L.plankH * 0.5, pz);
        plank.rotation.set(0, (rand() - 0.5) * 0.022, (rand() - 0.5) * 0.024);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const curbGeo = makeRoundedBox(0.13 * S, 0.10 * S, L.deckD - 0.24 * S, 0.022 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`pier_curb_rail_${sx > 0 ? 'l' : 'r'}`, curbGeo, matWoodDark);
        curb.position.set(sx * (L.deckW * 0.5 - 0.16 * S), deckTopY + 0.042 * S, 0.08 * S);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const frontZ = pilingZs[pilingZs.length - 1];
    const midZ = pilingZs[Math.max(0, pilingZs.length - 2)];

    if (L.hasLanternAndCargo) {
        const mastX = L.pilingX;
        const mastZ = frontZ;
        const mastH = 2.08 * S;
        const mastGeo = makeLatheProfile([
            [0, 0],
            [0.085 * S, 0],
            [0.072 * S, mastH * 0.92],
            [0.058 * S, mastH],
            [0, mastH]
        ], 10);
        const lanternMast = markNamedPart(makeMesh('pier_lantern_mast', mastGeo, matWoodDark));
        lanternMast.position.set(mastX, L.bollardTopY - 0.08 * S, mastZ);
        animGroup.add(lanternMast);
        mastGeo.dispose();

        const mastTopY = L.bollardTopY - 0.08 * S + mastH;
        const mastCap = makeMesh('pier_mast_cap', makeRoundedBox(0.18 * S, 0.09 * S, 0.18 * S, 0.025 * S, 1, 2.5), matIron);
        mastCap.position.set(mastX, mastTopY + 0.02 * S, mastZ);
        animGroup.add(mastCap);

        const armEndX = mastX - 0.58 * S;
        const armY = mastTopY - 0.16 * S;
        makeStrutBetween('lantern_bracket_arm', [mastX, armY, mastZ], [armEndX, armY, mastZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_bracket_brace', [mastX, armY - 0.34 * S, mastZ], [mastX - 0.34 * S, armY, mastZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_hanger_link', [armEndX + 0.06 * S, armY, mastZ], [armEndX + 0.06 * S, armY - 0.18 * S, mastZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanX = armEndX + 0.06 * S;
        const lanTopY = armY - 0.18 * S;
        const hoodGeo = makeLatheProfile([
            [0, 0],
            [0.18 * S, 0],
            [0.14 * S, 0.09 * S],
            [0.05 * S, 0.16 * S],
            [0, 0.18 * S]
        ], 10);
        const lanHood = markNamedPart(makeMesh('pier_lantern_hood', hoodGeo, matBrass));
        lanHood.position.set(lanX, lanTopY - 0.14 * S, mastZ);
        animGroup.add(lanHood);
        hoodGeo.dispose();

        const lanBase = makeMesh('pier_lantern_base', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanTopY - 0.44 * S, mastZ);
        animGroup.add(lanBase);

        const lanCore = makeMesh('pier_lantern_core', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9 }), matGlow, false);
        lanCore.position.set(lanX, lanTopY - 0.28 * S, mastZ);
        animGroup.add(lanCore);

        const lanGlass = makeMesh('pier_lantern_glass', makeRoundedBox(0.21 * S, 0.26 * S, 0.21 * S, 0.02 * S, 1, 2.5), matGlass, false);
        lanGlass.position.set(lanX, lanTopY - 0.28 * S, mastZ);
        animGroup.add(lanGlass);

        const signArmY = L.bollardTopY + 0.88 * S;
        const signArmEndX = mastX + 0.56 * S;
        makeStrutBetween('sign_bracket_arm', [mastX, signArmY, mastZ], [signArmEndX, signArmY, mastZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const signBoard = markNamedPart(makeMesh('pier_harbor_sign', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.44 * S, 0.08 * S, 0.02 * S, 2, 2.5)), matWoodMain));
        signBoard.position.set(mastX + 0.30 * S, signArmY - 0.36 * S, mastZ);
        animGroup.add(signBoard);

        for (const dx of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'o' : 'i'}`, [mastX + 0.30 * S + dx, signArmY, mastZ], [mastX + 0.30 * S + dx, signArmY - 0.15 * S, mastZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.018 * S });
        }

        const compassMat = makeCanvasDecal('mat_pier_compass_sign', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: '#FFF6E5' });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
        mountSurfaceDecal('pier_sign_decal_front', signBoard, compassMat, [0.38 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });
        mountSurfaceDecal('pier_sign_decal_back', signBoard, compassMat, [0.38 * S, 0.34 * S], { face: '-z', surfaceOffset: 0.006 * S, parent: animGroup });

        const crateX = -L.deckW * 0.25;
        const crateZ = midZ + 0.25 * S;
        const crate = markNamedPart(makeMesh('pier_cargo_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.56 * S, 0.62 * S, 0.03 * S, 2, 2.5)), matWoodMain));
        crate.position.set(crateX, deckTopY + 0.27 * S, crateZ);
        crate.rotation.y = 0.18;
        animGroup.add(crate);

        const crateTrim = makeMesh('pier_crate_clasp', makeRoundedBox(0.66 * S, 0.08 * S, 0.66 * S, 0.015 * S, 1, 2.5), matBrass);
        crateTrim.position.set(crateX, deckTopY + 0.46 * S, crateZ);
        crateTrim.rotation.y = 0.18;
        animGroup.add(crateTrim);

        const barrelX = -L.deckW * 0.26;
        const barrelZ = midZ - 0.46 * S;
        const barrelH = 0.72 * S;
        const rBarrel = 0.24 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0],
            [rBarrel * 0.84, 0],
            [rBarrel, barrelH * 0.35],
            [rBarrel, barrelH * 0.65],
            [rBarrel * 0.84, barrelH],
            [0, barrelH]
        ], 14);
        const barrel = markNamedPart(makeMesh('pier_fish_barrel', barrelGeo, matWoodDark));
        barrel.position.set(barrelX, deckTopY - 0.01 * S, barrelZ);
        animGroup.add(barrel);
        barrelGeo.dispose();

        const hoopGeo = makeLatheProfile([
            [0, 0],
            [rBarrel + 0.014 * S, 0],
            [rBarrel + 0.014 * S, 0.055 * S],
            [0, 0.055 * S]
        ], 14);
        for (const [hi, hy] of [[1, 0.16 * S], [2, 0.50 * S]]) {
            const hoop = makeMesh(`pier_barrel_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(barrelX, deckTopY + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const rRing = 0.26 * S;
        const ringPts = [];
        for (let a = 0; a < 16; a++) {
            const ang = (a / 16) * Math.PI * 2;
            ringPts.push([Math.cos(ang) * rRing, Math.sin(ang) * rRing, 0]);
        }
        const lifeRing = markNamedPart(makeMesh('pier_life_ring', makeTaperedTube(ringPts, 0.072 * S, 20, 10, { closed: true }), matRing));
        lifeRing.position.set(-L.pilingX + 0.16 * S, L.bollardTopY - 0.32 * S, frontZ);
        lifeRing.rotation.y = Math.PI * 0.5;
        animGroup.add(lifeRing);

        for (const [si, sa] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, Math.PI * 1.5]]) {
            const stripe = makeMesh(`pier_ring_stripe_${si}`, makeRoundedBox(0.16 * S, 0.16 * S, 0.08 * S, 0.02 * S, 1, 2.5), matCream);
            stripe.position.set(-L.pilingX + 0.16 * S, L.bollardTopY - 0.32 * S + Math.sin(sa) * rRing, frontZ + Math.cos(sa) * rRing);
            animGroup.add(stripe);
        }
        makeStrutBetween('life_ring_hook', [-L.pilingX, L.bollardTopY - 0.08 * S, frontZ], [-L.pilingX + 0.16 * S, L.bollardTopY - 0.08 * S, frontZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.025 * S });

        const coilPts = [];
        for (let c = 0; c <= 18; c++) {
            const ang = (c / 18) * Math.PI * 4.5;
            const rCoil = (0.09 + (c / 18) * 0.17) * S;
            coilPts.push([Math.cos(ang) * rCoil, 0.028 * S, Math.sin(ang) * rCoil]);
        }
        const ropeCoil = makeMesh('pier_rope_coil', makeTaperedTube(coilPts, 0.032 * S, 24, 8), matRope);
        ropeCoil.position.set(L.deckW * 0.24, deckTopY - 0.005 * S, frontZ - 0.32 * S);
        animGroup.add(ropeCoil);
    }

    if (L.hasSideLadderAndRopes) {
        const ladX = -(L.deckW * 0.5 + 0.14 * S);
        const ladZ = frontZ - 0.58 * S;
        const ladH = deckTopY + 0.22 * S;
        const railGeo = makeRoundedBox(0.08 * S, ladH, 0.08 * S, 0.018 * S, 1, 2.5);
        for (const [li, dz] of [[1, -0.24 * S], [2, 0.24 * S]]) {
            const rail = markNamedPart(makeMesh(`pier_ladder_rail_${li}`, railGeo, matWoodDark));
            rail.position.set(ladX, 0.08 * S + ladH * 0.5, ladZ + dz);
            animGroup.add(rail);
            makeStrutBetween(`pier_ladder_bracket_${li}`, [ladX + 0.18 * S, L.deckY, ladZ + dz], [ladX, L.deckY, ladZ + dz], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        }
        railGeo.dispose();

        const rungGeo = makeRoundedBox(0.065 * S, 0.065 * S, 0.52 * S, 0.015 * S, 1, 2.5);
        for (let r = 0; r < 4; r++) {
            const rung = makeMesh(`pier_ladder_rung_${r + 1}`, rungGeo, matWoodMain);
            rung.position.set(ladX, 0.32 * S + r * 0.28 * S, ladZ);
            animGroup.add(rung);
        }
        rungGeo.dispose();

        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            for (let i = 0; i < pilingZs.length - 1; i++) {
                const z0 = pilingZs[i];
                const z1 = pilingZs[i + 1];
                const zMid = (z0 + z1) * 0.5;
                const yTop = L.bollardTopY - 0.22 * S;
                const swagPts = [
                    [sx * L.pilingX, yTop, z0],
                    [sx * L.pilingX, yTop - 0.18 * S, z0 + (z1 - z0) * 0.25],
                    [sx * L.pilingX, yTop - 0.26 * S, zMid],
                    [sx * L.pilingX, yTop - 0.18 * S, z0 + (z1 - z0) * 0.75],
                    [sx * L.pilingX, yTop, z1]
                ];
                const rope = makeMesh(`pier_mooring_rope_${sideTag}_${i + 1}`, makeTaperedTube(swagPts, 0.036 * S, 14, 7), matRope);
                animGroup.add(rope);
            }
        }

        const cleatBaseGeo = makeRoundedBox(0.24 * S, 0.05 * S, 0.10 * S, 0.012 * S, 1, 2.5);
        const cleatTopGeo = makeRoundedBox(0.32 * S, 0.05 * S, 0.07 * S, 0.014 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const cx = sx * (L.deckW * 0.30);
            const cz = L.deckD * 0.5 - 0.18 * S;
            const cBase = makeMesh(`pier_cleat_base_${sx > 0 ? 'l' : 'r'}`, cleatBaseGeo, matIron);
            cBase.position.set(cx, deckTopY + 0.02 * S, cz);
            const cTop = makeMesh(`pier_cleat_horn_${sx > 0 ? 'l' : 'r'}`, cleatTopGeo, matIron);
            cTop.position.set(cx, deckTopY + 0.075 * S, cz);
            animGroup.add(cBase, cTop);
        }
        cleatBaseGeo.dispose();
        cleatTopGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, deckTopY, L.deckD * 0.5], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, deckTopY, -L.deckD * 0.18], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_pier_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}