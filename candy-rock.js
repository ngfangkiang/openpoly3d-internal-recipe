// Asset: candy_rock | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Sugar-Glazed Rock Outcrop with Porous Wafer Stone, Icing Drips, Glowing Rock-Candy Crystals & Swirl Lollipop

export const meta = {
    id: 'candy_rock',
    name: 'Candy Rock',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'biome_rock', 'equippable_sockets', 'night_glow'],
    sceneTags: ['rock', 'boulder', 'candy', 'sugar', 'crystal', 'fairytale', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cream', options: ['strawberry_cream', 'mint_choco', 'blueberry_taffy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.15 },
        hasLollipopAndCrystals: { type: 'boolean', group: 'structure', default: true },
        crystalDensity: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Strawberry Cream Rock',
            values: { colorway: 'strawberry_cream', accentColor: '', rockHeight: 1.05, hasLollipopAndCrystals: true, crystalDensity: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mint Pebble',
            values: { colorway: 'mint_choco', accentColor: '', rockHeight: 0.75, hasLollipopAndCrystals: false, crystalDensity: 1, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Blueberry Crag',
            values: { colorway: 'blueberry_taffy', accentColor: '', rockHeight: 1.35, hasLollipopAndCrystals: true, crystalDensity: 3, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Glowing Sugar Spire',
            values: { colorway: 'strawberry_cream', accentColor: '#FF4FD8', rockHeight: 1.05, hasLollipopAndCrystals: true, crystalDensity: 3, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Frosted Boulder',
            values: { colorway: 'mint_choco', accentColor: '#00E5FF', rockHeight: 1.2, hasLollipopAndCrystals: false, crystalDensity: 2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['candy_swirl_tree', 'gingerbread_cottage', 'lollipop_lamppost', 'sugar_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cream', 'mint_choco', 'blueberry_taffy'], 'strawberry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.75, 1.35, 1.05);
    const hasLollipopAndCrystals = options.hasLollipopAndCrystals !== undefined ? Boolean(options.hasLollipopAndCrystals) : true;
    const crystalDensity = clampInt(options.crystalDensity, 1, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, hasLollipopAndCrystals, crystalDensity, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_cream: {
            rock: '#E6A89C', plinth: '#C89278', frosting: '#FFF4EC',
            candy: '#FF5C8A', sprinkle: '#FFD166', stick: '#F2E4D0', glow: '#FF6EC7'
        },
        mint_choco: {
            rock: '#7B5442', plinth: '#5C3D2E', frosting: '#9BF0D2',
            candy: '#34C6A3', sprinkle: '#FF85A1', stick: '#EFE3CE', glow: '#4DF7D2'
        },
        blueberry_taffy: {
            rock: '#9486C4', plinth: '#6F639C', frosting: '#E7F0FF',
            candy: '#5B7CFA', sprinkle: '#FF9E2C', stick: '#F0E6D8', glow: '#78A6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rockH: rockHeight * S,
        rPlinth: 0.96 * S,
        plinthH: 0.14 * S,
        rockBaseY: 0.10 * S,
        rMain: 0.56 * S,
        frostingH: 0.18 * S,
        rLollipop: 0.24 * S,
        lollipopThick: 0.08 * S,
        rStick: 0.026 * S,
        crystalCount: crystalDensity === 1 ? 3 : (crystalDensity === 2 ? 5 : 7),
        hasLollipopAndCrystals
    });

    const matPlinth = makeMat('mat_candy_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matRock = makeMat('mat_candy_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.02, microKind: 'stone'
    });
    const matFrosting = makeMat('mat_candy_frosting', 'primary_surface', {
        color: pal.frosting, roughness: 0.42, metalness: 0.04, clearcoat: 0.28, clearcoatRoughness: 0.32
    });
    const matCandy = makeMat('mat_candy_swirl', 'secondary_trim', {
        color: pal.candy, roughness: 0.16, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matSprinkle = makeMat('mat_candy_sprinkle', 'cloth_accent', {
        color: pal.sprinkle, roughness: 0.28, metalness: 0.04
    });
    const matStick = makeMat('mat_candy_stick', 'wood_natural', {
        color: pal.stick, roughness: 0.72, metalness: 0.02
    });
    const matCrystal = makeMat('mat_sugar_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_plinth) matByName.mat_candy_plinth.color.set(p.plinth);
        if (matByName.mat_candy_rock) matByName.mat_candy_rock.color.set(p.rock);
        if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
        if (matByName.mat_candy_swirl) matByName.mat_candy_swirl.color.set(p.candy);
        if (matByName.mat_candy_sprinkle) matByName.mat_candy_sprinkle.color.set(p.sprinkle);
        if (matByName.mat_candy_stick) matByName.mat_candy_stick.color.set(p.stick);
        if (matByName.mat_sugar_crystal) {
            matByName.mat_sugar_crystal.color.set(g);
            setDayEmissive(matByName.mat_sugar_crystal, g, 0.18);
            setNightEmissive(matByName.mat_sugar_crystal, g, 1.35);
        }
    });

    // 1. Grounded Cookie-Earth Diorama Plinth (watertight lathe starting at y = 0)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.95, L.plinthH * 0.78],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ], 20, [1.06, 1.0, 0.94]);
    const plinth = markNamedPart(makeMesh('candy_rock_plinth', plinthGeo, matPlinth));
    plinth.position.set(0, 0, 0);
    animGroup.add(plinth);

    // 2. Primary Sculpted Candy Boulder (porous chiseled rock via makeImplicitBlob + makeFaceted)
    const mainRockRaw = makeImplicitBlob([
        { op: 'add', pos: [0, L.rockH * 0.38, 0], rx: L.rMain * 1.05, ry: L.rockH * 0.48, rz: L.rMain * 0.92 },
        { op: 'add', pos: [-0.22 * S, L.rockH * 0.28, 0.14 * S], rx: L.rMain * 0.66, ry: L.rockH * 0.34, rz: L.rMain * 0.62 },
        { op: 'add', pos: [0.24 * S, L.rockH * 0.50, -0.10 * S], rx: L.rMain * 0.64, ry: L.rockH * 0.42, rz: L.rMain * 0.58 },
        { op: 'sub', pos: [-0.36 * S, L.rockH * 0.62, 0.32 * S], r: 0.22 * S }
    ], { resolution: 22, blend: 0.12 * S, noiseAmp: 0.025 * S, noiseFreq: 3.2, seed: 17 });
    const mainRockGeo = bakeConvexEdgeHighlight(makeFaceted(mainRockRaw), 0.14);
    const mainRock = markNamedPart(makeMesh('candy_rock_main', mainRockGeo, matRock));
    mainRock.position.set(0, L.rockBaseY, 0);
    animGroup.add(mainRock);

    // 3. Secondary Flanking Satellite Rocks (front-left, right-rear, back-left for 360-degree silhouette)
    const subRocks = [
        { name: 'candy_rock_sub_fl', pos: [-0.46 * S, L.rockBaseY + 0.18 * S, 0.28 * S], r: 0.28 * S, sx: 1.15, sy: 0.88, sz: 1.02, ry: 0.35, seed: 31 },
        { name: 'candy_rock_sub_rr', pos: [0.46 * S, L.rockBaseY + 0.20 * S, -0.24 * S], r: 0.30 * S, sx: 1.08, sy: 0.95, sz: 1.12, ry: -0.52, seed: 47 },
        { name: 'candy_rock_sub_bl', pos: [-0.34 * S, L.rockBaseY + 0.22 * S, -0.36 * S], r: 0.27 * S, sx: 1.12, sy: 0.92, sz: 0.96, ry: 1.15, seed: 63 }
    ];
    for (const sr of subRocks) {
        const gRaw = makeSmoothBlob(sr.r, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sr.sx, scaleY: sr.sy, scaleZ: sr.sz, seed: sr.seed });
        const gFac = bakeConvexEdgeHighlight(makeFaceted(gRaw), 0.12);
        const m = markNamedPart(makeMesh(sr.name, gFac, matRock));
        m.position.set(sr.pos[0], sr.pos[1], sr.pos[2]);
        m.rotation.set((rand() - 0.5) * 0.08, sr.ry, (rand() - 0.5) * 0.08);
        animGroup.add(m);
    }

    // 4. Glossy Poured Frosting Cap with Thick Vinyl Icing Drips
    const capY = L.rockBaseY + L.rockH * 0.80;
    const frostingGeo = makeImplicitBlob([
        { op: 'add', pos: [0.02 * S, 0.04 * S, -0.02 * S], rx: L.rMain * 0.82, ry: L.frostingH * 0.72, rz: L.rMain * 0.74 },
        { op: 'add', a: [-0.26 * S, 0.02 * S, 0.28 * S], b: [-0.30 * S, -0.18 * S, 0.32 * S], r: [0.085 * S, 0.062 * S] },
        { op: 'add', a: [0.28 * S, 0.03 * S, 0.22 * S], b: [0.32 * S, -0.15 * S, 0.25 * S], r: [0.080 * S, 0.056 * S] },
        { op: 'add', a: [0.34 * S, 0.02 * S, -0.16 * S], b: [0.38 * S, -0.17 * S, -0.18 * S], r: [0.078 * S, 0.055 * S] },
        { op: 'add', a: [-0.14 * S, 0.02 * S, -0.34 * S], b: [-0.16 * S, -0.16 * S, -0.38 * S], r: [0.082 * S, 0.058 * S] },
        { op: 'add', a: [0.06 * S, 0.02 * S, 0.34 * S], b: [0.07 * S, -0.11 * S, 0.38 * S], r: [0.072 * S, 0.052 * S] }
    ], { resolution: 20, blend: 0.07 * S, noiseAmp: 0.008 * S, seed: 19 });
    const frostingCap = markNamedPart(makeMesh('candy_frosting_cap', frostingGeo, matFrosting));
    frostingCap.position.set(0, capY, 0);
    animGroup.add(frostingCap);

    // Secondary frosting puff on front-left flanking rock
    const subFrostGeo = makeSmoothBlob(0.21 * S, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 1.12, scaleY: 0.56, scaleZ: 1.04, seed: 29 });
    const subFrost = makeMesh('candy_frosting_sub', subFrostGeo, matFrosting);
    subFrost.position.set(-0.46 * S, L.rockBaseY + 0.36 * S, 0.28 * S);
    animGroup.add(subFrost);

    // 5. Curved Caramel/Taffy Strata Ribbon Hugging Lower-Mid Flank
    const strataPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = -Math.PI * 0.65 + (i / 10) * Math.PI * 1.45;
        const rBand = L.rMain * 0.96;
        strataPts.push([
            Math.cos(ang) * rBand,
            L.rockBaseY + L.rockH * 0.30 + Math.sin(ang * 2.0) * 0.04 * S,
            Math.sin(ang) * rBand * 0.88
        ]);
    }
    const strataGeo = makeTaperedTube(strataPts, [0.028 * S, 0.048 * S, 0.052 * S, 0.046 * S, 0.028 * S], 18, 8, {
        profile: 'ribbon', aspect: 0.65, normalHint: [0, 1, 0]
    });
    const strataBand = makeMesh('candy_strata_band', strataGeo, matCandy);
    animGroup.add(strataBand);

    // 6. Chunky Sprinkles Embedded Across the Frosting Crown
    const sprinkleGeo = makeRoundedBox(0.095 * S, 0.032 * S, 0.032 * S, 0.014 * S, 2, 2.4);
    const sprinkleSlots = [
        [-0.14 * S, 0.14 * S, 0.14 * S, 0.32, 0.45],
        [0.16 * S, 0.14 * S, 0.12 * S, -0.24, -0.78],
        [0.02 * S, 0.16 * S, -0.06 * S, 0.12, 1.15],
        [-0.22 * S, 0.10 * S, -0.12 * S, -0.38, 2.10],
        [0.20 * S, 0.11 * S, -0.18 * S, 0.28, -1.65],
        [-0.04 * S, 0.13 * S, 0.24 * S, 0.42, 0.18]
    ];
    for (const [idx, sp] of sprinkleSlots.entries()) {
        const sm = makeMesh(`candy_sprinkle_${idx + 1}`, sprinkleGeo, idx % 2 === 0 ? matSprinkle : matCandy);
        sm.position.set(sp[0], capY + sp[1], sp[2]);
        sm.rotation.set(sp[3], sp[4], (rand() - 0.5) * 0.25);
        animGroup.add(sm);
    }
    sprinkleGeo.dispose();

    // 7. Glowing Rock-Candy Sugar Crystal Spires (explicit non-overlapping footprints)
    const crystalDefs = [
        { pos: [0.42 * S, L.rockBaseY + 0.12 * S, 0.26 * S], r: 0.085 * S, h: 0.44 * S, rx: 0.24, rz: -0.32 },
        { pos: [-0.26 * S, L.rockBaseY + 0.34 * S, -0.38 * S], r: 0.078 * S, h: 0.40 * S, rx: -0.28, rz: 0.22 },
        { pos: [0.18 * S, L.rockBaseY + 0.10 * S, -0.46 * S], r: 0.072 * S, h: 0.36 * S, rx: -0.34, rz: -0.14 },
        { pos: [0.54 * S, L.rockBaseY + 0.06 * S, 0.12 * S], r: 0.064 * S, h: 0.28 * S, rx: 0.14, rz: -0.46 },
        { pos: [-0.52 * S, L.rockBaseY + 0.08 * S, -0.10 * S], r: 0.068 * S, h: 0.32 * S, rx: -0.12, rz: 0.38 },
        { pos: [0.30 * S, L.rockBaseY + 0.46 * S, -0.28 * S], r: 0.060 * S, h: 0.30 * S, rx: -0.22, rz: -0.26 },
        { pos: [-0.14 * S, L.rockBaseY + 0.08 * S, 0.50 * S], r: 0.062 * S, h: 0.26 * S, rx: 0.36, rz: 0.10 }
    ];
    for (let ci = 0; ci < L.crystalCount; ci++) {
        const cd = crystalDefs[ci];
        const rawCrys = makeLatheProfile([
            [0, 0],
            [cd.r, 0],
            [cd.r * 0.92, cd.h * 0.72],
            [0, cd.h]
        ], 6);
        const crysGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrys), 0.18);
        const cm = markNamedPart(makeMesh(`sugar_crystal_${ci + 1}`, crysGeo, matCrystal));
        cm.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
        cm.rotation.set(cd.rx, ci * 0.85, cd.rz);
        animGroup.add(cm);
    }

    // 8. Grounded Gumdrops & Chiseled Sugar Pebbles (strictly clamped inside plinth radius)
    const gumdropGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.098 * S, 0.03 * S],
        [0.072 * S, 0.11 * S],
        [0.032 * S, 0.145 * S],
        [0, 0.155 * S]
    ], 12);
    const gumdropPos = [
        [-0.58 * S, L.plinthH - 0.015 * S, 0.48 * S, 1.05],
        [0.62 * S, L.plinthH - 0.015 * S, 0.34 * S, 0.90],
        [0.08 * S, L.plinthH - 0.015 * S, 0.64 * S, 0.85],
        [-0.44 * S, L.plinthH - 0.015 * S, -0.56 * S, 0.95]
    ];
    for (const [gi, gp] of gumdropPos.entries()) {
        const gm = makeMesh(`candy_gumdrop_${gi + 1}`, gumdropGeo, gi % 2 === 0 ? matCandy : matSprinkle);
        gm.position.set(gp[0], gp[1], gp[2]);
        gm.scale.setScalar(gp[3]);
        animGroup.add(gm);
    }
    gumdropGeo.dispose();

    const pebbleRaw = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.08, seed: 73 });
    const pebbleGeo = makeFaceted(pebbleRaw);
    for (const [pi, px, pz, sc] of [
        [1, -0.26 * S, 0.66 * S, 1.0],
        [2, 0.56 * S, -0.46 * S, 1.15],
        [3, -0.68 * S, 0.08 * S, 0.92]
    ]) {
        const pm = makeMesh(`candy_pebble_${pi}`, pebbleGeo, matRock);
        pm.position.set(px, L.plinthH + 0.025 * S, pz);
        pm.rotation.y = pi * 1.4;
        pm.scale.setScalar(sc);
        animGroup.add(pm);
    }
    pebbleGeo.dispose();

    // 9. Hero Asymmetric Accent: Tilted Giant Swirl Lollipop Embedded in Right Shoulder
    if (L.hasLollipopAndCrystals) {
        const lolliBase = [0.26 * S, capY - 0.06 * S, 0.04 * S];
        const lolliTop = [0.44 * S, capY + 0.42 * S, 0.10 * S];
        const stickGeo = makeTaperedTube([
            [lolliBase[0] - 0.04 * S, lolliBase[1] - 0.12 * S, lolliBase[2] - 0.02 * S],
            lolliBase,
            lolliTop
        ], [L.rStick * 1.05, L.rStick, L.rStick * 0.96], 8, 10);
        const stickMesh = markNamedPart(makeMesh('candy_lollipop_stick', stickGeo, matStick));
        animGroup.add(stickMesh);

        const collarGeo = makeLatheProfile([
            [0, 0],
            [L.rStick * 1.85, 0],
            [L.rStick * 2.05, 0.035 * S],
            [L.rStick * 1.55, 0.07 * S],
            [0, 0.07 * S]
        ], 12);
        const collarMesh = makeMesh('candy_lollipop_collar', collarGeo, matSprinkle);
        collarMesh.position.set(lolliTop[0] - 0.04 * S, lolliTop[1] - 0.10 * S, lolliTop[2] - 0.01 * S);
        collarMesh.rotation.set(0.10, 0, -0.34);
        animGroup.add(collarMesh);

        const discPts = [];
        for (let k = 0; k < 20; k++) {
            const a = (k / 20) * Math.PI * 2;
            discPts.push([Math.cos(a) * L.rLollipop, Math.sin(a) * L.rLollipop]);
        }
        const discGeo = makeBeveledExtrude(discPts, L.lollipopThick, 0.022 * S, { axis: 'z', bevelSegments: 2 });
        const discMesh = markNamedPart(makeMesh('candy_lollipop_disc', discGeo, matCandy));
        discMesh.position.set(lolliTop[0] + 0.05 * S, lolliTop[1] + L.rLollipop * 0.72, lolliTop[2] + 0.02 * S);
        discMesh.rotation.set(0.08, -0.28, -0.30);
        animGroup.add(discMesh);

        const swirlMat = makeCanvasDecal('mat_lollipop_swirl', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.48;
            ctx2d.fillStyle = pal.candy;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.frosting;
            ctx2d.lineWidth = w * 0.075;
            ctx2d.lineCap = 'round';
            ctx2d.beginPath();
            for (let i = 0; i <= 140; i++) {
                const t = i / 140;
                const ang = t * Math.PI * 6.5;
                const rr = t * rMax * 0.92;
                const px = cx + Math.cos(ang) * rr;
                const py = cy + Math.sin(ang) * rr;
                if (i === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = pal.sprinkle;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
            ctx2d.fill();
        }, { width: 512, height: 512, roughness: 0.16, metalness: 0.04, clipCircle: true });

        const decalSize = L.rLollipop * 1.72;
        mountSurfaceDecal('candy_lollipop_swirl_f', discMesh, swirlMat, [decalSize, decalSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: discMesh
        });
        mountSurfaceDecal('candy_lollipop_swirl_b', discMesh, swirlMat, [decalSize, decalSize], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: discMesh
        });
    }

    // 10. Sockets & Analytical Physics Collider
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, capY + L.frostingH * 0.82, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_candy_rock_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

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