// Asset: poison_cloud_mushroom | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'poison_cloud_mushroom',
    name: 'Poison Cloud Mushroom',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hazard_emitter', 'night_glow', 'equippable_sockets'],
    sceneTags: ['mushroom', 'poison', 'swamp', 'fungi', 'spore', 'hazard', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toxic_violet', options: ['toxic_violet', 'acid_emerald', 'blight_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.95, max: 1.65, step: 0.15 },
        capSpread: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.35, step: 0.10 },
        hasSporeCloudAndCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Toxic Violet Spore',
            values: { colorway: 'toxic_violet', accentColor: '', stemHeight: 1.25, capSpread: 1.05, hasSporeCloudAndCluster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Acid Bud',
            values: { colorway: 'acid_emerald', accentColor: '', stemHeight: 0.95, capSpread: 0.80, hasSporeCloudAndCluster: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Giant Miasma Cap',
            values: { colorway: 'toxic_violet', accentColor: '#76FF03', stemHeight: 1.65, capSpread: 1.35, hasSporeCloudAndCluster: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Bloom',
            values: { colorway: 'acid_emerald', accentColor: '#39FF14', stemHeight: 1.40, capSpread: 1.15, hasSporeCloudAndCluster: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Tall Blight Stalk',
            values: { colorway: 'blight_amber', accentColor: '#FFB300', stemHeight: 1.55, capSpread: 0.90, hasSporeCloudAndCluster: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['swamp_bog_lantern', 'toxic_sludge_cauldron', 'marsh_wooden_boardwalk', 'glowing_spore_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeImplicitBlob, makeErodedVortexGeo, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, mountPivotAtLocal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['toxic_violet', 'acid_emerald', 'blight_amber'], 'toxic_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.95, 1.65, 1.25);
    const capSpread = clamp(options.capSpread, 0.80, 1.35, 1.05);
    const hasSporeCloudAndCluster = options.hasSporeCloudAndCluster !== undefined ? Boolean(options.hasSporeCloudAndCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, capSpread, hasSporeCloudAndCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        toxic_violet: {
            cap: '#6B3FA0', stem: '#DFD2B8', gill: '#9C7AB8',
            moss: '#3E6B42', soil: '#4C433B', rock: '#5A616B',
            glow: '#8BFF2A', puff: '#A6FF5E',
            ramp: ['#F4FFCC', '#8BFF2A', '#3CB34A', '#1B3A26']
        },
        acid_emerald: {
            cap: '#2E7D52', stem: '#D8DFC5', gill: '#6BB87A',
            moss: '#335E3A', soil: '#443E38', rock: '#535C63',
            glow: '#00FF9D', puff: '#66FFC4',
            ramp: ['#E5FFF5', '#00FF9D', '#199E6B', '#0E3028']
        },
        blight_amber: {
            cap: '#8C4327', stem: '#E3D1B3', gill: '#C48A52',
            moss: '#566936', soil: '#4E4137', rock: '#635C56',
            glow: '#FFB703', puff: '#FFD166',
            ramp: ['#FFF7D6', '#FFB703', '#D96B16', '#3D1E0C']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.toxic_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.06 * S,
        plinthH: 0.24 * S,
        stemH: stemHeight * S,
        rStemBase: 0.25 * S,
        rStemMid: 0.17 * S,
        rStemTop: 0.20 * S,
        rCap: capSpread * 0.78 * S,
        capH: capSpread * 0.48 * S,
        leanX: 0.08 * S,
        leanZ: 0.05 * S,
        hasSporeCloudAndCluster
    });

    const matSoil = makeMat('mat_bog_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_bog_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matRock = makeMat('mat_bog_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.03, microKind: 'stone'
    });
    const matStem = makeMat('mat_shroom_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.62, metalness: 0.02, microKind: 'bark'
    });
    const matGill = makeMat('mat_shroom_gill', 'secondary_trim', {
        color: pal.gill, roughness: 0.54, metalness: 0.03
    });
    const matCap = makeMat('mat_shroom_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.42, metalness: 0.04, clearcoat: 0.24, clearcoatRoughness: 0.36
    });
    const matSlime = makeMat('mat_toxic_ooze', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matReed = makeMat('mat_swamp_reed', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02,
        map: makeFoliageAlphaTexture('grass_tuft', { baseColor: '#2B4C2D', tipColor: '#6EA84F' }),
        alphaTest: 0.35, side: THREE.DoubleSide, aoBottom: 0.48
    });
    const matVortex = makeMat('mat_spore_vortex', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.28, metalness: 0.0,
        map: makeVfxAlphaGradient('dissolve_noise', { steps: 4, wrap: 'repeat', colorRamp: pal.ramp }),
        alphaTest: 0.35, side: THREE.DoubleSide, vfxVertexFade: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    registerMaterialEffect(matVortex, { scrollUV: [0.18, -0.75], pulseHz: 1.2, pulseAmpRange: [0.75, 1.25] });

    const matCloudPuff = makeMat('mat_spore_puff', 'emissive_core', {
        color: pal.puff, roughness: 0.52, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.78 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.78, nightUseAccent: true
    });
    const matCloudHalo = makeMat('mat_spore_halo', 'emissive_core', {
        color: pal.puff, roughness: 0.22, metalness: 0.0,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toxic_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shroom_cap) matByName.mat_shroom_cap.color.set(p.cap);
        if (matByName.mat_shroom_stem) matByName.mat_shroom_stem.color.set(p.stem);
        if (matByName.mat_shroom_gill) matByName.mat_shroom_gill.color.set(p.gill);
        if (matByName.mat_bog_moss) matByName.mat_bog_moss.color.set(p.moss);
        if (matByName.mat_bog_soil) matByName.mat_bog_soil.color.set(p.soil);
        if (matByName.mat_bog_rock) matByName.mat_bog_rock.color.set(p.rock);
        if (matByName.mat_spore_puff) {
            matByName.mat_spore_puff.color.set(p.puff);
            setDayEmissive(matByName.mat_spore_puff, g, 0.24);
            setNightEmissive(matByName.mat_spore_puff, g, 0.78);
        }
        if (matByName.mat_spore_halo) {
            matByName.mat_spore_halo.color.set(p.puff);
            setDayEmissive(matByName.mat_spore_halo, g, 0.30);
            setNightEmissive(matByName.mat_spore_halo, g, 1.10);
        }
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.38);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
        if (matByName.mat_toxic_ooze) {
            matByName.mat_toxic_ooze.color.set(g);
            setDayEmissive(matByName.mat_toxic_ooze, g, 0.22);
            setNightEmissive(matByName.mat_toxic_ooze, g, 0.85);
        }
        if (matByName.mat_spore_vortex) {
            setDayEmissive(matByName.mat_spore_vortex, g, 0.42);
            setNightEmissive(matByName.mat_spore_vortex, g, 1.25);
        }
    });

    // 1. Miniature Swamp Bog Plinth & Moss Collar
    const bogBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.38],
        [L.rPlinth * 0.92, L.plinthH * 0.84],
        [L.rPlinth * 0.76, L.plinthH],
        [0, L.plinthH]
    ], 24, [1.04, 1.0, 0.96]);
    const bogBase = markNamedPart(makeMesh('bog_plinth_base', bogBaseGeo, matSoil));
    animGroup.add(bogBase);

    const mossGeo = makeLatheProfile([
        [0, L.plinthH * 0.62],
        [L.rPlinth * 0.84, L.plinthH * 0.66],
        [L.rPlinth * 0.88, L.plinthH * 0.92],
        [L.rPlinth * 0.68, L.plinthH + 0.04 * S],
        [0, L.plinthH + 0.05 * S]
    ], 22, [1.0, 1.0, 0.94]);
    const mossCollar = markNamedPart(makeMesh('bog_moss_collar', mossGeo, matMoss));
    animGroup.add(mossCollar);

    const poolGeo = makeLatheProfile([
        [0, L.plinthH + 0.02 * S],
        [0.34 * S, L.plinthH + 0.02 * S],
        [0.36 * S, L.plinthH + 0.055 * S],
        [0, L.plinthH + 0.058 * S]
    ], 18, [1.15, 1.0, 0.85]);
    const oozePool = markNamedPart(makeMesh('bog_ooze_pool', poolGeo, matSlime));
    oozePool.position.set(0.32 * S, 0, 0.34 * S);
    animGroup.add(oozePool);

    // 2. Hero Mushroom Stem, Root Buttresses & Annulus Frill
    const stemBaseY = L.plinthH - 0.04 * S;
    const stemTopX = L.leanX;
    const stemTopY = stemBaseY + L.stemH;
    const stemTopZ = L.leanZ;
    const stemPts = [
        [0, stemBaseY, 0],
        [L.leanX * 0.18, stemBaseY + L.stemH * 0.26, L.leanZ * 0.15],
        [L.leanX * 0.62, stemBaseY + L.stemH * 0.64, L.leanZ * 0.55],
        [stemTopX, stemTopY, stemTopZ]
    ];
    const stemRadii = [L.rStemBase * 1.24, L.rStemMid * 1.04, L.rStemMid * 0.92, L.rStemTop];
    const heroStem = markNamedPart(makeMesh(
        'hero_mushroom_stem',
        makeTaperedTube(stemPts, stemRadii, 16, 16, { capEnds: true }),
        matStem
    ));
    animGroup.add(heroStem);

    const frillY = stemBaseY + L.stemH * 0.62;
    const frillGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rStemMid * 0.82, -0.02 * S],
        [L.rStemMid * 1.52, -0.06 * S],
        [L.rStemMid * 1.38, 0.03 * S],
        [L.rStemMid * 0.84, 0.07 * S],
        [0, 0.07 * S]
    ], 18);
    const stemFrill = markNamedPart(makeMesh('hero_stem_frill', frillGeo, matGill));
    stemFrill.position.set(L.leanX * 0.58, frillY, L.leanZ * 0.50);
    stemFrill.rotation.set(0.06, 0, -0.08);
    animGroup.add(stemFrill);

    for (let rIdx = 0; rIdx < 4; rIdx++) {
        const ang = rIdx * Math.PI * 0.5 + 0.35;
        const rx = Math.cos(ang);
        const rz = Math.sin(ang);
        const rootPts = [
            [rx * L.rStemBase * 0.62, stemBaseY + 0.24 * S, rz * L.rStemBase * 0.62],
            [rx * L.rStemBase * 1.25, stemBaseY + 0.09 * S, rz * L.rStemBase * 1.25],
            [rx * L.rStemBase * 1.65, stemBaseY - 0.01 * S, rz * L.rStemBase * 1.65]
        ];
        const rootMesh = makeMesh(`hero_root_buttress_${rIdx}`, makeTaperedTube(rootPts, [0.075 * S, 0.062 * S, 0.036 * S], 8, 8, { capEnds: true }), matStem);
        animGroup.add(rootMesh);
    }

    // 3. Sculpted Umbrella Cap, Underside Gills, Ribs & Crown Spore Vent
    const capGroup = K.makeGroup('hero_cap_assembly');
    capGroup.position.set(stemTopX, stemTopY - 0.06 * S, stemTopZ);
    capGroup.rotation.set(0.08, 0, -0.10);
    animGroup.add(capGroup);

    const capGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rCap * 0.34, 0.02 * S],
        [L.rCap * 0.86, -0.05 * S],
        [L.rCap * 1.02, 0.02 * S],
        [L.rCap * 0.96, L.capH * 0.34],
        [L.rCap * 0.72, L.capH * 0.76],
        [L.rCap * 0.36, L.capH * 0.98],
        [0, L.capH * 1.02]
    ], 24);
    const heroCap = markNamedPart(makeMesh('hero_mushroom_cap', capGeo, matCap));
    capGroup.add(heroCap);

    const gillConeGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rStemTop * 0.95, -0.04 * S],
        [L.rCap * 0.88, -0.01 * S],
        [L.rCap * 0.84, 0.06 * S],
        [0, 0.06 * S]
    ], 22);
    const gillCone = markNamedPart(makeMesh('hero_cap_gills', gillConeGeo, matGill));
    capGroup.add(gillCone);

    const ribGeo = makeRoundedBox(0.032 * S, 0.042 * S, L.rCap * 0.62, 0.01 * S, 1, 2.4);
    for (let gIdx = 0; gIdx < 10; gIdx++) {
        const gAng = (gIdx / 10) * Math.PI * 2;
        const rib = makeMesh(`hero_gill_rib_${gIdx}`, ribGeo, matGill);
        const midR = L.rCap * 0.50;
        rib.position.set(Math.sin(gAng) * midR, -0.025 * S, Math.cos(gAng) * midR);
        rib.rotation.y = gAng;
        capGroup.add(rib);
    }
    ribGeo.dispose();

    const ventRimGeo = makeLatheProfile([
        [0, L.capH * 0.90],
        [L.rCap * 0.24, L.capH * 0.90],
        [L.rCap * 0.26, L.capH * 1.06],
        [L.rCap * 0.19, L.capH * 1.12],
        [L.rCap * 0.14, L.capH * 1.04],
        [0, L.capH * 0.98]
    ], 18);
    const ventRim = markNamedPart(makeMesh('cap_spore_vent_rim', ventRimGeo, matCap));
    capGroup.add(ventRim);

    const ventCore = markNamedPart(makeMesh(
        'cap_spore_vent_core',
        makeSmoothBlob(L.rCap * 0.15, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 0.62 }),
        matGlow
    ));
    ventCore.position.set(0, L.capH * 1.03, 0);
    capGroup.add(ventCore);

    // 4. Bioluminescent Pustule Spots & Dripping Ooze Beads
    const spotSpecs = [
        [0.42, 0.80, 0.105], [1.18, 0.56, 0.085], [2.02, 0.72, 0.098],
        [2.85, 0.48, 0.082], [3.68, 0.76, 0.102], [4.55, 0.52, 0.090],
        [5.42, 0.68, 0.094], [0.75, 0.36, 0.072], [2.42, 0.34, 0.070],
        [4.12, 0.35, 0.074]
    ];
    for (let sIdx = 0; sIdx < spotSpecs.length; sIdx++) {
        const [az, hFrac, rFrac] = spotSpecs[sIdx];
        const ringR = L.rCap * (1.02 - hFrac * 0.68);
        const py = L.capH * (0.14 + hFrac * 0.80);
        const pustule = makeMesh(
            `cap_pustule_${sIdx}`,
            makeSmoothBlob(L.rCap * rFrac, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.65, seed: sIdx * 17 + 3 }),
            matGlow
        );
        pustule.position.set(Math.cos(az) * ringR, py, Math.sin(az) * ringR);
        pustule.lookAt(Math.cos(az) * ringR * 2, py + L.capH * 0.9, Math.sin(az) * ringR * 2);
        capGroup.add(pustule);
    }

    const dripGeo = makeLatheProfile([
        [0, -0.09 * S],
        [0.032 * S, -0.055 * S],
        [0.026 * S, 0.0],
        [0.016 * S, 0.05 * S],
        [0, 0.06 * S]
    ], 10);
    for (let dIdx = 0; dIdx < 3; dIdx++) {
        const dAng = 0.55 + dIdx * 2.05;
        const drip = makeMesh(`ooze_drip_${dIdx}`, dripGeo, matSlime);
        drip.position.set(Math.cos(dAng) * L.rCap * 0.90, -0.05 * S, Math.sin(dAng) * L.rCap * 0.90);
        capGroup.add(drip);
    }
    dripGeo.dispose();

    // 5. Swamp Boulders, Rune Marker Stone & Understory Reeds
    const boulderLayouts = [
        [-0.56 * S, L.plinthH + 0.06 * S, -0.34 * S, 0.24 * S],
        [0.54 * S, L.plinthH + 0.04 * S, -0.40 * S, 0.19 * S]
    ];
    for (let bIdx = 0; bIdx < boulderLayouts.length; bIdx++) {
        const [bx, by, bz, br] = boulderLayouts[bIdx];
        const rockGeo = makeImplicitBlob([
            { op: 'add', pos: [0, 0, 0], r: br },
            { op: 'add', pos: [br * 0.52, -br * 0.18, br * 0.26], r: br * 0.68 },
            { op: 'sub', pos: [-br * 0.35, br * 0.42, br * 0.45], r: br * 0.42 }
        ], { resolution: 14, blend: 0.12, noiseAmp: 0.025, seed: 41 + bIdx * 13 });
        const rockMesh = makeMesh(`swamp_boulder_${bIdx}`, rockGeo, matRock);
        rockMesh.position.set(bx, by, bz);
        rockMesh.rotation.y = (rand() - 0.5) * 0.4;
        animGroup.add(rockMesh);
    }

    const markerStone = markNamedPart(makeMesh(
        'swamp_warning_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.14 * S, 0.03 * S, 2, 2.4, 0.88)),
        matRock
    ));
    markerStone.position.set(-0.46 * S, L.plinthH + 0.14 * S, 0.50 * S);
    markerStone.rotation.set(-0.08, 0.42, 0.05);
    animGroup.add(markerStone);

    const hazardDecalMat = makeCanvasDecal('mat_swamp_hazard_rune', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#242A2E';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let k = 0; k < 3; k++) {
            const a = -Math.PI * 0.5 + k * (Math.PI * 2 / 3);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5 + Math.cos(a) * w * 0.18, h * 0.5 + Math.sin(a) * w * 0.18, w * 0.095, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35, dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
    mountSurfaceDecal('swamp_hazard_emblem', markerStone, hazardDecalMat, [0.22 * S, 0.22 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: markerStone
    });

    const reedCoords = [
        [-0.64 * S, 0.14 * S],
        [0.64 * S, -0.06 * S],
        [0.06 * S, -0.66 * S]
    ];
    for (let fIdx = 0; fIdx < reedCoords.length; fIdx++) {
        const [fx, fz] = reedCoords[fIdx];
        const reed = makeGroundFoliageClump(`swamp_reed_clump_${fIdx}`, matReed, {
            blades: 6, width: 0.18 * S, height: 0.32 * S, tiltDeg: 22, shadow: false
        });
        reed.position.set(fx, L.plinthH - 0.01 * S, fz);
        reed.rotation.y = fIdx * 1.9;
        animGroup.add(reed);
    }

    // 6. Optional Structure: Satellite Baby Mushrooms & Billowing Poison Spore Cloud
    const capWorldTopX = stemTopX + L.capH * 0.10;
    const capWorldTopY = stemTopY + L.capH * 0.98;
    const capWorldTopZ = stemTopZ + L.capH * 0.08;

    if (L.hasSporeCloudAndCluster) {
        const babyConfigs = [
            { tag: 'l', x: -0.52 * S, z: 0.12 * S, h: 0.44 * S, rCap: 0.26 * S, leanX: -0.10 * S, leanZ: 0.04 * S },
            { tag: 'r', x: 0.56 * S, z: 0.16 * S, h: 0.30 * S, rCap: 0.19 * S, leanX: 0.08 * S, leanZ: 0.06 * S }
        ];
        for (const b of babyConfigs) {
            const bPts = [
                [b.x, L.plinthH - 0.03 * S, b.z],
                [b.x + b.leanX * 0.5, L.plinthH + b.h * 0.52, b.z + b.leanZ * 0.5],
                [b.x + b.leanX, L.plinthH + b.h, b.z + b.leanZ]
            ];
            const bStem = makeMesh(`baby_shroom_stem_${b.tag}`, makeTaperedTube(bPts, [0.08 * S, 0.055 * S, 0.062 * S], 10, 10, { capEnds: true }), matStem);
            animGroup.add(bStem);

            const bCapGeo = makeLatheProfile([
                [0, 0],
                [b.rCap * 0.85, -0.02 * S],
                [b.rCap, 0.03 * S],
                [b.rCap * 0.68, b.rCap * 0.52],
                [0, b.rCap * 0.66]
            ], 16);
            const bCap = markNamedPart(makeMesh(`baby_shroom_cap_${b.tag}`, bCapGeo, matCap));
            bCap.position.set(b.x + b.leanX, L.plinthH + b.h - 0.02 * S, b.z + b.leanZ);
            bCap.rotation.z = b.tag === 'l' ? 0.18 : -0.16;
            animGroup.add(bCap);

            const bSpot = makeMesh(`baby_shroom_spot_${b.tag}`, makeSmoothBlob(b.rCap * 0.22, { wSeg: 6, hSeg: 5, scaleY: 0.6 }), matGlow);
            bSpot.position.set(b.x + b.leanX, L.plinthH + b.h + b.rCap * 0.52, b.z + b.leanZ);
            animGroup.add(bSpot);
        }

        const sporePivot = mountPivotAtLocal('spore_vortex_pivot', animGroup, [capWorldTopX, capWorldTopY, capWorldTopZ], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.72 }
        });

        const vortexGeo = makeErodedVortexGeo(0.16 * S, 0.48 * S, 0.62 * S, {
            radialSeg: 18, heightSeg: 10, twistTurns: 0.95, waistPinch: 0.18, vfxFadeEnds: true
        });
        const vortexMesh = markNamedPart(makeMesh('spore_vortex_column', vortexGeo, matVortex, false));
        vortexMesh.position.set(0, 0.04 * S, 0);
        vortexMesh.userData.allowFloat = true;
        sporePivot.add(vortexMesh);

        const puffSpecs = [
            [0.0, 0.56 * S, 0.0, 0.30 * S],
            [0.28 * S, 0.48 * S, 0.16 * S, 0.23 * S],
            [-0.26 * S, 0.50 * S, 0.18 * S, 0.22 * S],
            [0.14 * S, 0.62 * S, -0.24 * S, 0.21 * S],
            [-0.22 * S, 0.44 * S, -0.18 * S, 0.19 * S]
        ];
        for (let pIdx = 0; pIdx < puffSpecs.length; pIdx++) {
            const [px, py, pz, pr] = puffSpecs[pIdx];
            const puff = makeMesh(
                `poison_cloud_puff_${pIdx}`,
                makeSmoothBlob(pr, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.18, scaleY: 0.84, scaleZ: 1.12, seed: 71 + pIdx * 11 }),
                matCloudPuff,
                false
            );
            puff.position.set(px, py, pz);
            puff.userData.allowFloat = true;
            sporePivot.add(puff);
        }

        const haloMesh = makeMesh(
            'poison_cloud_aura',
            makeSmoothBlob(0.56 * S, { wSeg: 12, hSeg: 10, amp: 0.10, scaleX: 1.24, scaleY: 0.76, scaleZ: 1.16, seed: 99 }),
            matCloudHalo,
            false
        );
        haloMesh.position.set(0, 0.52 * S, 0);
        haloMesh.userData.allowFloat = true;
        sporePivot.add(haloMesh);

        const orbGeo = makeSmoothBlob(0.042 * S, { wSeg: 6, hSeg: 5, amp: 0.08 });
        for (let oIdx = 0; oIdx < 6; oIdx++) {
            const oAng = (oIdx / 6) * Math.PI * 2 + 0.3;
            const oR = (0.44 + (oIdx % 2) * 0.16) * S;
            const oY = (0.18 + (oIdx % 3) * 0.22) * S;
            const orb = makeMesh(`floating_spore_${oIdx}`, orbGeo, matGlow, false);
            orb.position.set(Math.cos(oAng) * oR, oY, Math.sin(oAng) * oR);
            orb.userData.allowFloat = true;
            sporePivot.add(orb);
        }
        orbGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.86], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [capWorldTopX, capWorldTopY + 0.04 * S, capWorldTopZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [capWorldTopX, capWorldTopY + 0.06 * S, capWorldTopZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([bogBase, heroStem, heroCap], { name: 'col_mushroom_main', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(bogBase, { name: 'col_bog_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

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