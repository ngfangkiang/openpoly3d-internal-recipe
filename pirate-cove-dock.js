// Asset: pirate_cove_dock | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Miniature vinyl-chibi pirate harbor pier with pilings, boarding ladder, glowing ship lantern, optional dockmaster shack + skinned pennant flag, and timber cargo crane.

export const meta = {
    id: 'pirate_cove_dock',
    name: 'Pirate Cove Dock',
    pack: 'pirate_cove',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['pier_walkway', 'harbor_lantern', 'cargo_crane', 'equippable_sockets'],
    sceneTags: ['pirate', 'dock', 'pier', 'harbor', 'maritime', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'driftwood_brass', options: ['driftwood_brass', 'crimson_corsair', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pierLength: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        hasCraneAndCargo: { type: 'boolean', group: 'structure', default: true },
        hasDockShack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Corsair Harbor Pier', values: { colorway: 'driftwood_brass', accentColor: '', pierLength: 4.8, hasCraneAndCargo: true, hasDockShack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Smuggler Jetty', values: { colorway: 'driftwood_brass', accentColor: '', pierLength: 3.8, hasCraneAndCargo: false, hasDockShack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Tortuga Wharf', values: { colorway: 'crimson_corsair', accentColor: '', pierLength: 5.8, hasCraneAndCargo: true, hasDockShack: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Smuggler Cove', values: { colorway: 'abyssal_teal', accentColor: '#FF9E2C', pierLength: 5.3, hasCraneAndCargo: true, hasDockShack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Cargo Wharf', values: { colorway: 'crimson_corsair', accentColor: '#FF9E2C', pierLength: 5.3, hasCraneAndCargo: true, hasDockShack: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pirate_treasure_chest', 'corsair_harbor_sloop', 'pirate_captain_chibi', 'tiki_harbor_lighthouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, inferWorldTerrainRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['driftwood_brass', 'crimson_corsair', 'abyssal_teal'], 'driftwood_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pierLength = clamp(options.pierLength, 3.8, 5.8, 4.8);
    const hasCraneAndCargo = options.hasCraneAndCargo !== undefined ? Boolean(options.hasCraneAndCargo) : true;
    const hasDockShack = options.hasDockShack !== undefined ? Boolean(options.hasDockShack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pierLength, hasCraneAndCargo, hasDockShack, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        driftwood_brass: { plank: '#9C6B3F', timber: '#6B4423', roof: '#46586B', cloth: '#B8363E', stone: '#767E87', water: '#2A8FA0', glow: '#FF9E2C' },
        crimson_corsair: { plank: '#8F5E38', timber: '#57341B', roof: '#8A3038', cloth: '#D4424C', stone: '#6D747E', water: '#247E96', glow: '#FFB13D' },
        abyssal_teal: { plank: '#7A614A', timber: '#4D3B2C', roof: '#2A595E', cloth: '#2F6FD6', stone: '#65707A', water: '#1E6E7C', glow: '#38E8D8' }
    };
    const pal = PALETTES[colorway] || PALETTES.driftwood_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const pierWBase = 2.75 * S;
    const pierDBase = pierLength * S;
    const waterHBase = 0.24 * S;
    const deckYBase = 0.86 * S;
    const plankHBase = 0.11 * S;
    const deckTopYBase = deckYBase + plankHBase;
    const shackWBase = 1.95 * S;
    const shackHBase = 1.78 * S;
    const shackDBase = 1.65 * S;

    const L = strictLayout({
        S,
        waterW: pierWBase + 1.85 * S,
        waterH: waterHBase,
        waterD: pierDBase + 1.35 * S,
        pierW: pierWBase,
        pierD: pierDBase,
        deckY: deckYBase,
        plankH: plankHBase,
        deckTopY: deckTopYBase,
        rPiling: 0.145 * S,
        rBollard: 0.175 * S,
        rBarrel: 0.24 * S,
        rLantern: 0.14 * S,
        rPulley: 0.13 * S,
        rRope: 0.032 * S,
        shackW: shackWBase,
        shackH: shackHBase,
        shackD: shackDBase,
        shackX: -0.34 * S,
        shackZ: -pierDBase * 0.5 + shackDBase * 0.5 + 0.18 * S,
        shackRoofW: shackWBase + 0.58 * S,
        shackRoofD: shackDBase + 0.54 * S,
        shackPitchH: 1.02 * S,
        shackRoofThick: 0.13 * S,
        shackRoofSag: Math.max(0.08, roleProfile.roofSag || 0.10) * S,
        hasCraneAndCargo,
        hasDockShack
    });

    const matPlank = makeMat('mat_dock_plank', 'wood_natural', { color: pal.plank, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_dock_timber', 'wood_natural', { color: pal.timber, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
    const matStone = makeMat('mat_dock_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matSand = makeMat('mat_dock_sand', 'stone_mineral', { color: '#D8BC84', roughness: 0.90, metalness: 0.01 });
    const matGrass = makeMat('mat_dock_grass', 'primary_surface', { color: '#549E44', roughness: 0.84, metalness: 0.02 });
    const matRoof = makeMat('mat_dock_roof', 'primary_surface', { color: pal.roof, roughness: 0.64, metalness: 0.05, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_dock_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matRope = makeMat('mat_dock_rope', 'cloth_accent', { color: '#C8A773', roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matIron = makeMat('mat_dock_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_dock_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matWater = makeMat('mat_dock_water', 'glass_clear', { color: pal.water, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14 });
    const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.driftwood_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dock_plank) matByName.mat_dock_plank.color.set(p.plank);
        if (matByName.mat_dock_timber) matByName.mat_dock_timber.color.set(p.timber);
        if (matByName.mat_dock_roof) matByName.mat_dock_roof.color.set(p.roof);
        if (matByName.mat_dock_cloth) matByName.mat_dock_cloth.color.set(p.cloth);
        if (matByName.mat_dock_stone) matByName.mat_dock_stone.color.set(p.stone);
        if (matByName.mat_dock_water) matByName.mat_dock_water.color.set(p.water);
        if (matByName.mat_dock_glow) {
            matByName.mat_dock_glow.color.set(g);
            setDayEmissive(matByName.mat_dock_glow, g, 0.28);
            setNightEmissive(matByName.mat_dock_glow, g, 1.55);
        }
    });

    // 1. Miniature Cove Water Base & Landward Stone Shoreline
    const waterBase = markNamedPart(makeMesh('dock_water_base', makeRoundedBox(L.waterW, L.waterH, L.waterD, 0.10 * S, 2, 2.45), matWater));
    waterBase.position.set(0, L.waterH * 0.5, 0);
    animGroup.add(waterBase);

    const sandShelfD = 1.25 * S;
    const sandShelf = makeMesh('dock_shore_sandbank', makeRoundedBox(L.waterW - 0.16 * S, 0.16 * S, sandShelfD, 0.07 * S, 2, 2.4, 0.94), matSand);
    sandShelf.position.set(0, L.waterH + 0.05 * S, -L.waterD * 0.5 + sandShelfD * 0.5 + 0.08 * S);
    animGroup.add(sandShelf);

    const seawallH = L.deckY - L.waterH + 0.08 * S;
    const seawallD = 0.72 * S;
    const seawall = markNamedPart(makeMesh('dock_stone_seawall', makeRoundedBox(L.pierW + 0.96 * S, seawallH, seawallD, 0.06 * S, 2, 2.45, 0.90), matStone));
    seawall.position.set(0, L.waterH + seawallH * 0.5 - 0.04 * S, -L.pierD * 0.5 + 0.16 * S);
    animGroup.add(seawall);

    const boulderSpec = [
        [1, -L.pierW * 0.5 - 0.34 * S, -L.pierD * 0.5 + 0.22 * S, 0.36 * S, 1.25, 0.85, 1.05],
        [2, L.pierW * 0.5 + 0.32 * S, -L.pierD * 0.5 + 0.28 * S, 0.32 * S, 1.15, 0.78, 1.12],
        [3, L.pierW * 0.5 + 0.44 * S, -L.pierD * 0.5 - 0.16 * S, 0.26 * S, 1.10, 0.72, 0.95],
        [4, -L.pierW * 0.5 - 0.42 * S, -L.pierD * 0.5 + 0.72 * S, 0.24 * S, 1.05, 0.68, 1.00]
    ];
    for (const [bi, bx, bz, rad, sx, sy, sz] of boulderSpec) {
        const bMesh = makeMesh(`dock_shore_boulder_${bi}`, makeSmoothBlob(rad, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + bi }), matStone);
        bMesh.position.set(bx, L.waterH + rad * sy * 0.55, bz);
        animGroup.add(bMesh);
    }

    const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.12 });
    for (const [gi, gx, gy, gz] of [
        [1, -L.pierW * 0.5 - 0.30 * S, L.waterH + 0.42 * S, -L.pierD * 0.5 - 0.06 * S],
        [2, L.pierW * 0.5 + 0.34 * S, L.waterH + 0.36 * S, -L.pierD * 0.5 + 0.04 * S],
        [3, L.pierW * 0.5 + 0.12 * S, L.deckY + 0.06 * S, -L.pierD * 0.5 - 0.14 * S]
    ]) {
        const bush = makeMesh(`dock_shore_bush_${gi}`, bushGeo, matGrass);
        bush.position.set(gx, gy, gz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 2. Heavy Timber Pilings, Iron Bands, Stringers & Cross-Braces
    const pilingColsZ = [
        -L.pierD * 0.42,
        -L.pierD * 0.14,
        L.pierD * 0.15,
        L.pierD * 0.44
    ];
    const pilingX = L.pierW * 0.45;
    const pilingShortH = L.deckY + 0.04 * S;
    const pilingTallH = L.deckTopY + 0.54 * S;

    const makePilingGeo = (h, r) => makeLatheProfile([
        [0, 0], [r * 1.14, 0], [r * 1.06, h * 0.18], [r * 0.96, h * 0.72],
        [r * 0.90, h - 0.03 * S], [r * 0.76, h], [0, h]
    ], 12);
    const shortPilingGeo = makePilingGeo(pilingShortH, L.rPiling);
    const tallPilingGeo = makePilingGeo(pilingTallH, L.rBollard);
    const bandGeo = makeLatheProfile([
        [0, 0], [L.rBollard * 0.98, 0], [L.rBollard * 1.04, 0.02 * S],
        [L.rBollard * 1.04, 0.09 * S], [L.rBollard * 0.98, 0.11 * S], [0, 0.11 * S]
    ], 12);

    for (let zi = 0; zi < pilingColsZ.length; zi++) {
        const pz = pilingColsZ[zi];
        for (const sx of [-1, 1]) {
            const isFrontBollard = zi === pilingColsZ.length - 1;
            const isMidBollard = zi === 2 && sx < 0;
            const isTall = isFrontBollard || isMidBollard;
            const sideTag = sx > 0 ? 'l' : 'r';
            const pMesh = makeMesh(`dock_piling_${zi + 1}_${sideTag}`, isTall ? tallPilingGeo : shortPilingGeo, matTimber);
            pMesh.position.set(sx * pilingX, 0.04 * S, pz);
            pMesh.rotation.z = (rand() - 0.5) * 0.045;
            pMesh.rotation.x = (rand() - 0.5) * 0.035;
            animGroup.add(pMesh);

            const bMesh = makeMesh(`dock_piling_band_${zi + 1}_${sideTag}`, bandGeo, matIron);
            bMesh.position.set(sx * pilingX, isTall ? L.deckTopY + 0.34 * S : L.waterH + 0.14 * S, pz);
            animGroup.add(bMesh);
        }
    }
    shortPilingGeo.dispose();
    tallPilingGeo.dispose();
    bandGeo.dispose();

    // Longitudinal stringers (stepped below planks) and transverse crossbeams (stepped below stringers)
    const stringerGeo = makeRoundedBox(0.18 * S, 0.18 * S, L.pierD - 0.12 * S, 0.03 * S, 2, 2.45);
    for (const sx of [-1, 1]) {
        const st = makeMesh(`dock_stringer_${sx > 0 ? 'l' : 'r'}`, stringerGeo, matTimber);
        st.position.set(sx * (pilingX - 0.02 * S), L.deckY - 0.095 * S, 0);
        animGroup.add(st);
    }
    stringerGeo.dispose();

    const crossGeo = makeRoundedBox(L.pierW - 0.08 * S, 0.14 * S, 0.16 * S, 0.025 * S, 2, 2.45);
    for (let zi = 0; zi < pilingColsZ.length; zi++) {
        const cb = makeMesh(`dock_crossbeam_${zi + 1}`, crossGeo, matTimber);
        cb.position.set(0, L.deckY - 0.24 * S, pilingColsZ[zi]);
        animGroup.add(cb);
    }
    crossGeo.dispose();

    // Diagonal under-deck braces
    for (const zi of [1, 2, 3]) {
        const pz = pilingColsZ[zi];
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `dock_brace_${zi}_${sx > 0 ? 'l' : 'r'}`,
                [sx * pilingX, L.waterH + 0.12 * S, pz],
                [sx * (pilingX - 0.52 * S), L.deckY - 0.16 * S, pz],
                0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    // 3. Chunky Weathered Boardwalk Planks & Curb Rails
    const plankCount = Math.max(9, Math.round(pierLength * 2.1));
    const plankPitch = L.pierD / plankCount;
    const plankD = plankPitch - 0.028 * S;
    const plankGeo = makeRoundedBox(L.pierW, L.plankH, plankD, 0.028 * S, 2, 2.4);
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.pierD * 0.5 + plankPitch * (i + 0.5);
        const plank = makeMesh(`dock_plank_${i + 1}`, plankGeo, i % 3 === 0 ? matTimber : matPlank);
        plank.position.set((rand() - 0.5) * 0.05 * S, L.deckY + L.plankH * 0.5, pz);
        plank.rotation.y = (rand() - 0.5) * 0.032;
        plank.rotation.z = (rand() - 0.5) * 0.022;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const curbGeo = makeRoundedBox(0.14 * S, 0.10 * S, L.pierD - 0.24 * S, 0.025 * S, 2, 2.45);
    for (const sx of [-1, 1]) {
        const curb = makeMesh(`dock_curb_${sx > 0 ? 'l' : 'r'}`, curbGeo, matTimber);
        curb.position.set(sx * (L.pierW * 0.5 - 0.11 * S), L.deckTopY + 0.045 * S, 0);
        animGroup.add(curb);
    }
    curbGeo.dispose();

    // 4. Mooring Bollard Coiled Ropes (front two bollards)
    for (const sx of [-1, 1]) {
        const bx = sx * pilingX;
        const bz = pilingColsZ[pilingColsZ.length - 1];
        const coilPts = [];
        const coilTurns = 2.6;
        const coilSteps = 22;
        const coilRad = L.rBollard + L.rRope * 0.72;
        for (let k = 0; k <= coilSteps; k++) {
            const t = k / coilSteps;
            const ang = t * coilTurns * Math.PI * 2;
            coilPts.push([bx + Math.cos(ang) * coilRad, L.deckTopY + 0.05 * S + t * 0.20 * S, bz + Math.sin(ang) * coilRad]);
        }
        const coilMesh = makeMesh(`dock_bollard_rope_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(coilPts, L.rRope, 24, 7), matRope);
        animGroup.add(coilMesh);
    }

    // 5. Side Boarding Ladder (-X side near front)
    const ladX = -L.pierW * 0.5 - 0.07 * S;
    const ladZ0 = L.pierD * 0.22;
    const ladZ1 = ladZ0 + 0.56 * S;
    const ladH = L.deckTopY - L.waterH + 0.22 * S;
    const ladRailGeo = makeRoundedBox(0.075 * S, ladH, 0.075 * S, 0.02 * S, 1, 2.5);
    for (const [li, lz] of [[1, ladZ0], [2, ladZ1]]) {
        const rail = makeMesh(`dock_ladder_rail_${li}`, ladRailGeo, matTimber);
        rail.position.set(ladX, L.waterH + ladH * 0.5 - 0.08 * S, lz);
        animGroup.add(rail);
    }
    ladRailGeo.dispose();
    const rungGeo = makeRoundedBox(0.06 * S, 0.055 * S, 0.58 * S, 0.015 * S, 1, 2.5);
    for (let r = 0; r < 4; r++) {
        const rung = makeMesh(`dock_ladder_rung_${r + 1}`, rungGeo, matPlank);
        rung.position.set(ladX - 0.01 * S, L.waterH + 0.14 * S + r * 0.21 * S, (ladZ0 + ladZ1) * 0.5);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // 6. Hero Harbor Lantern Post (Front-Left +X, +Z corner for asymmetric silhouette)
    const postX = pilingX;
    const postZ = L.pierD * 0.34;
    const postH = 2.08 * S;
    const lanternPost = markNamedPart(makeMesh('dock_lantern_post', makeRoundedBox(0.18 * S, postH, 0.18 * S, 0.04 * S, 2, 2.45, 0.86), matTimber));
    lanternPost.position.set(postX, L.deckTopY + postH * 0.5 - 0.03 * S, postZ);
    animGroup.add(lanternPost);

    const lanternArmEnd = [postX - 0.44 * S, L.deckTopY + postH - 0.14 * S, postZ + 0.32 * S];
    makeStrutBetween('dock_lantern_arm', [postX, L.deckTopY + postH - 0.16 * S, postZ], lanternArmEnd, 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('dock_lantern_brace', [postX, L.deckTopY + postH - 0.54 * S, postZ], [postX - 0.26 * S, L.deckTopY + postH - 0.15 * S, postZ + 0.19 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('dock_lantern_chain', lanternArmEnd, [lanternArmEnd[0], lanternArmEnd[1] - 0.16 * S, lanternArmEnd[2]], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanY = lanternArmEnd[1] - 0.34 * S;
    const lanCapGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.85, 0.09 * S], [L.rLantern * 0.35, 0.15 * S], [0, 0.18 * S]
    ], 10);
    const lanCap = markNamedPart(makeMesh('dock_lantern_cap', bakeConvexEdgeHighlight(lanCapGeo), matBrass));
    lanCap.position.set(lanternArmEnd[0], lanY + 0.10 * S, lanternArmEnd[2]);
    animGroup.add(lanCap);

    const lanBaseGeo = makeLatheProfile([
        [0, 0], [L.rLantern * 0.62, 0], [L.rLantern * 1.06, 0.06 * S], [L.rLantern * 0.92, 0.10 * S], [0, 0.10 * S]
    ], 10);
    const lanBase = makeMesh('dock_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanternArmEnd[0], lanY - 0.18 * S, lanternArmEnd[2]);
    animGroup.add(lanBase);

    const lanCore = makeMesh('dock_lantern_core', makeRoundedBox(L.rLantern * 1.28, 0.22 * S, L.rLantern * 1.28, 0.035 * S, 2, 2.4), matGlow, false);
    lanCore.position.set(lanternArmEnd[0], lanY, lanternArmEnd[2]);
    animGroup.add(lanCore);

    for (let c = 0; c < 4; c++) {
        const ca = (c + 0.5) * Math.PI * 0.5;
        const cx = lanternArmEnd[0] + Math.cos(ca) * L.rLantern * 0.95;
        const cz = lanternArmEnd[2] + Math.sin(ca) * L.rLantern * 0.95;
        makeStrutBetween(`dock_lantern_bar_${c + 1}`, [cx, lanY - 0.10 * S, cz], [cx, lanY + 0.12 * S, cz], 0.012 * S, matIron, { parent: animGroup, embed: 0.01 * S });
    }

    // 7. Pier-Head Compass Plaque & Leaning Iron Anchor (Front storytelling anchors)
    const pierPlaque = markNamedPart(makeMesh('dock_compass_plaque', makeRoundedBox(0.68 * S, 0.44 * S, 0.10 * S, 0.025 * S, 2, 2.45), matTimber));
    pierPlaque.position.set(0, L.deckY - 0.16 * S, L.pierD * 0.5 + 0.03 * S);
    animGroup.add(pierPlaque);

    const compassDecalMat = makeCanvasDecal('mat_dock_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.timber, primaryColor: '#E8B84E', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('dock_compass_emblem', pierPlaque, compassDecalMat, [0.36 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Leaning iron ship anchor against front-right piling
    const ancX = -pilingX + 0.24 * S;
    const ancZ = pilingColsZ[pilingColsZ.length - 1] - 0.18 * S;
    const anchorShank = makeMesh('dock_anchor_shank', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.68 * S, 0.08 * S, 0.02 * S, 1, 2.5)), matIron);
    anchorShank.position.set(ancX, L.deckTopY + 0.32 * S, ancZ);
    anchorShank.rotation.set(0.18, 0.35, -0.24);
    const anchorStock = makeMesh('dock_anchor_stock', makeRoundedBox(0.42 * S, 0.07 * S, 0.07 * S, 0.02 * S, 1, 2.5), matTimber);
    anchorStock.position.set(ancX + 0.06 * S, L.deckTopY + 0.56 * S, ancZ + 0.04 * S);
    anchorStock.rotation.set(0.18, 0.35, -0.24);
    const anchorFlukePts = [[-0.24 * S, 0.14 * S], [-0.12 * S, 0.02 * S], [0, 0], [0.12 * S, 0.02 * S], [0.24 * S, 0.14 * S]];
    const anchorFluke = makeMesh('dock_anchor_fluke', makeTaperedTube(anchorFlukePts.map(([x, y]) => [x, y, 0]), [0.025 * S, 0.045 * S, 0.055 * S, 0.045 * S, 0.025 * S], 14, 7), matIron);
    anchorFluke.position.set(ancX - 0.06 * S, L.deckTopY + 0.04 * S, ancZ - 0.04 * S);
    anchorFluke.rotation.set(0.18, 0.35, -0.24);
    animGroup.add(anchorShank, anchorStock, anchorFluke);

    // 8. Optional Structure 1: Pirate Dockmaster Shack + Twin-Chain Hanging Sign + Skinned Pennant Flag
    let roofMountPos = [postX, L.deckTopY + postH + 0.04 * S, postZ];
    const shackNodes = [];
    if (L.hasDockShack) {
        const shackBaseY = L.deckTopY - 0.02 * S;
        const shackWalls = markNamedPart(makeMesh('dock_shack_walls', makeRoundedBox(L.shackW, L.shackH, L.shackD, 0.06 * S, 2, 2.45, 0.92), matPlank));
        shackWalls.position.set(L.shackX, shackBaseY + L.shackH * 0.5, L.shackZ);
        animGroup.add(shackWalls);
        shackNodes.push(shackWalls);

        const sPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.shackH + 0.04 * S, 0.16 * S, 0.028 * S, 1, 2.55));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const sp = makeMesh(`shack_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, sPostGeo, matTimber);
                sp.position.set(L.shackX + sx * (L.shackW * 0.47), shackBaseY + L.shackH * 0.5, L.shackZ + sz * (L.shackD * 0.47));
                animGroup.add(sp);
            }
        }
        sPostGeo.dispose();

        const shackRoofBaseY = shackBaseY + L.shackH - 0.06 * S;
        const shackRoof = markNamedPart(makeMesh('dock_shack_roof', makeFlaredRoof(L.shackRoofW, L.shackPitchH, L.shackRoofD, L.shackRoofThick, L.shackRoofSag, { ridgeAxis: 'x' }), matRoof));
        shackRoof.position.set(L.shackX, shackRoofBaseY, L.shackZ);
        animGroup.add(shackRoof);
        shackNodes.push(shackRoof);

        const ridgeCap = makeMesh('dock_shack_ridge', bakeConvexEdgeHighlight(makeRoundedBox(L.shackRoofW + 0.10 * S, 0.16 * S, 0.18 * S, 0.03 * S, 2, 2.5)), matTimber);
        ridgeCap.position.set(L.shackX, shackRoofBaseY + L.shackPitchH + 0.05 * S, L.shackZ);
        animGroup.add(ridgeCap);
        roofMountPos = [L.shackX, shackRoofBaseY + L.shackPitchH + 0.14 * S, L.shackZ];

        const gHalfD = L.shackD * 0.46;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(L.shackW * 0.46, gz, L.shackRoofW, L.shackPitchH, L.shackRoofD, L.shackRoofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sx of [-1, 1]) {
            const gm = makeMesh(`dock_shack_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matPlank);
            gm.position.set(L.shackX + sx * (L.shackW * 0.44), shackRoofBaseY, L.shackZ);
            animGroup.add(gm);
        }
        gableGeo.dispose();

        // Recessed front doorway (+Z)
        const doorZ = L.shackZ + L.shackD * 0.5 + 0.04 * S;
        const shackDoor = markNamedPart(makeMesh('dock_shack_door', makeRecessedPanel(0.76 * S, 1.24 * S, 0.22 * S, 0.08 * S, 0.18 * S, 0.02 * S), matTimber));
        shackDoor.position.set(L.shackX - 0.22 * S, shackBaseY + 0.62 * S, doorZ);
        animGroup.add(shackDoor);

        // Glowing brass porthole windows (front & back-3/4 polish)
        const portRingGeo = makeLatheProfile([
            [0.18 * S, 0], [0.24 * S, 0], [0.24 * S, 0.09 * S], [0.18 * S, 0.09 * S]
        ], 14);
        const portGlassGeo = makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.19 * S, 0.05 * S], [0, 0.05 * S]
        ], 14);
        for (const [pi, px, pz, rx] of [
            [1, L.shackX + 0.50 * S, L.shackZ + L.shackD * 0.48 + 0.02 * S, Math.PI * 0.5],
            [2, L.shackX, L.shackZ - L.shackD * 0.48 - 0.02 * S, -Math.PI * 0.5]
        ]) {
            const pr = makeMesh(`dock_shack_porthole_${pi}`, portRingGeo, matBrass);
            pr.position.set(px, shackBaseY + 1.06 * S, pz);
            pr.rotation.x = rx;
            const pg = makeMesh(`dock_shack_porthole_glow_${pi}`, portGlassGeo, matGlow, false);
            pg.position.set(px, shackBaseY + 1.06 * S, pz);
            pg.rotation.x = rx;
            animGroup.add(pr, pg);
        }
        portRingGeo.dispose();
        portGlassGeo.dispose();

        // Twin-chain hanging pirate signboard on shack +X side
        const signX = L.shackX + L.shackW * 0.5 + 0.36 * S;
        const signArmY = shackBaseY + 1.56 * S;
        makeStrutBetween('dock_sign_bracket', [L.shackX + L.shackW * 0.46, signArmY, L.shackZ + 0.24 * S], [signX + 0.28 * S, signArmY, L.shackZ + 0.24 * S], 0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('dock_hanging_sign', makeRoundedBox(0.56 * S, 0.40 * S, 0.08 * S, 0.02 * S, 2, 2.45), matTimber));
        signBoard.position.set(signX, signArmY - 0.38 * S, L.shackZ + 0.24 * S);
        animGroup.add(signBoard);
        for (const dx of [-0.16 * S, 0.16 * S]) {
            makeStrutBetween(`dock_sign_chain_${dx > 0 ? 'l' : 'r'}`, [signX + dx, signArmY, L.shackZ + 0.24 * S], [signX + dx, signArmY - 0.18 * S, L.shackZ + 0.24 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const anchorSignMat = makeCanvasDecal('mat_dock_sign_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', { bgColor: pal.timber, primaryColor: '#F2CA5C', accentColor: pal.cloth });
        }, { width: 512, height: 512, roughness: 0.38, metalness: 0.16 });
        mountSurfaceDecal('dock_sign_emblem_f', signBoard, anchorSignMat, [0.34 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

        // Flagpole & skinned fluttering pirate pennant flag
        const poleX = L.shackX - L.shackW * 0.42;
        const poleZ = L.shackZ - L.shackD * 0.40;
        const poleH = L.shackH + L.shackPitchH + 1.15 * S;
        const flagPole = makeMesh('dock_flag_pole', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.042 * S, poleH], [0, poleH]], 10), matTimber);
        flagPole.position.set(poleX, shackBaseY, poleZ);
        const poleFinial = makeMesh('dock_flag_finial', makeSmoothBlob(0.075 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        poleFinial.position.set(poleX, shackBaseY + poleH + 0.04 * S, poleZ);
        animGroup.add(flagPole, poleFinial);

        const flagGeo = makeSubdividedSheet(0.88 * S, 0.46 * S, 0.018 * S, {
            segX: 9, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.06 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: true
        });
        flagGeo.translate(0.44 * S, 0, 0);
        const flagRig = bindAutoSkinByAxis('dock_pirate_flag', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup
        });
        flagRig.group.position.set(poleX + 0.03 * S, shackBaseY + poleH - 0.32 * S, poleZ);
        flagRig.mesh.receiveShadow = false;
        registerJoint(flagRig.bones[0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-14, 14] }
        });
    }

    // 9. Optional Structure 2: Timber Jib Hoist Crane + Stacked Rum Barrels & Banded Cargo Crates
    if (L.hasCraneAndCargo) {
        const craneX = -L.pierW * 0.34;
        const craneZ = L.pierD * 0.06;
        const craneBase = markNamedPart(makeMesh('dock_crane_base', makeRoundedBox(0.56 * S, 0.24 * S, 0.56 * S, 0.04 * S, 2, 2.45), matTimber));
        craneBase.position.set(craneX, L.deckTopY + 0.10 * S, craneZ);
        const craneMastH = 2.02 * S;
        const craneMast = makeMesh('dock_crane_mast', makeRoundedBox(0.20 * S, craneMastH, 0.20 * S, 0.035 * S, 2, 2.45, 0.88), matTimber);
        craneMast.position.set(craneX, L.deckTopY + craneMastH * 0.5 + 0.08 * S, craneZ);
        animGroup.add(craneBase, craneMast);

        const boomTip = [craneX + 0.82 * S, L.deckTopY + craneMastH + 0.26 * S, craneZ + 0.62 * S];
        makeStrutBetween('dock_crane_boom', [craneX, L.deckTopY + craneMastH - 0.12 * S, craneZ], boomTip, 0.072 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('dock_crane_strut', [craneX, L.deckTopY + 0.92 * S, craneZ], [craneX + 0.44 * S, L.deckTopY + craneMastH + 0.06 * S, craneZ + 0.34 * S], 0.052 * S, matTimber, { parent: animGroup, embed: 0.04 * S });

        const pulleyGeo = makeLatheProfile([
            [0, -0.04 * S], [L.rPulley, -0.04 * S], [L.rPulley * 0.82, 0], [L.rPulley, 0.04 * S], [0, 0.04 * S]
        ], 12);
        const pulley = makeMesh('dock_crane_pulley', pulleyGeo, matIron);
        pulley.position.set(boomTip[0], boomTip[1] - 0.12 * S, boomTip[2]);
        pulley.rotation.z = Math.PI * 0.5;
        animGroup.add(pulley);

        const crateY = L.deckTopY + 0.62 * S;
        makeStrutBetween('dock_crane_rope', [boomTip[0], boomTip[1] - 0.14 * S, boomTip[2]], [boomTip[0], crateY + 0.24 * S, boomTip[2]], 0.018 * S, matRope, { parent: animGroup, embed: 0.02 * S });
        const hungCrate = markNamedPart(makeMesh('dock_hoisted_crate', makeRecessedPanel(0.54 * S, 0.48 * S, 0.54 * S, 0.065 * S, 0.04 * S, 0.018 * S), matPlank));
        hungCrate.position.set(boomTip[0], crateY, boomTip[2]);
        hungCrate.rotation.y = 0.22;
        animGroup.add(hungCrate);

        // Chubby oak rum barrels (right side of pier)
        const barrelH = 0.64 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [L.rBarrel * 0.82, 0], [L.rBarrel * 1.04, barrelH * 0.32],
            [L.rBarrel * 1.06, barrelH * 0.5], [L.rBarrel * 1.04, barrelH * 0.68],
            [L.rBarrel * 0.82, barrelH], [0, barrelH]
        ], 14);
        const hoopGeo = makeLatheProfile([
            [L.rBarrel * 0.94, 0], [L.rBarrel * 1.04, 0], [L.rBarrel * 1.04, 0.045 * S], [L.rBarrel * 0.94, 0.045 * S]
        ], 14);
        for (const [bi, bx, bz, rotZ] of [
            [1, L.pierW * 0.28, -L.pierD * 0.04, 0.03],
            [2, L.pierW * 0.18, L.pierD * 0.16, -0.04]
        ]) {
            const barrel = makeMesh(`dock_rum_barrel_${bi}`, barrelGeo, matTimber);
            barrel.position.set(bx, L.deckTopY - 0.01 * S, bz);
            barrel.rotation.z = rotZ;
            animGroup.add(barrel);
            for (const [hi, hy] of [[1, 0.14 * S], [2, 0.46 * S]]) {
                const hoop = makeMesh(`dock_barrel_${bi}_hoop_${hi}`, hoopGeo, matIron);
                hoop.position.set(bx, L.deckTopY + hy, bz);
                hoop.rotation.z = rotZ;
                animGroup.add(hoop);
            }
        }
        barrelGeo.dispose();
        hoopGeo.dispose();

        const deckCrate = makeMesh('dock_supply_crate', makeRecessedPanel(0.58 * S, 0.46 * S, 0.52 * S, 0.06 * S, 0.04 * S, 0.016 * S), matPlank);
        deckCrate.position.set(L.pierW * 0.26, L.deckTopY + 0.22 * S, -L.pierD * 0.22);
        deckCrate.rotation.y = -0.18;
        animGroup.add(deckCrate);
    }

    // 10. Strongly-Bound Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.deckTopY, L.pierD * 0.45], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, roofMountPos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mooring_point_1', animGroup, [pilingX, L.deckTopY + 0.36 * S, pilingColsZ[pilingColsZ.length - 1]], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cargo_slot_1', animGroup, [0.12 * S, L.deckTopY, L.pierD * 0.24], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([waterBase, seawall], { name: 'col_dock_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (shackNodes.length > 0) {
        addAutoCollider(shackNodes, { name: 'col_dock_shack', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}