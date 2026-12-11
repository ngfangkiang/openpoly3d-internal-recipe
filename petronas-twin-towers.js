// Asset: petronas_twin_towers | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16D_world_landmark · 8-pointed Rub el Hizb twin skyscrapers + double-decker V-arch Skybridge + Suria KLCC podium
// Rig: static_diorama | Pivot: bottom-center | Scale: ~30.5m hero height (24-34m contract)

export const meta = {
    id: 'petronas_twin_towers',
    name: 'Petronas Twin Towers Landmark',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'skyscraper', 'twin_towers', 'tower', 'city', 'architecture', 'kuala_lumpur'],
    region: ['southeast_asia', 'malaysia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stainless_steel', options: ['stainless_steel', 'champagne_gold', 'midnight_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        tierSegments: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'KLCC Stainless Steel',
            values: { colorway: 'stainless_steel', accentColor: '', spireRatio: 1.0, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Four-Tier Towers',
            values: { colorway: 'champagne_gold', accentColor: '', spireRatio: 0.9, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Six-Tier Skyline',
            values: { colorway: 'stainless_steel', accentColor: '', spireRatio: 1.15, tierSegments: 6, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'KLCC Night Illumination',
            values: { colorway: 'midnight_titanium', accentColor: '#00E5FF', spireRatio: 1.05, tierSegments: 5, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Champagne Six-Tier Minimal',
            values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', spireRatio: 0.95, tierSegments: 6, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['klcc_park_fountain_plaza', 'kl_monorail_elevated_track', 'city_asphalt_boulevard', 'modern_metro_bus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stainless_steel', 'champagne_gold', 'midnight_titanium'], 'stainless_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 4, 6, 5);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        stainless_steel: {
            steel: '#C4D0DC', trim: '#8F9EAD', stone: '#D8D4CC', plinth: '#4B525C',
            glass: '#2B5B78', windowGlow: '#FFF2CC', beacon: '#FF5252', water: '#4AB8D8'
        },
        champagne_gold: {
            steel: '#D8C8A8', trim: '#B89658', stone: '#E4DAC8', plinth: '#52493F',
            glass: '#2A4E60', windowGlow: '#FFE4A8', beacon: '#FF9E2C', water: '#4CAAB8'
        },
        midnight_titanium: {
            steel: '#687688', trim: '#9AB0C8', stone: '#3F4652', plinth: '#232830',
            glass: '#183448', windowGlow: '#8CE8FF', beacon: '#00E5FF', water: '#2886A8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.stainless_steel;
    const beaconHex = resolveHex(accentColor, pal.beacon);
    const windowHex = resolveHex(accentColor, pal.windowGlow);

    const L = strictLayout({
        S,
        tierSegments,
        plinthW: 15.8 * S,
        plinthH: 1.05 * S,
        plinthD: 11.4 * S,
        podiumW: 13.4 * S,
        podiumH: 2.35 * S,
        podiumD: 8.8 * S,
        towerOffsetX: 3.45 * S,
        rTowerBase: 2.35 * S,
        shaftTotalH: 19.6 * S * spireRatio,
        crownH: 2.65 * S * spireRatio,
        spireH: 4.25 * S * spireRatio,
        bridgeY: 12.1 * S,
        bridgeH: 1.15 * S,
        bridgeD: 1.32 * S,
        rBustle: 1.08 * S,
        bustleH: 9.8 * S * spireRatio
    });

    const matPlinth = makeMat('mat_pt_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.03 });
    const matStone = makeMat('mat_pt_podium', 'stone_mineral', { color: pal.stone, roughness: 0.84, metalness: 0.04 });
    const matSteel = makeMat('mat_pt_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_pt_trim', 'secondary_trim', { color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.82 });
    const matGlass = makeMat('mat_pt_glass', 'glass_clear', { color: pal.glass, roughness: 0.11, metalness: 0.28, hdrMetalness: 0.42 });
    const matWater = makeMat('mat_pt_water', 'glass_clear', { color: pal.water, roughness: 0.08, metalness: 0.14 });
    const matWindowGlow = makeMat('mat_pt_window_glow', 'emissive_core', {
        color: windowHex, roughness: 0.14, metalness: 0.08,
        emissive: windowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: windowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: windowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_pt_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.10, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.38,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stainless_steel;
        const bHex = rHex(applied.accentColor, p.beacon);
        const wHex = rHex(applied.accentColor, p.windowGlow);
        if (matByName.mat_pt_plinth) matByName.mat_pt_plinth.color.set(p.plinth);
        if (matByName.mat_pt_podium) matByName.mat_pt_podium.color.set(p.stone);
        if (matByName.mat_pt_steel) matByName.mat_pt_steel.color.set(p.steel);
        if (matByName.mat_pt_trim) matByName.mat_pt_trim.color.set(p.trim);
        if (matByName.mat_pt_glass) matByName.mat_pt_glass.color.set(p.glass);
        if (matByName.mat_pt_water) matByName.mat_pt_water.color.set(p.water);
        if (matByName.mat_pt_window_glow) {
            matByName.mat_pt_window_glow.color.set(wHex);
            setDayEmissive(matByName.mat_pt_window_glow, wHex, 0.14);
            setNightEmissive(matByName.mat_pt_window_glow, wHex, 1.35);
        }
        if (matByName.mat_pt_beacon) {
            matByName.mat_pt_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_pt_beacon, bHex, 0.38);
            setNightEmissive(matByName.mat_pt_beacon, bHex, 1.75);
        }
    });

    const makeRubElHizbPoints = (rOuter, rInner) => {
        const pts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i * Math.PI) / 8 + Math.PI / 8;
            const r = i % 2 === 0 ? rOuter : rInner;
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const baseStep = markNamedPart(makeMesh(
        'klcc_plaza_base_step',
        makeRoundedBox(L.plinthW + 0.85 * S, 0.34 * S, L.plinthD + 0.85 * S, 0.08 * S, 1, 2.5),
        matStone
    ));
    baseStep.position.set(0, 0.17 * S, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh(
        'klcc_plaza_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.5),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.24 * S, 0);
    animGroup.add(plinth);

    const plinthTopY = L.plinthH + 0.24 * S;

    const podium = markNamedPart(makeMesh(
        'suria_klcc_podium_main',
        makeRoundedBox(L.podiumW, L.podiumH, L.podiumD, 0.16 * S, 2, 2.45, 0.96),
        matStone
    ));
    podium.position.set(0, plinthTopY + L.podiumH * 0.5 - 0.04 * S, -0.15 * S);
    animGroup.add(podium);

    const podiumTopY = plinthTopY + L.podiumH - 0.04 * S;

    const podiumCornice = markNamedPart(makeMesh(
        'suria_klcc_podium_cornice',
        makeRoundedBox(L.podiumW + 0.42 * S, 0.28 * S, L.podiumD + 0.42 * S, 0.07 * S, 1, 2.5),
        matSteel
    ));
    podiumCornice.position.set(0, podiumTopY - 0.06 * S, -0.15 * S);
    animGroup.add(podiumCornice);

    const podiumGlassBand = makeMesh(
        'suria_klcc_podium_glazing',
        makeRoundedBox(L.podiumW + 0.12 * S, 0.72 * S, L.podiumD + 0.12 * S, 0.08 * S, 1, 2.5),
        matGlass
    );
    podiumGlassBand.position.set(0, plinthTopY + L.podiumH * 0.56, -0.15 * S);
    animGroup.add(podiumGlassBand);

    const entryPortal = markNamedPart(makeMesh(
        'suria_klcc_entry_vestibule',
        makeRecessedPanel(3.4 * S, 1.95 * S, 0.68 * S, 0.26 * S, 0.44 * S, 0.05 * S),
        matPlinth
    ));
    entryPortal.position.set(0, plinthTopY + 0.95 * S, L.podiumD * 0.5 - 0.15 * S + 0.06 * S);
    animGroup.add(entryPortal);

    const entryCanopy = markNamedPart(makeMesh(
        'suria_klcc_entry_canopy',
        makeRoundedBox(4.4 * S, 0.22 * S, 1.65 * S, 0.06 * S, 1, 2.5),
        matSteel
    ));
    entryCanopy.position.set(0, plinthTopY + 1.98 * S, L.podiumD * 0.5 + 0.58 * S);
    animGroup.add(entryCanopy);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cStrut = makeStrutBetween(
            `entry_canopy_strut_${tag}`,
            [sx * 1.75 * S, plinthTopY + 0.02 * S, L.podiumD * 0.5 + 1.15 * S],
            [sx * 1.75 * S, plinthTopY + 1.94 * S, L.podiumD * 0.5 + 1.15 * S],
            0.10 * S, matTrim, { embed: 0.06 * S, radialSeg: 8 }
        );
        animGroup.add(cStrut);
    }

    const matPlaque = makeCanvasDecal('mat_pt_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.steel;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PETRONAS TWIN TOWERS', w * 0.5, h * 0.42, w - 64);
        ctx2d.fillStyle = beaconHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('KUALA LUMPUR CITY CENTRE', w * 0.5, h * 0.72, w - 80);
    }, {
        width: 512, height: 192,
        dayEmissive: windowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: windowHex, nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('klcc_landmark_plaque', entryCanopy, matPlaque, [3.3 * S, 0.56 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.020 * S, parent: animGroup
    });

    // Asymmetric Plaza Hero Accents: Crescent Fountain (+X) & Ceremonial Flagpole (-X)
    const fountainBasin = markNamedPart(makeMesh(
        'klcc_plaza_fountain_basin',
        makeLatheProfile([
            [0, 0], [1.45 * S, 0], [1.55 * S, 0.36 * S], [1.34 * S, 0.42 * S],
            [1.28 * S, 0.16 * S], [0, 0.16 * S]
        ], 18),
        matStone
    ));
    placeOnPlinth(fountainBasin, plinth, { xRatio: 0.68, zRatio: 0.74, margin: 0.35 * S, embed: 0.04 * S });
    animGroup.add(fountainBasin);

    const fountainWater = makeMesh(
        'klcc_plaza_fountain_water',
        makeLatheProfile([[0, 0], [1.26 * S, 0], [1.26 * S, 0.14 * S], [0, 0.14 * S]], 16),
        matWater, false
    );
    fountainWater.position.set(fountainBasin.position.x, fountainBasin.position.y + 0.16 * S, fountainBasin.position.z);
    animGroup.add(fountainWater);

    const fountainJet = makeMesh(
        'klcc_plaza_fountain_jet',
        makeLatheProfile([[0, 0], [0.22 * S, 0], [0.10 * S, 0.92 * S], [0.26 * S, 1.18 * S], [0, 1.30 * S]], 12),
        matWindowGlow, false
    );
    fountainJet.position.set(fountainBasin.position.x, fountainBasin.position.y + 0.22 * S, fountainBasin.position.z);
    animGroup.add(fountainJet);

    const flagBase = markNamedPart(makeMesh(
        'klcc_plaza_flagpole_base',
        makeRoundedBox(0.95 * S, 0.55 * S, 0.95 * S, 0.08 * S, 1, 2.5),
        matTrim
    ));
    placeOnPlinth(flagBase, plinth, { xRatio: -0.78, zRatio: 0.76, margin: 0.35 * S, embed: 0.04 * S });
    animGroup.add(flagBase);

    const flagPole = makeStrutBetween(
        'klcc_plaza_flagpole_mast',
        [flagBase.position.x, flagBase.position.y + 0.18 * S, flagBase.position.z],
        [flagBase.position.x, flagBase.position.y + 4.45 * S, flagBase.position.z],
        [0.09 * S, 0.045 * S], matSteel, { embed: 0.06 * S, radialSeg: 8 }
    );
    animGroup.add(flagPole);

    const flagFinial = makeMesh('klcc_plaza_flagpole_finial', new THREE.SphereGeometry(0.11 * S, 8, 6), matBeacon, false);
    flagFinial.position.set(flagBase.position.x, flagBase.position.y + 4.52 * S, flagBase.position.z);
    animGroup.add(flagFinial);

    // Compute Stepped Tier Heights & Radii for Both Towers
    const tierWeights = [];
    for (let ti = 0; ti < L.tierSegments; ti++) {
        tierWeights.push(1.38 - ti * (0.62 / Math.max(1, L.tierSegments - 1)));
    }
    const sumW = tierWeights.reduce((acc, v) => acc + v, 0);
    const tierHeights = tierWeights.map((w) => (w / sumW) * L.shaftTotalH);

    let spireTipY = podiumTopY;

    for (const [tIdx, sx] of [[-1], [1]].entries()) {
        const tTag = tIdx === 0 ? 'west' : 'east';
        const tx = sx * L.towerOffsetX;
        let curY = podiumTopY - 0.05 * S;
        let lastR = L.rTowerBase;

        for (let ti = 0; ti < L.tierSegments; ti++) {
            const frac = ti / Math.max(1, L.tierSegments - 1);
            const rOuter = L.rTowerBase * (1.0 - 0.46 * frac);
            const rInner = rOuter * 0.79;
            const tierH = tierHeights[ti];
            lastR = rOuter;

            const starPts = makeRubElHizbPoints(rOuter, rInner);
            const tierGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, tierH + 0.06 * S, 0.04 * S, {
                axis: 'y', bevelDepth: 0.03 * S, bevelSegments: 1
            }));
            const tierMesh = markNamedPart(makeMesh(`tower_${tTag}_star_tier_${ti + 1}`, tierGeo, matSteel));
            tierMesh.position.set(tx, curY + tierH * 0.5, 0);
            animGroup.add(tierMesh);
            tierGeo.dispose();

            const glassPts = makeRubElHizbPoints(rOuter * 0.945, rInner * 1.03);
            const glassGeo = makeBeveledExtrude(glassPts, tierH * 0.80, 0.015 * S, {
                axis: 'y', bevelDepth: 0.01 * S, bevelSegments: 1
            });
            const glassMesh = makeMesh(`tower_${tTag}_glazing_tier_${ti + 1}`, glassGeo, matGlass);
            glassMesh.position.set(tx, curY + tierH * 0.5, 0);
            animGroup.add(glassMesh);
            glassGeo.dispose();

            const cornicePts = makeRubElHizbPoints(rOuter + 0.14 * S, rInner + 0.11 * S);
            const corniceGeo = makeBeveledExtrude(cornicePts, 0.22 * S, 0.03 * S, {
                axis: 'y', bevelDepth: 0.02 * S, bevelSegments: 1
            });
            const corniceMesh = makeMesh(`tower_${tTag}_cornice_${ti + 1}`, corniceGeo, matTrim);
            corniceMesh.position.set(tx, curY + tierH - 0.04 * S, 0);
            animGroup.add(corniceMesh);
            corniceGeo.dispose();

            if (ti < L.tierSegments - 1) {
                const slitGeo = makeRoundedBox(0.18 * S, tierH * 0.74, 0.14 * S, 0.03 * S, 1, 2.5);
                for (const sz of [-1, 1]) {
                    const slit = makeMesh(`tower_${tTag}_light_slit_${ti + 1}_${sz > 0 ? 'f' : 'b'}`, slitGeo, matWindowGlow, false);
                    slit.position.set(tx, curY + tierH * 0.5, sz * (rInner + 0.06 * S));
                    animGroup.add(slit);
                }
                slitGeo.dispose();
            }

            curY += tierH;
        }

        // Rear-Outer Bustle Cylinder (authentic Petronas silhouette in back_34 & top_down)
        const bustleX = tx + sx * (L.rTowerBase * 0.78);
        const bustleZ = -L.rTowerBase * 0.62;
        const bustleLowerGeo = makeLatheProfile([
            [0, 0], [L.rBustle, 0], [L.rBustle, L.bustleH * 0.64],
            [L.rBustle * 0.88, L.bustleH * 0.68], [0, L.bustleH * 0.68]
        ], 14);
        const bustleLower = markNamedPart(makeMesh(`tower_${tTag}_bustle_lower`, bustleLowerGeo, matSteel));
        bustleLower.position.set(bustleX, podiumTopY - 0.06 * S, bustleZ);
        animGroup.add(bustleLower);
        bustleLowerGeo.dispose();

        const bustleUpperGeo = makeLatheProfile([
            [0, 0], [L.rBustle * 0.76, 0], [L.rBustle * 0.72, L.bustleH * 0.36],
            [L.rBustle * 0.42, L.bustleH * 0.44], [0, L.bustleH * 0.48]
        ], 12);
        const bustleUpper = makeMesh(`tower_${tTag}_bustle_upper`, bustleUpperGeo, matTrim);
        bustleUpper.position.set(bustleX, podiumTopY + L.bustleH * 0.62, bustleZ);
        animGroup.add(bustleUpper);
        bustleUpperGeo.dispose();

        // Multi-Ring Pinnacles & Tapered Spire
        const rCrownBase = lastR * 0.82;
        const crownGeo = makeLatheProfile([
            [0, 0],
            [rCrownBase, 0],
            [rCrownBase * 0.94, L.crownH * 0.24],
            [rCrownBase * 0.76, L.crownH * 0.42],
            [rCrownBase * 0.80, L.crownH * 0.48],
            [rCrownBase * 0.56, L.crownH * 0.72],
            [rCrownBase * 0.34, L.crownH * 0.92],
            [0, L.crownH]
        ], 16);
        const crown = markNamedPart(makeMesh(`tower_${tTag}_pinnacle_crown`, crownGeo, matSteel));
        crown.position.set(tx, curY - 0.06 * S, 0);
        animGroup.add(crown);
        crownGeo.dispose();

        for (let ri = 0; ri < 2; ri++) {
            const ry = curY + L.crownH * (0.34 + ri * 0.32);
            const rRing = rCrownBase * (0.86 - ri * 0.22);
            const ringGeo = makeLatheProfile([
                [0, 0], [rRing + 0.14 * S, 0], [rRing + 0.16 * S, 0.16 * S],
                [rRing + 0.10 * S, 0.24 * S], [0, 0.24 * S]
            ], 16);
            const ring = makeMesh(`tower_${tTag}_crown_ring_${ri + 1}`, ringGeo, matTrim);
            ring.position.set(tx, ry, 0);
            animGroup.add(ring);
            ringGeo.dispose();
        }

        const spireBaseY = curY + L.crownH - 0.12 * S;
        const spireGeo = makeLatheProfile([
            [0, 0],
            [0.32 * S, 0],
            [0.24 * S, L.spireH * 0.26],
            [0.28 * S, L.spireH * 0.32],
            [0.15 * S, L.spireH * 0.64],
            [0.18 * S, L.spireH * 0.69],
            [0.06 * S, L.spireH * 0.96],
            [0, L.spireH]
        ], 12);
        const spire = markNamedPart(makeMesh(`tower_${tTag}_spire_needle`, spireGeo, matSteel));
        spire.position.set(tx, spireBaseY, 0);
        animGroup.add(spire);
        spireGeo.dispose();

        const tipY = spireBaseY + L.spireH;
        spireTipY = tipY;

        const beacon = makeMesh(`tower_${tTag}_aviation_beacon`, new THREE.SphereGeometry(0.22 * S, 10, 8), matBeacon, false);
        beacon.position.set(tx, tipY + 0.12 * S, 0);
        animGroup.add(beacon);

        if (tIdx === 1) {
            const commsMast = makeStrutBetween(
                'tower_east_terrace_comms_mast',
                [tx + lastR * 0.56, curY - 0.15 * S, -lastR * 0.42],
                [tx + lastR * 0.56, curY + 1.45 * S, -lastR * 0.42],
                [0.06 * S, 0.03 * S], matTrim, { embed: 0.06 * S, radialSeg: 6 }
            );
            animGroup.add(commsMast);
        }
    }

    // Iconic Double-Decker Skybridge & V-Shaped Twin Arch Legs
    const bridgeSpanW = L.towerOffsetX * 2 - L.rTowerBase * 0.72;
    const bridgeLower = markNamedPart(makeMesh(
        'klcc_skybridge_lower_deck',
        makeRoundedBox(bridgeSpanW, 0.36 * S, L.bridgeD, 0.06 * S, 1, 2.5),
        matSteel
    ));
    bridgeLower.position.set(0, L.bridgeY - L.bridgeH * 0.34, 0);
    animGroup.add(bridgeLower);

    const bridgeGlass = markNamedPart(makeMesh(
        'klcc_skybridge_glazing',
        makeRoundedBox(bridgeSpanW - 0.14 * S, L.bridgeH * 0.56, L.bridgeD - 0.12 * S, 0.05 * S, 1, 2.5),
        matWindowGlow, false
    ));
    bridgeGlass.position.set(0, L.bridgeY + 0.02 * S, 0);
    animGroup.add(bridgeGlass);

    const bridgeUpper = markNamedPart(makeMesh(
        'klcc_skybridge_upper_roof',
        makeRoundedBox(bridgeSpanW + 0.18 * S, 0.32 * S, L.bridgeD + 0.16 * S, 0.06 * S, 1, 2.5),
        matTrim
    ));
    bridgeUpper.position.set(0, L.bridgeY + L.bridgeH * 0.40, 0);
    animGroup.add(bridgeUpper);

    const pinY = L.bridgeY - L.bridgeH * 0.54;
    const archFootY = L.bridgeY - 3.65 * S;
    for (const sz of [-1, 1]) {
        const zTag = sz > 0 ? 'f' : 'b';
        const archZ = sz * (L.bridgeD * 0.36);

        const pinCollar = makeMesh(`skybridge_pin_joint_${zTag}`, new THREE.SphereGeometry(0.24 * S, 10, 8), matTrim);
        pinCollar.position.set(0, pinY, archZ);
        animGroup.add(pinCollar);

        for (const sx of [-1, 1]) {
            const sTag = sx > 0 ? 'e' : 'w';
            const archLeg = markNamedPart(makeStrutBetween(
                `skybridge_v_arch_leg_${sTag}_${zTag}`,
                [sx * (L.towerOffsetX - L.rTowerBase * 0.62), archFootY, archZ],
                [0, pinY, archZ],
                [0.15 * S, 0.12 * S], matSteel, { embed: 0.14 * S, radialSeg: 8 }
            ));
            animGroup.add(archLeg);
        }
    }

    for (const sx of [-1, 1]) {
        const portal = makeMesh(
            `skybridge_tower_portal_${sx > 0 ? 'e' : 'w'}`,
            makeRoundedBox(0.55 * S, L.bridgeH + 0.38 * S, L.bridgeD + 0.32 * S, 0.06 * S, 1, 2.5),
            matTrim
        );
        portal.position.set(sx * (L.towerOffsetX - L.rTowerBase * 0.78), L.bridgeY, 0);
        animGroup.add(portal);
    }

    // Optional Plaza Floodlights
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.52 * S, 0.78 * S, 0.52 * S, 0.07 * S, 1, 2.5);
        const lensGeo = new THREE.SphereGeometry(0.20 * S, 8, 6);
        for (const [idx, [fx, fz]] of [[-0.86, 0.25], [0.86, 0.25], [-0.82, -0.80], [0.82, -0.80]].entries()) {
            const post = makeMesh(`klcc_plaza_floodlight_${idx + 1}`, lampGeo, matPlinth);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`klcc_plaza_flood_lens_${idx + 1}`, lensGeo, matBeacon, false);
            lens.position.set(post.position.x, post.position.y + 0.46 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // Standard Sockets (Building Bounded-Autonomy Protocol: front_entry + roof_mount + vfx_emitter)
    addSocket('front_entry', animGroup, [0, plinthTopY, L.podiumD * 0.5 + 1.45 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [-L.towerOffsetX, spireTipY + 0.38 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_emitter', animGroup, [L.towerOffsetX, spireTipY + 0.38 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    // Analytical Architecture Colliders (4 boxes)
    const towerTotalH = spireTipY - podiumTopY;
    addCollider({
        name: 'col_klcc_podium', type: 'box', parentNode: animGroup,
        center: [0, (plinthTopY + L.podiumH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (plinthTopY + L.podiumH) * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_west', type: 'box', parentNode: animGroup,
        center: [-L.towerOffsetX, podiumTopY + towerTotalH * 0.5, 0],
        halfExtents: [L.rTowerBase, towerTotalH * 0.5, L.rTowerBase],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_east', type: 'box', parentNode: animGroup,
        center: [L.towerOffsetX, podiumTopY + towerTotalH * 0.5, 0],
        halfExtents: [L.rTowerBase, towerTotalH * 0.5, L.rTowerBase],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_skybridge', type: 'box', parentNode: animGroup,
        center: [0, L.bridgeY, 0],
        halfExtents: [bridgeSpanW * 0.5, L.bridgeH * 0.65, L.bridgeD * 0.6],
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