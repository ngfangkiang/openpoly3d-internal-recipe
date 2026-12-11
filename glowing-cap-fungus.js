// Asset: glowing_cap_fungus | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama | Vinyl Chibi Bioluminescent Diorama
// Primary: curved hero/companion mushrooms on mossy plinth -> Secondary: ruffled gills, hollow log, runestone -> Tertiary: tangent-locked glowing spots, spore crystals, ferns

export const meta = {
    id: 'glowing_cap_fungus',
    name: 'Glowing Cap Fungus',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_glow', 'night_light_source', 'nature_scatter', 'equippable_sockets'],
    sceneTags: ['fungus', 'mushroom', 'bioluminescent', 'glowing', 'forest', 'fantasy', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_mycelium', options: ['azure_mycelium', 'emerald_spore', 'amethyst_veil'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        clusterDensity: { type: 'select', group: 'structure', default: 'full_clump', options: ['solo_pair', 'full_clump', 'fairy_ring'] },
        hasSporeCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Azure Mycelium Clump',
            values: { colorway: 'azure_mycelium', accentColor: '', capSpread: 1.0, clusterDensity: 'full_clump', hasSporeCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sprout Pair',
            values: { colorway: 'emerald_spore', accentColor: '', capSpread: 0.85, clusterDensity: 'solo_pair', hasSporeCrystals: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Fairy Ring',
            values: { colorway: 'amethyst_veil', accentColor: '', capSpread: 1.2, clusterDensity: 'fairy_ring', hasSporeCrystals: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Bioluminescence',
            values: { colorway: 'azure_mycelium', accentColor: '#00E5FF', capSpread: 1.05, clusterDensity: 'full_clump', hasSporeCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Emerald Ring',
            values: { colorway: 'emerald_spore', accentColor: '#48FFB8', capSpread: 1.15, clusterDensity: 'fairy_ring', hasSporeCrystals: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['elven_moss_archway', 'crystal_forest_shrine', 'glowing_fairy_lantern', 'ancient_hollow_stump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_mycelium', 'emerald_spore', 'amethyst_veil'], 'azure_mycelium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capSpread = clamp(options.capSpread, 0.8, 1.25, 1.0);
    const clusterDensity = pick(options.clusterDensity, ['solo_pair', 'full_clump', 'fairy_ring'], 'full_clump');
    const hasSporeCrystals = options.hasSporeCrystals !== undefined ? Boolean(options.hasSporeCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, capSpread, clusterDensity, hasSporeCrystals, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_mycelium: {
            cap: '#1E5B9A', capRim: '#3A8FD6', stalk: '#EFE7D6',
            soil: '#5C4432', moss: '#4C8E46', bark: '#68472D', stone: '#707B88', fern: '#3F8642',
            glow: '#00E5FF'
        },
        emerald_spore: {
            cap: '#1B6E5B', capRim: '#3DB88E', stalk: '#F2ECD9',
            soil: '#56412E', moss: '#589C44', bark: '#624328', stone: '#6E7A74', fern: '#4B9948',
            glow: '#52FFB8'
        },
        amethyst_veil: {
            cap: '#5B2D8A', capRim: '#9955CC', stalk: '#F0E4EA',
            soil: '#4F3B3A', moss: '#4A7F58', bark: '#5C3D32', stone: '#767084', fern: '#3E7A56',
            glow: '#FF5CE6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_mycelium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMound: 0.56 * S,
        moundH: 0.14 * S,
        heroH: 0.78 * S,
        rHeroCap: 0.30 * capSpread * S,
        heroCapH: 0.22 * S,
        compH: 0.46 * S,
        rCompCap: 0.19 * capSpread * S,
        compCapH: 0.145 * S,
        subH: 0.34 * S,
        rSubCap: 0.135 * capSpread * S,
        subCapH: 0.105 * S
    });

    const matSoil = makeMat('mat_fungus_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matMoss = makeMat('mat_fungus_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.56 });
    const matBark = makeMat('mat_fungus_bark', 'wood_natural', { color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matStone = makeMat('mat_fungus_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone' });
    const matStalk = makeMat('mat_fungus_stalk', 'organic_skin', { color: pal.stalk, roughness: 0.56, metalness: 0.02, microKind: 'cork', aoBottom: 0.60 });
    const matCap = makeMat('mat_fungus_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.28, clearcoatRoughness: 0.26, aoBottom: 0.64
    });
    const matCapRim = makeMat('mat_fungus_cap_rim', 'secondary_trim', { color: pal.capRim, roughness: 0.44, metalness: 0.03 });
    const matGlow = makeMat('mat_fungus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_fungus_crystal', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.88, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: pal.fern, tipColor: pal.moss });
    const matFern = makeMat('mat_fungus_fern', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });
    const matRuneDecal = makeCanvasDecal('mat_fungus_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.stone, primaryColor: glowHex, accentColor: pal.capRim });
    }, {
        width: 512, height: 512, roughness: 0.40, metalness: 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });

    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_mycelium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fungus_cap) matByName.mat_fungus_cap.color.set(p.cap);
        if (matByName.mat_fungus_cap_rim) matByName.mat_fungus_cap_rim.color.set(p.capRim);
        if (matByName.mat_fungus_stalk) matByName.mat_fungus_stalk.color.set(p.stalk);
        if (matByName.mat_fungus_soil) matByName.mat_fungus_soil.color.set(p.soil);
        if (matByName.mat_fungus_moss) matByName.mat_fungus_moss.color.set(p.moss);
        if (matByName.mat_fungus_bark) matByName.mat_fungus_bark.color.set(p.bark);
        if (matByName.mat_fungus_stone) matByName.mat_fungus_stone.color.set(p.stone);
        if (matByName.mat_fungus_glow) {
            matByName.mat_fungus_glow.color.set(g);
            setDayEmissive(matByName.mat_fungus_glow, g, 0.35);
            setNightEmissive(matByName.mat_fungus_glow, g, 1.55);
        }
        if (matByName.mat_fungus_crystal) {
            matByName.mat_fungus_crystal.color.set(g);
            setDayEmissive(matByName.mat_fungus_crystal, g, 0.28);
            setNightEmissive(matByName.mat_fungus_crystal, g, 1.35);
        }
        if (matByName.mat_fungus_rune_decal) {
            setDayEmissive(matByName.mat_fungus_rune_decal, g, 0.16);
            setNightEmissive(matByName.mat_fungus_rune_decal, g, 0.90);
        }
    });

    function evalCapDome(t, rCap, capH) {
        const r = rCap * Math.sin(t * Math.PI * 0.515);
        const y = capH * Math.pow(Math.max(0, Math.cos(t * Math.PI * 0.485)), 1.12);
        return [r, y];
    }

    function buildMushroom(prefix, cfg) {
        const {
            baseX, baseZ, height, rCap, capH, rStalkBase, rStalkTop,
            leanX = 0, leanZ = 0, midBowX = 0, midBowZ = 0,
            hasAnnulus = true, hasRadialGills = false, spotCount = 6, isNamed = false
        } = cfg;
        const baseY = L.moundH * 0.52;
        const p0 = [baseX, baseY - 0.03 * S, baseZ];
        const p1 = [baseX + midBowX * 0.65, baseY + height * 0.34, baseZ + midBowZ * 0.65];
        const p2 = [baseX + midBowX + leanX * 0.45, baseY + height * 0.68, baseZ + midBowZ + leanZ * 0.45];
        const p3 = [baseX + leanX, baseY + height, baseZ + leanZ];

        const stalkGeo = makeTaperedTube(
            [p0, p1, p2, p3],
            [rStalkBase * 1.55, rStalkBase * 0.98, rStalkTop * 1.04, rStalkTop * 0.96],
            lodSeg(14, 8), lodSeg(10, 6)
        );
        const stalkMesh = makeMesh(`${prefix}_stalk`, stalkGeo, matStalk);
        if (isNamed) markNamedPart(stalkMesh);
        animGroup.add(stalkMesh);

        const tanVec = new THREE.Vector3(p3[0] - p2[0], p3[1] - p2[1], p3[2] - p2[2]).normalize();
        const upVec = new THREE.Vector3(0, 1, 0);
        const capQuat = new THREE.Quaternion().setFromUnitVectors(upVec, tanVec);

        if (hasAnnulus) {
            const annPos = [
                p2[0] * 0.68 + p3[0] * 0.32,
                p2[1] * 0.68 + p3[1] * 0.32,
                p2[2] * 0.68 + p3[2] * 0.32
            ];
            const rA = rStalkTop * 1.05;
            const annPts = [
                [0, 0.025 * S],
                [rA * 0.85, 0.025 * S],
                [rA * 1.38, 0.008 * S],
                [rA * 1.62, -0.018 * S],
                [rA * 1.48, -0.032 * S],
                [rA * 0.92, -0.014 * S],
                [0, -0.012 * S]
            ];
            const annMesh = makeMesh(`${prefix}_annulus`, makeLatheProfile(annPts, lodSeg(14, 8)), matCapRim);
            annMesh.position.set(annPos[0], annPos[1], annPos[2]);
            annMesh.quaternion.copy(capQuat);
            animGroup.add(annMesh);
        }

        const capGroup = makeGroup(`${prefix}_cap_group`);
        capGroup.position.set(p3[0] - tanVec.x * 0.025 * S, p3[1] - tanVec.y * 0.025 * S, p3[2] - tanVec.z * 0.025 * S);
        capGroup.quaternion.copy(capQuat);
        animGroup.add(capGroup);

        const capPairs = [[0, capH]];
        const domeSteps = 9;
        for (let i = 1; i <= domeSteps; i++) {
            const t = i / domeSteps;
            capPairs.push(evalCapDome(t, rCap, capH));
        }
        capPairs.push([rCap * 0.97, -0.008 * S]);
        capPairs.push([rCap * 0.88, -0.016 * S]);
        capPairs.push([rCap * 0.78, 0.008 * S]);
        capPairs.push([rStalkTop * 0.85, capH * 0.24]);
        capPairs.push([0, capH * 0.26]);

        const capMesh = makeMesh(`${prefix}_cap`, makeLatheProfile(capPairs, lodSeg(18, 10)), matCap);
        if (isNamed) markNamedPart(capMesh);
        capGroup.add(capMesh);

        const gillPairs = [
            [0, capH * 0.22],
            [rCap * 0.78, 0.004 * S],
            [rCap * 0.74, -0.010 * S],
            [rStalkTop * 0.92, -0.004 * S],
            [0, 0.010 * S]
        ];
        const gillCore = makeMesh(`${prefix}_gill_core`, makeLatheProfile(gillPairs, lodSeg(16, 8)), matGlow, false);
        capGroup.add(gillCore);

        if (hasRadialGills) {
            const gillCount = 12;
            const gillLen = Math.max(0.04 * S, rCap * 0.70 - rStalkTop * 0.75);
            const gillGeo = makeRoundedBox(gillLen, 0.022 * S, 0.011 * S, 0.003 * S, 1, 2.4);
            for (let g = 0; g < gillCount; g++) {
                const ang = (g / gillCount) * Math.PI * 2;
                const rMid = rStalkTop * 0.82 + gillLen * 0.48;
                const rib = makeMesh(`${prefix}_gill_rib_${g + 1}`, gillGeo, matCapRim, false);
                rib.position.set(Math.cos(ang) * rMid, 0.002 * S, Math.sin(ang) * rMid);
                rib.rotation.y = -ang;
                capGroup.add(rib);
            }
            gillGeo.dispose();
        }

        if (spotCount > 0) {
            const spotGeo = makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0 });
            const embed = 0.009 * S;
            for (let si = 0; si < spotCount; si++) {
                const ring = si === 0 ? 0.22 : (si <= Math.ceil(spotCount * 0.45) ? 0.46 : 0.72);
                const tSpot = clamp(ring + (rand() - 0.5) * 0.08, 0.16, 0.80, 0.5);
                const az = si === 0 ? 0.6 : ((si - 1) / Math.max(1, spotCount - 1)) * Math.PI * 2 + (ring > 0.6 ? 0.42 : 0.15);
                const [rP, yP] = evalCapDome(tSpot, rCap, capH);
                const [rPrev, yPrev] = evalCapDome(Math.max(0.02, tSpot - 0.03), rCap, capH);
                const [rNext, yNext] = evalCapDome(Math.min(0.98, tSpot + 0.03), rCap, capH);
                const dr = rNext - rPrev;
                const dy = yNext - yPrev;
                const nLen = Math.hypot(-dy, dr) || 1;
                const nr = -dy / nLen;
                const ny = dr / nLen;
                const nx = nr * Math.cos(az);
                const nz = nr * Math.sin(az);
                const rSpot = rCap * (si === 0 ? 0.145 : (0.095 + rand() * 0.045));
                const spot = makeMesh(`${prefix}_spot_${si + 1}`, spotGeo, matGlow, false);
                spot.scale.set(rSpot, rSpot, rSpot);
                spot.position.set(
                    rP * Math.cos(az) - nx * embed,
                    yP - ny * embed,
                    rP * Math.sin(az) - nz * embed
                );
                spot.quaternion.setFromUnitVectors(upVec, new THREE.Vector3(nx, ny, nz).normalize());
                capGroup.add(spot);
            }
            spotGeo.dispose();
        }

        return { topPos: p3, capGroup };
    }

    // 1. Grounded Forest Floor Mound & Moss Turf (bottom strictly at y = 0)
    const moundPts = [
        [0, 0],
        [L.rMound * 0.94, 0],
        [L.rMound, L.moundH * 0.30],
        [L.rMound * 0.90, L.moundH * 0.78],
        [L.rMound * 0.58, L.moundH * 0.98],
        [0, L.moundH]
    ];
    const moundMesh = markNamedPart(makeMesh('fungus_soil_mound', makeLatheProfile(moundPts, lodSeg(20, 12), [1.08, 1.0, 1.02]), matSoil));
    animGroup.add(moundMesh);

    const mossCap = markNamedPart(makeMesh('fungus_moss_cap', makeSmoothBlob(L.rMound * 0.86, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 6), amp: 0.07, scaleX: 1.06, scaleY: 0.19, scaleZ: 1.0
    }), matMoss));
    mossCap.position.set(0, L.moundH * 0.80, 0);
    animGroup.add(mossCap);

    // 2. Asymmetric Mossy Fallen Log Stub (rear-left framing for back_34 & top_down)
    const logMesh = markNamedPart(makeMesh('fungus_fallen_log', makeTaperedTube(
        [[-0.42 * S, L.moundH * 0.95, -0.14 * S], [-0.28 * S, L.moundH * 1.10, -0.30 * S], [-0.04 * S, L.moundH * 0.98, -0.36 * S]],
        [0.092 * S, 0.084 * S, 0.070 * S],
        lodSeg(12, 8), lodSeg(10, 6)
    ), matBark));
    animGroup.add(logMesh);

    // 3. Non-overlapping Mossy Boulders & Elven Runestone Marker
    const boulderGeo = makeFaceted(makeSmoothBlob(0.115 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.08 }));
    const boulderPlacements = [
        ['boulder_front_r', 0.34 * S, L.moundH * 0.76, 0.24 * S, 0.95, 0.4],
        ['boulder_back_r', 0.36 * S, L.moundH * 0.74, -0.22 * S, 0.82, 1.8],
        ['boulder_front_l', -0.36 * S, L.moundH * 0.72, 0.18 * S, 0.78, -0.9]
    ];
    for (const [bName, bx, by, bz, bScale, bYaw] of boulderPlacements) {
        const rock = makeMesh(bName, boulderGeo, matStone);
        rock.position.set(bx, by, bz);
        rock.scale.setScalar(bScale);
        rock.rotation.set((rand() - 0.5) * 0.08, bYaw, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
    }
    boulderGeo.dispose();

    const runeStone = markNamedPart(makeMesh('fungus_rune_marker', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, 0.075 * S, 0.022 * S, 2, 2.35, 0.84)), matStone));
    runeStone.position.set(0.06 * S, L.moundH * 0.78 + 0.08 * S, 0.36 * S);
    runeStone.rotation.set(-0.10, 0.22, -0.05);
    animGroup.add(runeStone);
    mountSurfaceDecal('fungus_rune_face', runeStone, matRuneDecal, [0.095 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 4. Primary Hero & Companion Mushrooms (Always present across all presets)
    const heroRes = buildMushroom('hero_fungus', {
        baseX: -0.06 * S, baseZ: -0.02 * S,
        height: L.heroH, rCap: L.rHeroCap, capH: L.heroCapH,
        rStalkBase: 0.068 * S, rStalkTop: 0.044 * S,
        leanX: 0.07 * S, leanZ: 0.05 * S, midBowX: -0.05 * S, midBowZ: -0.03 * S,
        hasAnnulus: true, hasRadialGills: true, spotCount: 8, isNamed: true
    });

    buildMushroom('companion_fungus', {
        baseX: 0.20 * S, baseZ: 0.11 * S,
        height: L.compH, rCap: L.rCompCap, capH: L.compCapH,
        rStalkBase: 0.048 * S, rStalkTop: 0.032 * S,
        leanX: 0.09 * S, leanZ: 0.06 * S, midBowX: 0.04 * S, midBowZ: 0.02 * S,
        hasAnnulus: true, hasRadialGills: false, spotCount: 5, isNamed: true
    });

    // 5. Full Clump & Fairy Ring Satellite Mushrooms + Log Shelf Brackets
    if (clusterDensity === 'full_clump' || clusterDensity === 'fairy_ring') {
        buildMushroom('rear_fungus', {
            baseX: 0.16 * S, baseZ: -0.20 * S,
            height: L.subH * 1.08, rCap: L.rSubCap * 1.05, capH: L.subCapH * 1.05,
            rStalkBase: 0.038 * S, rStalkTop: 0.025 * S,
            leanX: 0.06 * S, leanZ: -0.07 * S, midBowX: 0.02 * S, midBowZ: -0.03 * S,
            hasAnnulus: false, hasRadialGills: false, spotCount: 4, isNamed: true
        });

        buildMushroom('sprout_left', {
            baseX: -0.22 * S, baseZ: 0.16 * S,
            height: L.subH * 0.78, rCap: L.rSubCap * 0.85, capH: L.subCapH * 0.90,
            rStalkBase: 0.032 * S, rStalkTop: 0.022 * S,
            leanX: -0.06 * S, leanZ: 0.05 * S, midBowX: -0.02 * S, midBowZ: 0.02 * S,
            hasAnnulus: false, hasRadialGills: false, spotCount: 3, isNamed: false
        });

        const shelfGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 7, amp: 0.09, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.05 });
        for (const [si, sx, sy, sz, syaw] of [
            [1, -0.34 * S, L.moundH * 1.24, -0.20 * S, -0.55],
            [2, -0.18 * S, L.moundH * 1.34, -0.32 * S, -0.15]
        ]) {
            const shelf = makeMesh(`log_shelf_fungus_${si}`, shelfGeo, matCapRim);
            shelf.position.set(sx, sy, sz);
            shelf.rotation.set(0.06, syaw, -0.08);
            animGroup.add(shelf);
        }
        shelfGeo.dispose();
    }

    if (clusterDensity === 'fairy_ring') {
        const ringSpots = [
            [-0.36 * S, -0.02 * S, -0.05 * S, 0.01 * S, 0.23 * S, 0.092 * capSpread * S],
            [-0.14 * S, 0.34 * S, -0.03 * S, 0.06 * S, 0.21 * S, 0.086 * capSpread * S],
            [0.36 * S, -0.02 * S, 0.06 * S, -0.01 * S, 0.25 * S, 0.098 * capSpread * S],
            [-0.02 * S, -0.24 * S, -0.02 * S, -0.05 * S, 0.26 * S, 0.095 * capSpread * S]
        ];
        for (let ri = 0; ri < ringSpots.length; ri++) {
            const [rx, rz, lx, lz, rh, rCapMini] = ringSpots[ri];
            buildMushroom(`fairy_ring_${ri + 1}`, {
                baseX: rx, baseZ: rz,
                height: rh, rCap: rCapMini, capH: rCapMini * 0.78,
                rStalkBase: 0.024 * S, rStalkTop: 0.016 * S,
                leanX: lx, leanZ: lz, midBowX: lx * 0.4, midBowZ: lz * 0.4,
                hasAnnulus: false, hasRadialGills: false, spotCount: 3, isNamed: false
            });
        }
    }

    // 6. Bioluminescent Spore Crystals, Fern Understory & Rooted Spore Tendrils
    if (hasSporeCrystals) {
        const crystalSpecs = [
            ['spore_crystal_1', -0.14 * S, 0.14 * S, 0.18 * S, 0.038 * S, 0.16, 0.3, -0.18],
            ['spore_crystal_2', -0.08 * S, 0.20 * S, 0.13 * S, 0.028 * S, -0.22, 1.1, 0.15],
            ['spore_crystal_3', 0.24 * S, -0.08 * S, 0.15 * S, 0.032 * S, 0.14, -0.8, 0.22],
            ['spore_crystal_4', -0.24 * S, -0.16 * S, 0.12 * S, 0.026 * S, -0.18, 2.2, -0.20]
        ];
        for (const [cName, cx, cz, cH, rC, rx, ry, rz] of crystalSpecs) {
            const cPts = [[0, 0], [rC * 0.92, cH * 0.12], [rC, cH * 0.68], [0, cH]];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cPts, 6)));
            const crystal = makeMesh(cName, cGeo, matCrystal, false);
            crystal.position.set(cx, L.moundH * 0.74, cz);
            crystal.rotation.set(rx, ry, rz);
            animGroup.add(crystal);
        }

        const tendrilSpecs = [
            ['spore_tendril_l', [-0.12 * S, L.moundH * 0.72, 0.06 * S], [-0.20 * S, L.moundH + 0.20 * S, 0.10 * S], [-0.15 * S, L.moundH + 0.34 * S, 0.08 * S]],
            ['spore_tendril_r', [0.06 * S, L.moundH * 0.72, -0.10 * S], [0.14 * S, L.moundH + 0.22 * S, -0.16 * S], [0.10 * S, L.moundH + 0.38 * S, -0.12 * S]]
        ];
        const bulbGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.06 });
        for (const [tName, t0, t1, t2] of tendrilSpecs) {
            const stem = makeMesh(tName, makeTaperedTube([t0, t1, t2], [0.011 * S, 0.007 * S, 0.005 * S], 10, 6), matCapRim, false);
            const bulb = makeMesh(`${tName}_bulb`, bulbGeo, matGlow, false);
            bulb.position.set(t2[0], t2[1], t2[2]);
            animGroup.add(stem, bulb);
        }
        bulbGeo.dispose();

        const fernPlacements = [
            ['fern_clump_1', -0.26 * S, 0.02 * S, 0.35],
            ['fern_clump_2', 0.28 * S, 0.04 * S, 1.95],
            ['fern_clump_3', 0.04 * S, -0.32 * S, 3.60]
        ];
        for (const [fName, fx, fz, fyaw] of fernPlacements) {
            const fern = makeGroundFoliageClump(fName, matFern, { blades: 5, width: 0.14 * S, height: 0.18 * S, tiltDeg: 34, shadow: false });
            fern.position.set(fx, L.moundH * 0.84, fz);
            fern.rotation.y = fyaw;
            animGroup.add(fern);
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH * 0.60, L.rMound * 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [heroRes.topPos[0], heroRes.topPos[1] + L.heroCapH * 0.92, heroRes.topPos[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_spore_emit', animGroup, [heroRes.topPos[0], heroRes.topPos[1] + L.heroCapH * 1.18, heroRes.topPos[2]], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([moundMesh, mossCap, logMesh], { name: 'col_fungus_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_fungus_cluster', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}