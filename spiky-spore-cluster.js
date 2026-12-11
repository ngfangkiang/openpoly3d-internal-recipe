// Asset: spiky_spore_cluster | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Vinyl-chibi bioluminescent spiky spore cluster on porous exoplanet basalt mound
export const meta = {
    id: 'spiky_spore_cluster',
    name: 'Spiky Spore Cluster',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_scatter', 'bioluminescent_night', 'hazard_flora'],
    sceneTags: ['spore', 'fungi', 'alien', 'spiky', 'bioluminescent', 'exoplanet', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'violet_xenon', options: ['violet_xenon', 'crimson_blight', 'emerald_mycelium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        podCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasSporeTendrils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Xenon Violet Cluster', values: { colorway: 'violet_xenon', accentColor: '', clusterSpread: 1.0, podCount: 5, hasSporeTendrils: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Spore Sprout', values: { colorway: 'violet_xenon', accentColor: '', clusterSpread: 0.78, podCount: 3, hasSporeTendrils: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Overgrown Bloom', values: { colorway: 'emerald_mycelium', accentColor: '', clusterSpread: 1.22, podCount: 7, hasSporeTendrils: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Nocturnal Bio-Glow', values: { colorway: 'violet_xenon', accentColor: '#00E5FF', clusterSpread: 1.0, podCount: 6, hasSporeTendrils: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Blight Mound', values: { colorway: 'crimson_blight', accentColor: '#FF9E2C', clusterSpread: 1.12, podCount: 4, hasSporeTendrils: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['bioluminescent_crystal_spire', 'alien_fungal_canopy_tree', 'exoplanet_gas_vent_rock', 'xenolith_moss_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeImplicitBlob,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['violet_xenon', 'crimson_blight', 'emerald_mycelium'], 'violet_xenon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterSpread = clamp(options.clusterSpread, 0.75, 1.25, 1.0);
    const podCount = clampInt(options.podCount, 3, 7, 5);
    const hasSporeTendrils = options.hasSporeTendrils !== undefined ? Boolean(options.hasSporeTendrils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterSpread, podCount, hasSporeTendrils, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        violet_xenon: {
            bulb: '#6E3FA8', stalk: '#4C2B73', spike: '#E8D9C0',
            moss: '#3A6B5C', rock: '#484D5B', glow: '#00E5FF'
        },
        crimson_blight: {
            bulb: '#B8334A', stalk: '#732234', spike: '#EFE0C4',
            moss: '#63533C', rock: '#4E464A', glow: '#FF9E2C'
        },
        emerald_mycelium: {
            bulb: '#2F8F6B', stalk: '#1E5C49', spike: '#E5E8C8',
            moss: '#4E7D3E', rock: '#455254', glow: '#7CFF5B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.violet_xenon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBase = 0.56 * clusterSpread * S;
    const baseH = 0.24 * S;
    const heroStalkH = 0.44 * S;
    const rHeroBulb = 0.23 * S;
    const heroBulbH = 0.36 * S;
    const heroLeanX = 0.055 * S;
    const heroLeanZ = 0.035 * S;
    const heroTopY = baseH + heroStalkH + heroBulbH - 0.06 * S;

    const L = strictLayout({
        S, clusterSpread, podCount, hasSporeTendrils,
        rBase, baseH, heroStalkH, rHeroBulb, heroBulbH,
        heroLeanX, heroLeanZ, heroTopY,
        rSpikeBase: 0.038 * S, spikeLen: 0.14 * S
    });

    const matRock = makeMat('mat_spore_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.42
    });
    const matMoss = makeMat('mat_spore_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.48
    });
    const matStalk = makeMat('mat_spore_stalk', 'organic_skin', {
        color: pal.stalk, roughness: 0.56, metalness: 0.03,
        microKind: 'bark', aoMode: 'warm', aoBottom: 0.52
    });
    const matBulb = makeMat('mat_spore_bulb', 'organic_skin', {
        color: pal.bulb, roughness: 0.44, metalness: 0.05,
        microKind: 'hide_wrinkle', aoMode: 'warm', aoBottom: 0.54
    });
    const matSpike = makeMat('mat_spore_spike', 'secondary_trim', {
        color: pal.spike, roughness: 0.28, metalness: 0.14, hdrMetalness: 0.34,
        microKind: 'horn_bone', aoMode: 'warm', aoBottom: 0.62
    });
    const matGlow = makeMat('mat_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.violet_xenon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spore_rock) matByName.mat_spore_rock.color.set(p.rock);
        if (matByName.mat_spore_moss) matByName.mat_spore_moss.color.set(p.moss);
        if (matByName.mat_spore_stalk) matByName.mat_spore_stalk.color.set(p.stalk);
        if (matByName.mat_spore_bulb) matByName.mat_spore_bulb.color.set(p.bulb);
        if (matByName.mat_spore_spike) matByName.mat_spore_spike.color.set(p.spike);
        if (matByName.mat_spore_glow) {
            matByName.mat_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_spore_glow, g, 0.28);
            setNightEmissive(matByName.mat_spore_glow, g, 1.55);
        }
    });

    // 1. Porous Exoplanet Basalt Mound (Implicit Blob + Chiseled Flanking Stones)
    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.11 * S, 0], r: [L.rBase * 0.88, L.baseH * 0.68, L.rBase * 0.84] },
        { op: 'add', pos: [L.rBase * 0.34, 0.09 * S, L.rBase * 0.22], r: [L.rBase * 0.52, L.baseH * 0.54, L.rBase * 0.48] },
        { op: 'add', pos: [-L.rBase * 0.36, 0.10 * S, -L.rBase * 0.20], r: [L.rBase * 0.54, L.baseH * 0.58, L.rBase * 0.50] },
        { op: 'add', pos: [-L.rBase * 0.22, 0.08 * S, L.rBase * 0.34], r: [L.rBase * 0.44, L.baseH * 0.48, L.rBase * 0.42] },
        { op: 'sub', pos: [L.rBase * 0.48, 0.18 * S, -L.rBase * 0.34], r: 0.14 * S },
        { op: 'sub', pos: [-L.rBase * 0.46, 0.17 * S, L.rBase * 0.30], r: 0.12 * S }
    ], { resolution: lodSeg(18, 12), blend: 0.11 * S, noiseAmp: 0.022 * S, noiseFreq: 3.4, creaseAO: 0.42 });
    moundGeo.computeBoundingBox();
    const moundMinY = moundGeo.boundingBox ? moundGeo.boundingBox.min.y : 0;
    moundGeo.translate(0, -moundMinY, 0);
    const baseMound = markNamedPart(makeMesh('spore_basalt_mound', bakeConvexEdgeHighlight(moundGeo, 0.10), matRock));
    animGroup.add(baseMound);

    const rockAngles = [0.42, 1.95, 3.65, 5.15];
    for (let i = 0; i < rockAngles.length; i++) {
        const ang = rockAngles[i] + (rand() - 0.5) * 0.18;
        const rStone = (0.11 + (i % 2) * 0.035) * S;
        const dist = L.rBase * (0.76 + (i % 2) * 0.08);
        const stoneRaw = makeSmoothBlob(rStone, {
            wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.14, freq: 2.2,
            scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 31 + i * 17
        });
        const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(stoneRaw, true), 0.14);
        stoneGeo.computeBoundingBox();
        const sMinY = stoneGeo.boundingBox ? stoneGeo.boundingBox.min.y : -rStone * 0.7;
        stoneGeo.translate(0, -sMinY + 0.004 * S, 0);
        const stone = makeMesh(`basalt_flank_rock_${i + 1}`, stoneGeo, matRock);
        stone.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
        stone.rotation.y = ang + 0.6;
        animGroup.add(stone);
    }

    // Mycelium cushion pads bridging stone mound to fungal stalks
    const mossPads = [
        [0, L.baseH * 0.74, 0, 0.30 * L.clusterSpread * S, 0.48],
        [0.18 * L.clusterSpread * S, L.baseH * 0.66, 0.14 * L.clusterSpread * S, 0.21 * L.clusterSpread * S, 0.44],
        [-0.20 * L.clusterSpread * S, L.baseH * 0.68, -0.12 * L.clusterSpread * S, 0.22 * L.clusterSpread * S, 0.46]
    ];
    for (let i = 0; i < mossPads.length; i++) {
        const [mx, my, mz, mr, msy] = mossPads[i];
        const padGeo = makeSmoothBlob(mr, {
            wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.10, freq: 2.6,
            scaleX: 1.18, scaleY: msy, scaleZ: 1.12, seed: 80 + i * 19
        });
        const pad = makeMesh(`mycelium_cushion_${i + 1}`, padGeo, matMoss);
        pad.position.set(mx, my, mz);
        animGroup.add(pad);
    }

    // Asymmetric side shelf-fungi stepping up the -X/+Z basalt edge
    for (let sf = 0; sf < 3; sf++) {
        const shelfR = (0.12 - sf * 0.022) * S;
        const shelfGeo = makeSmoothBlob(shelfR, {
            wSeg: lodSeg(10, 6), hSeg: lodSeg(6, 5), amp: 0.08,
            scaleX: 1.35, scaleY: 0.28, scaleZ: 0.95, seed: 120 + sf * 7
        });
        const shelf = makeMesh(`shelf_fungus_${sf + 1}`, shelfGeo, matBulb);
        shelf.position.set(-L.rBase * (0.58 - sf * 0.05), L.baseH * (0.34 + sf * 0.20), L.rBase * (0.28 - sf * 0.06));
        shelf.rotation.set(0.08, -0.5 + sf * 0.22, 0.12);
        animGroup.add(shelf);
    }

    // Helper closure inside buildAsset to build a spiky spore pod (hero or satellite)
    const buildSporePod = (prefix, basePos, tipPos, rStalkBot, rStalkTop, rBulb, bulbH, spikeRings, isHero) => {
        const midX = (basePos[0] + tipPos[0]) * 0.5 + (tipPos[0] - basePos[0]) * 0.14;
        const midY = (basePos[1] + tipPos[1]) * 0.52;
        const midZ = (basePos[2] + tipPos[2]) * 0.5 + (tipPos[2] - basePos[2]) * 0.14;
        const stalkPts = [
            [basePos[0], basePos[1] - 0.04 * S, basePos[2]],
            [midX, midY, midZ],
            [tipPos[0], tipPos[1] + 0.03 * S, tipPos[2]]
        ];
        const stalkGeo = makeTaperedTube(stalkPts, [rStalkBot * 1.32, rStalkBot * 0.86, rStalkTop], lodSeg(9, 6), lodSeg(10, 8), { capEnds: true });
        const stalkMesh = makeMesh(`${prefix}_stalk`, stalkGeo, matStalk);
        if (isHero) markNamedPart(stalkMesh);
        animGroup.add(stalkMesh);

        // Compute bulb orientation from upper stalk tangent
        const dir = new THREE.Vector3(tipPos[0] - midX, tipPos[1] - midY, tipPos[2] - midZ).normalize();
        const bulbQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

        const podGroup = new THREE.Group();
        podGroup.name = `${prefix}_head_grp`;
        podGroup.position.set(tipPos[0], tipPos[1], tipPos[2]);
        podGroup.quaternion.copy(bulbQuat);
        animGroup.add(podGroup);

        // Watertight bulbous spore head with recessed crown aperture
        const bulbPairs = [
            [0, -0.02 * bulbH],
            [rStalkTop * 0.98, 0.0],
            [rBulb * 0.86, 0.22 * bulbH],
            [rBulb * 1.04, 0.48 * bulbH],
            [rBulb * 0.94, 0.74 * bulbH],
            [rBulb * 0.62, 0.94 * bulbH],
            [rBulb * 0.44, 1.0 * bulbH],
            [rBulb * 0.30, 0.84 * bulbH],
            [0, 0.78 * bulbH]
        ];
        const bulbGeo = makeLatheProfile(bulbPairs, lodSeg(isHero ? 16 : 12, 10), null, 45);
        const bulbMesh = makeMesh(`${prefix}_bulb`, bulbGeo, matBulb);
        if (isHero) markNamedPart(bulbMesh);
        podGroup.add(bulbMesh);

        // Glowing bioluminescent spore core seated inside the crown crater
        const rCore = rBulb * 0.34;
        const coreGeo = makeSmoothBlob(rCore, {
            wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.08,
            scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0, seed: isHero ? 7 : 23
        });
        const coreMesh = makeMesh(`${prefix}_glow_core`, coreGeo, matGlow, false);
        coreMesh.position.set(0, bulbH * 0.84, 0);
        if (isHero) markNamedPart(coreMesh);
        podGroup.add(coreMesh);

        // Sculpted curved chitin spikes embedded cleanly into the bulb wall
        let spikeIdx = 0;
        for (let r = 0; r < spikeRings.length; r++) {
            const ring = spikeRings[r];
            const ringY = bulbH * ring.yFrac;
            const ringR = rBulb * ring.rFrac;
            for (let k = 0; k < ring.count; k++) {
                spikeIdx++;
                const a = ring.phase + (k / ring.count) * Math.PI * 2 + (rand() - 0.5) * 0.14;
                const ca = Math.cos(a), sa = Math.sin(a);
                const sLen = ring.len;
                const rSp = ring.rBase;
                const p0 = [ca * (ringR - 0.024 * S), ringY, sa * (ringR - 0.024 * S)];
                const p1 = [ca * (ringR + sLen * 0.52), ringY + sLen * (ring.upBias * 0.55), sa * (ringR + sLen * 0.52)];
                const p2 = [ca * (ringR + sLen), ringY + sLen * ring.upBias, sa * (ringR + sLen)];
                const spGeo = makeTaperedTube([p0, p1, p2], [rSp, rSp * 0.52, rSp * 0.14], lodSeg(5, 4), lodSeg(6, 5), { capEnds: true });
                const spMesh = makeMesh(`${prefix}_spike_${spikeIdx}`, spGeo, matSpike);
                podGroup.add(spMesh);
            }
        }

        // Chunky gill ribs around the hero bulb collar for strong secondary silhouette
        if (isHero) {
            const ribCount = 6;
            for (let g = 0; g < ribCount; g++) {
                const ga = (g / ribCount) * Math.PI * 2 + 0.25;
                const ca = Math.cos(ga), sa = Math.sin(ga);
                const ribPts = [
                    [ca * (rStalkTop * 0.78), -0.04 * S, sa * (rStalkTop * 0.78)],
                    [ca * (rBulb * 0.88), bulbH * 0.16, sa * (rBulb * 0.88)],
                    [ca * (rBulb * 0.96), bulbH * 0.36, sa * (rBulb * 0.96)]
                ];
                const ribGeo = makeTaperedTube(ribPts, [0.024 * S, 0.028 * S, 0.014 * S], 5, 6, { capEnds: true });
                const ribMesh = makeMesh(`hero_collar_rib_${g + 1}`, ribGeo, matStalk);
                podGroup.add(ribMesh);
            }
        }
    };

    // 2. Hero Central Spiky Spore Pod (Asymmetric Lean)
    buildSporePod(
        'hero_spore',
        [0.01 * S, L.baseH * 0.82, 0.01 * S],
        [L.heroLeanX, L.baseH + L.heroStalkH, L.heroLeanZ],
        0.095 * S, 0.072 * S, L.rHeroBulb, L.heroBulbH,
        [
            { count: 7, yFrac: 0.44, rFrac: 0.98, len: L.spikeLen * 1.18, rBase: L.rSpikeBase * 1.05, upBias: 0.24, phase: 0.18 },
            { count: 5, yFrac: 0.76, rFrac: 0.82, len: L.spikeLen * 0.92, rBase: L.rSpikeBase * 0.85, upBias: 0.62, phase: 0.64 }
        ],
        true
    );

    // 3. Satellite Spiky Spore Pods (podCount: 3..7, non-overlapping footprints inside mound)
    for (let i = 0; i < L.podCount; i++) {
        const ang = (i / L.podCount) * Math.PI * 2 + 0.52 + (rand() - 0.5) * 0.18;
        const sizeRatio = 0.52 + ((i * 37) % 10) * 0.026;
        const baseDist = L.rBase * (0.34 + (i % 2) * 0.12);
        const leanDist = baseDist + (0.14 + (i % 3) * 0.045) * L.clusterSpread * S;
        const podStalkH = (0.20 + sizeRatio * 0.24) * S;
        const rPodBulb = L.rHeroBulb * (0.48 + sizeRatio * 0.26);
        const podBulbH = L.heroBulbH * (0.50 + sizeRatio * 0.26);
        const podBase = [Math.cos(ang) * baseDist, L.baseH * 0.72, Math.sin(ang) * baseDist];
        const podTip = [Math.cos(ang) * leanDist, L.baseH * 0.78 + podStalkH, Math.sin(ang) * leanDist];

        buildSporePod(
            `sat_spore_${i + 1}`,
            podBase, podTip,
            0.052 * sizeRatio * S + 0.022 * S,
            0.038 * sizeRatio * S + 0.018 * S,
            rPodBulb, podBulbH,
            [
                { count: 5, yFrac: 0.54, rFrac: 0.94, len: L.spikeLen * (0.62 + sizeRatio * 0.24), rBase: L.rSpikeBase * 0.72, upBias: 0.36, phase: i * 0.9 }
            ],
            false
        );
    }

    // 4. Creeping Mycelium Root Veins across Basalt Mound (Always-On Surface Detail)
    for (let r = 0; r < 4; r++) {
        const ra = r * (Math.PI * 0.5) + 0.82;
        const rootPts = [
            [Math.cos(ra) * 0.10 * S, L.baseH * 0.88, Math.sin(ra) * 0.10 * S],
            [Math.cos(ra + 0.16) * L.rBase * 0.46, L.baseH * 0.58, Math.sin(ra + 0.16) * L.rBase * 0.46],
            [Math.cos(ra - 0.08) * L.rBase * 0.78, L.baseH * 0.18, Math.sin(ra - 0.08) * L.rBase * 0.78]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.034 * S, 0.024 * S, 0.012 * S], 7, 6, { capEnds: true });
        animGroup.add(makeMesh(`mycelium_root_vein_${r + 1}`, rootGeo, matStalk));
    }

    // 5. Optional Bioluminescent Curling Tendrils & Floating Spore Motes (hasSporeTendrils)
    if (L.hasSporeTendrils) {
        const tendrilAngles = [0.95, 2.85, 4.72];
        for (let t = 0; t < tendrilAngles.length; t++) {
            const ta = tendrilAngles[t];
            const rStart = L.rBase * 0.36;
            const rOut = L.rBase * (0.62 + (t % 2) * 0.12);
            const hTop = L.baseH + (0.48 + t * 0.09) * S;
            const tPts = [
                [Math.cos(ta) * rStart, L.baseH * 0.62, Math.sin(ta) * rStart],
                [Math.cos(ta + 0.28) * rOut, L.baseH + 0.24 * S, Math.sin(ta + 0.28) * rOut],
                [Math.cos(ta + 0.62) * (rOut * 0.86), hTop, Math.sin(ta + 0.62) * (rOut * 0.86)],
                [Math.cos(ta + 0.92) * (rOut * 0.68), hTop - 0.06 * S, Math.sin(ta + 0.92) * (rOut * 0.68)]
            ];
            const tGeo = makeTaperedTube(tPts, [0.026 * S, 0.018 * S, 0.013 * S, 0.008 * S], lodSeg(10, 7), 6, { capEnds: true });
            const tMesh = makeMesh(`spore_tendril_${t + 1}`, tGeo, matStalk);
            if (t === 0) markNamedPart(tMesh);
            animGroup.add(tMesh);

            const tipBulb = makeMesh(
                `spore_tendril_tip_${t + 1}`,
                makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 200 + t * 11 }),
                matGlow,
                false
            );
            tipBulb.position.set(tPts[3][0], tPts[3][1], tPts[3][2]);
            animGroup.add(tipBulb);
        }

        const moteGeo = makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 5, amp: 0.06, seed: 301 });
        const moteOffsets = [
            [0.06, 0.14, 0.04],
            [-0.12, 0.22, -0.05],
            [0.14, 0.28, -0.08],
            [-0.05, 0.34, 0.11],
            [0.02, 0.40, -0.02]
        ];
        for (let m = 0; m < moteOffsets.length; m++) {
            const [ox, oy, oz] = moteOffsets[m];
            const mote = makeMesh(`floating_spore_mote_${m + 1}`, moteGeo, matGlow, false);
            mote.position.set(L.heroLeanX + ox * S, L.heroTopY + oy * S, L.heroLeanZ + oz * S);
            mote.userData.allowFloat = true;
            animGroup.add(mote);
        }
        moteGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.heroLeanX, L.heroTopY + 0.06 * S, L.heroLeanZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(baseMound, { name: 'col_spore_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_spore_cluster', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}