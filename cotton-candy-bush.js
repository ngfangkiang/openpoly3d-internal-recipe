// Asset: cotton_candy_bush | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Vinyl-chibi spun-sugar bush on a wafer-biscuit diorama plinth with layered cloud puffs,
// glossy candy berries, asymmetric swirl lollipop sprout, garden plaque, and night crystal buds.

export const meta = {
    id: 'cotton_candy_bush',
    name: 'Cotton Candy Bush',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'night_glow_accents', 'equippable_sockets'],
    sceneTags: ['bush', 'cotton_candy', 'candy', 'fairytale', 'foliage', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_cloud', options: ['strawberry_cloud', 'blue_raspberry', 'peach_sherbet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        puffTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCandyAccents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Strawberry Cloud Bush',
            values: { colorway: 'strawberry_cloud', accentColor: '', canopySpread: 1.0, puffTiers: 2, hasCandyAccents: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Sugar Shrub',
            values: { colorway: 'strawberry_cloud', accentColor: '', canopySpread: 0.8, puffTiers: 1, hasCandyAccents: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Triple-Tier Cloud',
            values: { colorway: 'blue_raspberry', accentColor: '', canopySpread: 1.25, puffTiers: 3, hasCandyAccents: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Starlight Sugar Glow',
            values: { colorway: 'blue_raspberry', accentColor: '#00E5FF', canopySpread: 1.05, puffTiers: 2, hasCandyAccents: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Peach Sherbet Spire',
            values: { colorway: 'peach_sherbet', accentColor: '#FF9E2C', canopySpread: 1.15, puffTiers: 3, hasCandyAccents: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['gingerbread_cottage', 'lollipop_lamppost', 'gumdrop_stepping_stones', 'peppermint_garden_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_cloud', 'blue_raspberry', 'peach_sherbet'], 'strawberry_cloud');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopySpread = clamp(options.canopySpread, 0.8, 1.25, 1.0);
    const puffTiers = clampInt(options.puffTiers, 1, 3, 2);
    const hasCandyAccents = options.hasCandyAccents !== undefined ? Boolean(options.hasCandyAccents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canopySpread, puffTiers, hasCandyAccents, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        strawberry_cloud: {
            puffPrimary: '#F7A1C4',
            puffSecondary: '#B5E6DF',
            frosting: '#FFF6E8',
            waferSoil: '#D6A16C',
            stem: '#8F5B34',
            berry: '#E84A7F',
            glow: '#FF6BA9'
        },
        blue_raspberry: {
            puffPrimary: '#86D5F7',
            puffSecondary: '#D2B3F8',
            frosting: '#FFF7EC',
            waferSoil: '#C79667',
            stem: '#6E4726',
            berry: '#3D7BF2',
            glow: '#00E5FF'
        },
        peach_sherbet: {
            puffPrimary: '#FFB58F',
            puffSecondary: '#FCE192',
            frosting: '#FFF8EB',
            waferSoil: '#CE9B66',
            stem: '#824E2A',
            berry: '#F25C43',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_cloud;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rSpreadBase = 0.44 * canopySpread * S;
    const tierTopY = (0.68 + (puffTiers - 1) * 0.24) * S;

    const L = strictLayout({
        S,
        canopySpread,
        puffTiers,
        hasCandyAccents,
        rPlinth: Math.max(0.56, 0.50 * canopySpread + 0.14) * S,
        plinthH: 0.14 * S,
        rSpread: rSpreadBase,
        rCore: 0.34 * canopySpread * S,
        trunkH: 0.34 * S,
        rTrunkBase: 0.14 * S,
        rTrunkTop: 0.085 * S,
        coreY: 0.44 * S,
        canopyTopY: tierTopY + 0.18 * S,
        rBerry: 0.062 * S,
        rLolli: 0.155 * S
    });

    const matWaferSoil = makeMat('mat_bush_wafer_soil', 'stone_mineral', {
        color: pal.waferSoil,
        roughness: 0.88,
        metalness: 0.02
    });
    const matStem = makeMat('mat_bush_caramel_stem', 'wood_natural', {
        color: pal.stem,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'bark'
    });
    const matPuffPrimary = makeMat('mat_bush_puff_primary', 'primary_surface', {
        color: pal.puffPrimary,
        roughness: 0.56,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matPuffSecondary = makeMat('mat_bush_puff_secondary', 'secondary_trim', {
        color: pal.puffSecondary,
        roughness: 0.52,
        metalness: 0.03,
        microKind: 'cloth_fold'
    });
    const matFrosting = makeMat('mat_bush_frosting', 'cloth_accent', {
        color: pal.frosting,
        roughness: 0.42,
        metalness: 0.04
    });
    const matCandyBerry = makeMat('mat_bush_candy_berry', 'organic_skin', {
        color: pal.berry,
        roughness: 0.14,
        metalness: 0.08,
        clearcoat: 0.72,
        clearcoatRoughness: 0.12
    });
    const matGoldFoil = makeMat('mat_bush_gold_foil', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matSugarGlow = makeMat('mat_bush_sugar_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_cloud;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bush_wafer_soil) matByName.mat_bush_wafer_soil.color.set(p.waferSoil);
        if (matByName.mat_bush_caramel_stem) matByName.mat_bush_caramel_stem.color.set(p.stem);
        if (matByName.mat_bush_puff_primary) matByName.mat_bush_puff_primary.color.set(p.puffPrimary);
        if (matByName.mat_bush_puff_secondary) matByName.mat_bush_puff_secondary.color.set(p.puffSecondary);
        if (matByName.mat_bush_frosting) matByName.mat_bush_frosting.color.set(p.frosting);
        if (matByName.mat_bush_candy_berry) matByName.mat_bush_candy_berry.color.set(p.berry);
        if (matByName.mat_bush_sugar_glow) {
            matByName.mat_bush_sugar_glow.color.set(g);
            setDayEmissive(matByName.mat_bush_sugar_glow, g, 0.22);
            setNightEmissive(matByName.mat_bush_sugar_glow, g, 1.55);
        }
    });

    const segLathe = lodSeg(24, 14);
    const blobW = lodSeg(14, 10);
    const blobH = lodSeg(10, 8);

    // 1. Wafer Diorama Plinth, Frosting Collar & Ground Mound
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], segLathe);
    const plinthMesh = markNamedPart(makeMesh('bush_plinth_base', plinthGeo, matWaferSoil));
    animGroup.add(plinthMesh);

    const rimGeo = makeLatheProfile([
        [0, L.plinthH - 0.012 * S],
        [L.rPlinth * 0.86, L.plinthH - 0.012 * S],
        [L.rPlinth * 0.88, L.plinthH + 0.016 * S],
        [L.rPlinth * 0.82, L.plinthH + 0.036 * S],
        [0, L.plinthH + 0.036 * S]
    ], segLathe);
    const frostingRim = markNamedPart(makeMesh('bush_frosting_rim', rimGeo, matFrosting));
    animGroup.add(frostingRim);

    const moundGeo = makeSmoothBlob(L.rPlinth * 0.66, {
        wSeg: blobW, hSeg: blobH, amp: 0.08, freq: 2.2,
        scaleX: 1.04, scaleY: 0.30, scaleZ: 0.98, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('bush_soil_mound', moundGeo, matWaferSoil));
    soilMound.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(soilMound);

    const pebbleGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 19 });
    const pebbleAngles = [0.55, 2.05, 3.65, 5.15];
    for (let i = 0; i < pebbleAngles.length; i++) {
        const ang = pebbleAngles[i];
        const dist = L.rPlinth * (0.62 + (i % 2) * 0.08);
        const peb = makeMesh(`sugar_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matFrosting : matWaferSoil);
        peb.position.set(Math.cos(ang) * dist, L.plinthH + 0.038 * S, Math.sin(ang) * dist);
        peb.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // 2. Flared Caramel-Wood Trunk & Forked Support Stems
    const trunkGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rTrunkBase * 1.6, L.plinthH - 0.02 * S],
        [L.rTrunkBase * 1.28, L.plinthH + 0.06 * S],
        [L.rTrunkBase * 0.92, L.plinthH + 0.16 * S],
        [L.rTrunkTop, L.plinthH + L.trunkH],
        [0, L.plinthH + L.trunkH]
    ], lodSeg(16, 10));
    const trunkMesh = markNamedPart(makeMesh('bush_caramel_trunk', trunkGeo, matStem));
    animGroup.add(trunkMesh);

    const branchCount = 3;
    for (let b = 0; b < branchCount; b++) {
        const ang = (b / branchCount) * Math.PI * 2 + 0.42;
        const bx = Math.cos(ang);
        const bz = Math.sin(ang);
        const bGeo = makeTaperedTube([
            [bx * 0.03 * S, L.plinthH + 0.14 * S, bz * 0.03 * S],
            [bx * L.rSpread * 0.42, L.plinthH + 0.24 * S, bz * L.rSpread * 0.42],
            [bx * L.rSpread * 0.72, L.coreY - 0.02 * S, bz * L.rSpread * 0.72]
        ], [0.052 * S, 0.038 * S, 0.026 * S], 8, 8, { capEnds: true });
        const branchMesh = makeMesh(`bush_stem_branch_${b + 1}`, bGeo, matStem);
        animGroup.add(branchMesh);
    }

    // 3. Primary Spun-Sugar Cloud Canopy (Tier 1 Base Ring + Core)
    const corePuffGeo = makeSmoothBlob(L.rCore, {
        wSeg: blobW, hSeg: blobH, amp: 0.11, freq: 2.6,
        scaleX: 1.08, scaleY: 0.92, scaleZ: 1.04, seed: 31
    });
    const corePuff = markNamedPart(makeMesh('bush_puff_core', corePuffGeo, matPuffPrimary));
    corePuff.position.set(0, L.coreY + 0.05 * S, 0);
    animGroup.add(corePuff);

    const tier1Count = 5;
    for (let i = 0; i < tier1Count; i++) {
        const ang = (i / tier1Count) * Math.PI * 2 + 0.25;
        const rLobe = (0.24 + (i % 2) * 0.035) * canopySpread * S;
        const dist = L.rSpread * (0.64 + (i % 2) * 0.08);
        const lobeGeo = makeSmoothBlob(rLobe, {
            wSeg: blobW, hSeg: blobH, amp: 0.13, freq: 2.8,
            scaleX: 1.12, scaleY: 0.86, scaleZ: 1.06, seed: 41 + i * 7
        });
        const lobeMat = i % 2 === 0 ? matPuffPrimary : matPuffSecondary;
        const lobe = markNamedPart(makeMesh(`bush_puff_t1_${i + 1}`, lobeGeo, lobeMat));
        lobe.position.set(
            Math.cos(ang) * dist,
            L.coreY + (i % 2 === 0 ? 0.02 : -0.025) * S,
            Math.sin(ang) * dist
        );
        lobe.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        animGroup.add(lobe);
    }

    // Tier 2 Mid-Upper Cloud Lobes + Frosting Swirl Ribbon
    if (puffTiers >= 2) {
        const tier2Count = 3;
        for (let i = 0; i < tier2Count; i++) {
            const ang = (i / tier2Count) * Math.PI * 2 + 0.85;
            const rLobe = (0.215 + (i === 0 ? 0.025 : 0)) * canopySpread * S;
            const dist = L.rSpread * 0.40;
            const lobeGeo = makeSmoothBlob(rLobe, {
                wSeg: blobW, hSeg: blobH, amp: 0.12, freq: 2.9,
                scaleX: 1.08, scaleY: 0.90, scaleZ: 1.05, seed: 73 + i * 11
            });
            const lobe = markNamedPart(makeMesh(`bush_puff_t2_${i + 1}`, lobeGeo, i === 1 ? matPuffSecondary : matPuffPrimary));
            lobe.position.set(Math.cos(ang) * dist, L.coreY + 0.25 * S, Math.sin(ang) * dist);
            lobe.rotation.set((rand() - 0.5) * 0.10, ang, (rand() - 0.5) * 0.10);
            animGroup.add(lobe);
        }

        const ribbonPts = [];
        const ribbonRadii = [];
        const rRibbon = L.rSpread * 0.72;
        for (let k = 0; k <= 14; k++) {
            const t = k / 14;
            const a = t * Math.PI * 1.65 - 0.35;
            const rad = rRibbon * (1.0 - t * 0.26);
            ribbonPts.push([
                Math.cos(a) * rad,
                L.coreY + 0.06 * S + t * 0.28 * S,
                Math.sin(a) * rad
            ]);
            ribbonRadii.push((0.028 - t * 0.010) * S);
        }
        const swirlRibbonGeo = makeTaperedTube(ribbonPts, ribbonRadii, 20, 8, {
            profile: 'ribbon', aspect: 0.55, capEnds: true, normalHint: [0, 1, 0]
        });
        const swirlRibbon = markNamedPart(makeMesh('bush_sugar_swirl_ribbon', swirlRibbonGeo, matFrosting));
        animGroup.add(swirlRibbon);
    }

    // Tier 3 Crown Spun-Sugar Soft-Serve Spire & Pufflets
    if (puffTiers >= 3) {
        const crownBaseY = L.coreY + 0.36 * S;
        const crownH = 0.34 * S;
        const spireGeo = makeLatheProfile([
            [0, crownBaseY - 0.04 * S],
            [0.20 * canopySpread * S, crownBaseY],
            [0.21 * canopySpread * S, crownBaseY + crownH * 0.28],
            [0.14 * canopySpread * S, crownBaseY + crownH * 0.62],
            [0.065 * canopySpread * S, crownBaseY + crownH * 0.86],
            [0.018 * S, crownBaseY + crownH],
            [0, crownBaseY + crownH + 0.012 * S]
        ], lodSeg(18, 12));
        const crownSpire = markNamedPart(makeMesh('bush_crown_spire', spireGeo, matPuffSecondary));
        crownSpire.rotation.z = 0.10;
        animGroup.add(crownSpire);

        for (let i = 0; i < 2; i++) {
            const ang = i * Math.PI + 0.6;
            const puffGeo = makeSmoothBlob(0.14 * canopySpread * S, {
                wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.06, scaleY: 0.92, scaleZ: 1.04, seed: 107 + i * 9
            });
            const pMesh = makeMesh(`bush_puff_t3_${i + 1}`, puffGeo, matPuffPrimary);
            pMesh.position.set(Math.cos(ang) * L.rSpread * 0.24, crownBaseY + 0.08 * S, Math.sin(ang) * L.rSpread * 0.24);
            animGroup.add(pMesh);
        }
    }

    // 4. Tertiary Glossy Candy Berries & Top-Down Sugar Sprinkles (4-View Detail)
    const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.96, scaleZ: 1.05, seed: 55 });
    const berryDefs = [
        [0.40, L.rSpread * 0.84, L.coreY + 0.09 * S],
        [1.50, L.rSpread * 0.80, L.coreY + 0.16 * S],
        [2.55, L.rSpread * 0.84, L.coreY + 0.04 * S],
        [3.70, L.rSpread * 0.82, L.coreY + 0.14 * S],
        [4.85, L.rSpread * 0.84, L.coreY + 0.06 * S],
        [5.75, L.rSpread * 0.56, L.coreY + (puffTiers >= 2 ? 0.34 : 0.20) * S]
    ];
    for (let i = 0; i < berryDefs.length; i++) {
        const [ang, dist, by] = berryDefs[i];
        const berry = makeMesh(`candy_berry_${i + 1}`, berryGeo, matCandyBerry);
        berry.position.set(Math.cos(ang) * dist, by, Math.sin(ang) * dist);
        animGroup.add(berry);
    }
    berryGeo.dispose();

    const sprinkleGeo = makeRoundedBox(0.032 * S, 0.085 * S, 0.032 * S, 0.014 * S, 2, 2.5);
    const sprinkleAngles = [0.2, 1.45, 2.75, 4.05, 5.25];
    for (let i = 0; i < sprinkleAngles.length; i++) {
        const ang = sprinkleAngles[i];
        const dist = L.rSpread * (puffTiers >= 2 ? 0.46 : 0.62);
        const sy = L.coreY + (puffTiers >= 2 ? 0.36 : 0.24) * S;
        const sprMat = i % 3 === 0 ? matFrosting : (i % 3 === 1 ? matGoldFoil : matCandyBerry);
        const spr = makeMesh(`sugar_sprinkle_${i + 1}`, sprinkleGeo, sprMat);
        spr.position.set(Math.cos(ang) * dist, sy, Math.sin(ang) * dist);
        spr.rotation.set(0.65 + (i % 2) * 0.25, ang, 0.45);
        animGroup.add(spr);
    }
    sprinkleGeo.dispose();

    // 5. Hero Asymmetric Accents: Swirl Lollipop Sprout, Garden Plaque & Glowing Sugar Crystals
    if (hasCandyAccents) {
        // A. Oversized Swirl Lollipop Sprout (Right-Rear Asymmetry, clamped inside plinth)
        const lolliBaseX = L.rPlinth * 0.50;
        const lolliBaseZ = -L.rPlinth * 0.26;
        const lolliTopY = L.coreY + (puffTiers >= 2 ? 0.46 : 0.30) * S;
        const lolliTopX = lolliBaseX + 0.14 * S;
        const lolliTopZ = lolliBaseZ - 0.04 * S;

        const stickGeo = makeTaperedTube([
            [lolliBaseX, L.plinthH - 0.01 * S, lolliBaseZ],
            [lolliBaseX + 0.07 * S, L.coreY + 0.05 * S, lolliBaseZ - 0.02 * S],
            [lolliTopX, lolliTopY, lolliTopZ]
        ], [0.022 * S, 0.020 * S, 0.019 * S], 10, 8, { capEnds: true });
        const lolliStick = markNamedPart(makeMesh('lollipop_stick', stickGeo, matFrosting));
        animGroup.add(lolliStick);

        const collarGeo = makeLatheProfile([
            [0, -0.022 * S],
            [0.036 * S, -0.022 * S],
            [0.042 * S, 0],
            [0.034 * S, 0.022 * S],
            [0, 0.022 * S]
        ], 12);
        const lolliCollar = makeMesh('lollipop_foil_collar', collarGeo, matGoldFoil);
        lolliCollar.position.set(lolliTopX, lolliTopY - 0.01 * S, lolliTopZ);
        lolliCollar.rotation.z = -0.18;
        animGroup.add(lolliCollar);

        const discGeo = makeLatheProfile([
            [0, -0.036 * S],
            [L.rLolli * 0.88, -0.036 * S],
            [L.rLolli, -0.016 * S],
            [L.rLolli, 0.016 * S],
            [L.rLolli * 0.88, 0.036 * S],
            [0, 0.036 * S]
        ], lodSeg(20, 12));
        const lolliHead = markNamedPart(makeMesh('lollipop_swirl_head', discGeo, matCandyBerry));
        lolliHead.position.set(lolliTopX + 0.02 * S, lolliTopY + L.rLolli * 0.86, lolliTopZ);
        lolliHead.rotation.set(Math.PI * 0.5, 0.35, -0.16);
        animGroup.add(lolliHead);

        const spiralPts = [];
        for (let k = 0; k <= 16; k++) {
            const t = k / 16;
            const a = t * Math.PI * 3.4;
            const rad = t * L.rLolli * 0.82;
            spiralPts.push([Math.cos(a) * rad, 0.034 * S, Math.sin(a) * rad]);
        }
        const spiralGeo = makeTaperedTube(spiralPts, [0.012 * S, 0.016 * S, 0.013 * S], 20, 6, { capEnds: true });
        for (const sgn of [-1, 1]) {
            const sp = makeMesh(`lollipop_swirl_${sgn > 0 ? 'f' : 'b'}`, spiralGeo, matFrosting);
            sp.position.copy(lolliHead.position);
            sp.rotation.copy(lolliHead.rotation);
            if (sgn < 0) sp.rotateX(Math.PI);
            animGroup.add(sp);
        }
        spiralGeo.dispose();

        // B. Miniature Fairytale Garden Plaque Sign (Front-Left Asymmetry, clamped inside plinth)
        const signX = -L.rPlinth * 0.42;
        const signZ = L.rPlinth * 0.46;
        const postH = 0.34 * S;
        const signPost = makeMesh('garden_sign_post', makeRoundedBox(0.046 * S, postH, 0.046 * S, 0.012 * S, 1, 2.5), matStem);
        signPost.position.set(signX, L.plinthH + postH * 0.5 - 0.02 * S, signZ);
        signPost.rotation.set(0.05, 0.32, -0.06);
        animGroup.add(signPost);

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.17 * S, 0.042 * S, 0.016 * S, 2, 2.5));
        const signPlaque = markNamedPart(makeMesh('garden_sign_plaque', plaqueGeo, matStem));
        signPlaque.position.set(signX - 0.01 * S, L.plinthH + postH - 0.05 * S, signZ + 0.015 * S);
        signPlaque.rotation.set(-0.08, 0.32, -0.06);
        animGroup.add(signPlaque);

        const plaqueDecalMat = makeCanvasDecal('mat_bush_plaque_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.frosting,
                primaryColor: pal.berry,
                accentColor: '#D4A24C'
            });
        }, { width: 512, height: 320, roughness: 0.36, metalness: 0.14 });
        mountSurfaceDecal('garden_sign_emblem', signPlaque, plaqueDecalMat, [0.21 * S, 0.13 * S], {
            face: '+z',
            surfaceOffset: 0.005 * S,
            parent: animGroup
        });

        // C. Localized Bioluminescent Rock-Candy Crystal Buds (<= 10% surface area for Night Mode)
        const crystalRawGeo = makeLatheProfile([
            [0, 0],
            [0.042 * S, 0],
            [0.048 * S, 0.065 * S],
            [0.028 * S, 0.135 * S],
            [0, 0.165 * S]
        ], 6);
        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRawGeo, true));
        const crystalPlacements = [
            [L.rPlinth * 0.36, L.plinthH + 0.02 * S, L.rPlinth * 0.44, 0.18, 0.3, -0.14],
            [-L.rPlinth * 0.44, L.plinthH + 0.02 * S, -L.rPlinth * 0.38, -0.16, 2.1, 0.18],
            [0.06 * S, L.coreY + (puffTiers >= 2 ? 0.32 : 0.22) * S, L.rSpread * 0.52, 0.42, -0.2, 0.12]
        ];
        for (let i = 0; i < crystalPlacements.length; i++) {
            const [cx, cy, cz, rx, ry, rz] = crystalPlacements[i];
            const crystal = markNamedPart(makeMesh(`sugar_crystal_bud_${i + 1}`, crystalGeo, matSugarGlow));
            crystal.position.set(cx, cy, cz);
            crystal.rotation.set(rx, ry, rz);
            animGroup.add(crystal);
        }
        crystalGeo.dispose();
    }

    // 6. Standard Sockets & Low-Poly Foliage Collider
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.02 * S, L.rPlinth * 0.85], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_cotton_candy_bush', type: 'box', parentNode: animGroup, layer: 'foliage' });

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