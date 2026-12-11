// Asset: bamboo_grove_stalks | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi bamboo grove diorama with curved multi-node culms, layered cloud-puff foliage, mossy plinth, and optional stone lantern.

export const meta = {
    id: 'bamboo_grove_stalks',
    name: 'Bamboo Grove Stalks',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['bamboo', 'grove', 'stalks', 'forest', 'nature', 'east_asian', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'jade_spring', options: ['jade_spring', 'golden_autumn', 'misty_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stalkHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.2, max: 6.0, step: 0.4 },
        stalkCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasStoneLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jade Bamboo Grove', values: { season: 'jade_spring', accentColor: '', stalkHeight: 4.6, stalkCount: 7, hasStoneLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Clump', values: { season: 'jade_spring', accentColor: '', stalkHeight: 3.2, stalkCount: 5, hasStoneLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Towering Emerald Thicket', values: { season: 'misty_emerald', accentColor: '', stalkHeight: 6.0, stalkCount: 9, hasStoneLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Dusk Grove', values: { season: 'misty_emerald', accentColor: '#FF9E2C', stalkHeight: 5.0, stalkCount: 7, hasStoneLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Autumn Stalks', values: { season: 'golden_autumn', accentColor: '#FFB347', stalkHeight: 4.2, stalkCount: 9, hasStoneLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_torii_shrine_gate', 'koi_garden_stone_bridge', 'japanese_bamboo_water_fountain', 'stylized_cherry_blossom_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeBeveledExtrude, makeFlaredRoof,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['jade_spring', 'golden_autumn', 'misty_emerald'], 'jade_spring');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stalkHeight = clamp(options.stalkHeight, 3.2, 6.0, 4.6);
    const stalkCount = clampInt(options.stalkCount, 5, 9, 7);
    const hasStoneLantern = options.hasStoneLantern !== undefined ? Boolean(options.hasStoneLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, stalkHeight, stalkCount, hasStoneLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        jade_spring: {
            stalk: '#5FA848', node: '#B8D47C', foliage: '#3D8C40', foliageTip: '#76C252',
            moss: '#4F9A3E', soil: '#6B4E37', stone: '#7C858E', glow: '#FF9E2C', plaque: '#7D5430'
        },
        golden_autumn: {
            stalk: '#A49B3E', node: '#DEC97A', foliage: '#C98A32', foliageTip: '#E5B94C',
            moss: '#7E8E3B', soil: '#6D4A32', stone: '#86837C', glow: '#FFB347', plaque: '#6E4526'
        },
        misty_emerald: {
            stalk: '#3D7D5C', node: '#8DB89B', foliage: '#29634A', foliageTip: '#539E76',
            moss: '#3A7A53', soil: '#56453A', stone: '#6D7A84', glow: '#FF9E2C', plaque: '#5B402A'
        }
    };
    const pal = PALETTES[season] || PALETTES.jade_spring;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stalkHeight: stalkHeight * S,
        stalkCount,
        hasStoneLantern,
        rPlinth: 1.48 * S,
        plinthH: 0.24 * S,
        mossTopY: 0.29 * S,
        rStalkBase: 0.072 * S,
        rStalkTip: 0.032 * S,
        lanternX: -0.72 * S,
        lanternZ: 0.54 * S
    });

    const matStalk = makeMat('mat_bamboo_stalk', 'wood_natural', {
        color: pal.stalk, roughness: 0.42, metalness: 0.04,
        clearcoat: 0.18, clearcoatRoughness: 0.34, microKind: 'wood',
        aoMode: 'warm', aoBottom: 0.56
    });
    const matNode = makeMat('mat_bamboo_node', 'secondary_trim', {
        color: pal.node, roughness: 0.56, metalness: 0.02, microKind: 'bark'
    });
    const matFoliage = makeMat('mat_bamboo_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.62, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.50
    });
    const matFoliageTip = makeMat('mat_bamboo_foliage_tip', 'cloth_accent', {
        color: pal.foliageTip, roughness: 0.54, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.58
    });
    const matSoil = makeMat('mat_grove_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.0, microKind: 'stone'
    });
    const matMoss = makeMat('mat_grove_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.0, aoMode: 'warm', aoBottom: 0.58
    });
    const matStone = makeMat('mat_grove_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBronze = makeMat('mat_grove_bronze', 'metal_hardware', {
        color: '#8C6E3B', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPlaqueWood = makeMat('mat_grove_plaque_wood', 'wood_natural', {
        color: pal.plaque, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matDewGlass = makeMat('mat_grove_dew_glaze', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false
    });
    const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 42, baseColor: pal.foliage, tipColor: pal.foliageTip
    });
    const matFern = makeMat('mat_grove_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35,
        roughness: 0.72, metalness: 0.0, side: THREE.DoubleSide,
        aoMode: 'warm', aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.jade_spring;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bamboo_stalk) matByName.mat_bamboo_stalk.color.set(p.stalk);
        if (matByName.mat_bamboo_node) matByName.mat_bamboo_node.color.set(p.node);
        if (matByName.mat_bamboo_foliage) matByName.mat_bamboo_foliage.color.set(p.foliage);
        if (matByName.mat_bamboo_foliage_tip) matByName.mat_bamboo_foliage_tip.color.set(p.foliageTip);
        if (matByName.mat_grove_moss) matByName.mat_grove_moss.color.set(p.moss);
        if (matByName.mat_grove_soil) matByName.mat_grove_soil.color.set(p.soil);
        if (matByName.mat_grove_stone) matByName.mat_grove_stone.color.set(p.stone);
        if (matByName.mat_grove_plaque_wood) matByName.mat_grove_plaque_wood.color.set(p.plaque);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Earth Plinth & Moss Mound
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.96, L.plinthH * 0.88],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(18, 12), [1.06, 1.0, 0.96]);
    const plinthMesh = markNamedPart(makeMesh('grove_earth_plinth', plinthGeo, matSoil));
    animGroup.add(plinthMesh);

    const mossCapGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.89, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.86, L.plinthH + 0.03 * S],
        [L.rPlinth * 0.52, L.mossTopY + 0.03 * S],
        [0, L.mossTopY + 0.05 * S]
    ], lodSeg(18, 12), [1.04, 1.0, 0.94]);
    const mossCap = markNamedPart(makeMesh('grove_moss_cap', mossCapGeo, matMoss));
    animGroup.add(mossCap);

    // Asymmetric rear-left mossy granite boulders + front stepping stones
    const boulderGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], r: 0.34 * S },
        { op: 'add', pos: [0.24 * S, 0.09 * S, 0.12 * S], r: 0.24 * S },
        { op: 'add', pos: [-0.20 * S, 0.10 * S, -0.10 * S], r: 0.22 * S }
    ], { resolution: 16, blend: 0.12 * S, noiseAmp: 0.022 * S, seed: 17 });
    const boulderMain = markNamedPart(makeMesh('grove_moss_boulder', boulderGeo, matStone));
    boulderMain.position.set(-0.66 * S, L.plinthH - 0.04 * S, -0.58 * S);
    boulderMain.rotation.y = 0.42;
    animGroup.add(boulderMain);

    const stepStoneGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 7, amp: 0.09, scaleX: 1.25, scaleY: 0.32, scaleZ: 0.98, seed: 23 });
    for (const [si, sx, sz, sc, ry] of [
        [1, 0.06 * S, 0.92 * S, 1.05, 0.18],
        [2, -0.22 * S, 0.56 * S, 0.86, -0.34],
        [3, 0.42 * S, 0.72 * S, 0.78, 0.52]
    ]) {
        const st = makeMesh(`grove_step_stone_${si}`, stepStoneGeo, matStone);
        st.position.set(sx, L.mossTopY - 0.01 * S, sz);
        st.scale.setScalar(sc);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    // Small glossy rainwater basin nestled near boulder
    const puddleGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.26 * S, 0.02 * S],
        [0, 0.024 * S]
    ], lodSeg(12, 8), [1.18, 1.0, 0.88]);
    const puddleMesh = makeMesh('grove_dew_puddle', puddleGeo, matDewGlass, false);
    puddleMesh.position.set(-0.18 * S, L.mossTopY + 0.012 * S, -0.68 * S);
    animGroup.add(puddleMesh);

    // 2. Hero Bamboo Stalks (Curved Culms + Sculpted Node Collars + Cloud-Puff Canopies)
    const STALK_SLOTS = [
        { x: 0.04, z: -0.04, hMul: 1.00, rMul: 1.12, leanX: 0.16, leanZ: 0.10, hero: true },
        { x: 0.42, z: -0.18, hMul: 0.91, rMul: 1.00, leanX: 0.28, leanZ: -0.12 },
        { x: -0.36, z: -0.22, hMul: 0.86, rMul: 0.96, leanX: -0.26, leanZ: -0.10 },
        { x: 0.26, z: 0.28, hMul: 0.78, rMul: 0.90, leanX: 0.22, leanZ: 0.24 },
        { x: -0.18, z: 0.22, hMul: 0.72, rMul: 0.86, leanX: -0.20, leanZ: 0.22 },
        { x: 0.68, z: 0.08, hMul: 0.82, rMul: 0.88, leanX: 0.34, leanZ: 0.14 },
        { x: -0.06, z: -0.46, hMul: 0.94, rMul: 0.98, leanX: -0.10, leanZ: -0.28 },
        { x: 0.56, z: -0.50, hMul: 0.76, rMul: 0.84, leanX: 0.30, leanZ: -0.26 },
        { x: -0.58, z: 0.04, hMul: 0.68, rMul: 0.82, leanX: -0.32, leanZ: 0.12 }
    ];

    const nodeRingGeo = makeLatheProfile([
        [0, -0.022 * S],
        [0.92, -0.022 * S],
        [1.20, -0.008 * S],
        [1.14, 0.002 * S],
        [1.22, 0.011 * S],
        [0.92, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(10, 8));

    const puffGeoA = makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.48, scaleY: 0.46, scaleZ: 1.24, seed: 31 });
    const puffGeoB = makeSmoothBlob(0.28 * S, { wSeg: 9, hSeg: 7, amp: 0.15, scaleX: 1.38, scaleY: 0.48, scaleZ: 1.18, seed: 57 });

    const leafBladeGeo = makeBeveledExtrude([
        [0, 0],
        [0.055 * S, 0.08 * S],
        [0.042 * S, 0.24 * S],
        [0, 0.38 * S],
        [-0.042 * S, 0.24 * S],
        [-0.055 * S, 0.08 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S });

    const stalkBaseY = L.plinthH - 0.03 * S;
    const upVec = new THREE.Vector3(0, 1, 0);
    const tmpDir = new THREE.Vector3();
    const tmpQuat = new THREE.Quaternion();

    for (let i = 0; i < L.stalkCount; i++) {
        const slot = STALK_SLOTS[i];
        const bx = slot.x * S;
        const bz = slot.z * S;
        const h = L.stalkHeight * slot.hMul;
        const rBase = L.rStalkBase * slot.rMul;
        const rTip = L.rStalkTip * slot.rMul;
        const lx = (slot.leanX + (rand() - 0.5) * 0.06) * S;
        const lz = (slot.leanZ + (rand() - 0.5) * 0.06) * S;

        const pts = [];
        const radii = [];
        const segCount = 6;
        for (let k = 0; k <= segCount; k++) {
            const u = k / segCount;
            const bend = u * u;
            const px = bx + lx * bend;
            const py = stalkBaseY + h * u;
            const pz = bz + lz * bend;
            pts.push([px, py, pz]);
            const flare = k === 0 ? 1.26 : 1.0;
            radii.push((rBase + (rTip - rBase) * u) * flare);
        }

        const culmGeo = makeTaperedTube(pts, radii, lodSeg(14, 10), lodSeg(8, 6), { capEnds: true });
        const culmMesh = makeMesh(`bamboo_stalk_${i + 1}`, culmGeo, matStalk);
        if (slot.hero) markNamedPart(culmMesh);
        animGroup.add(culmMesh);

        // Bamboo node rings along each culm
        const nodeCount = h > 4.2 * S ? 5 : 4;
        for (let n = 1; n <= nodeCount; n++) {
            const u = (n / (nodeCount + 0.55));
            const bend = u * u;
            const nx = bx + lx * bend;
            const ny = stalkBaseY + h * u;
            const nz = bz + lz * bend;
            const rAtU = rBase + (rTip - rBase) * u;
            tmpDir.set(2 * lx * u, h, 2 * lz * u).normalize();
            tmpQuat.setFromUnitVectors(upVec, tmpDir);

            const ring = makeMesh(`bamboo_node_${i + 1}_${n}`, nodeRingGeo, matNode);
            ring.position.set(nx, ny, nz);
            ring.quaternion.copy(tmpQuat);
            ring.scale.set(rAtU, 1.0, rAtU);
            animGroup.add(ring);

            // Mid-height bamboo leaf sprays for visual richness
            if (n === nodeCount - 1 && i % 2 === 0) {
                const az = i * 1.45 + 0.6;
                for (let lf = 0; lf < 2; lf++) {
                    const la = az + (lf === 0 ? -0.35 : 0.35);
                    const leaf = makeMesh(`bamboo_mid_leaf_${i + 1}_${lf + 1}`, leafBladeGeo, lf === 0 ? matFoliage : matFoliageTip);
                    leaf.position.set(nx + Math.cos(la) * rAtU * 0.7, ny, nz + Math.sin(la) * rAtU * 0.7);
                    leaf.rotation.set(0.85 + lf * 0.18, la, (lf === 0 ? 0.25 : -0.25));
                    animGroup.add(leaf);
                }
            }
        }

        // Upper canopy branchlets + layered vinyl cloud-puff foliage
        const topPt = pts[pts.length - 1];
        const subU = 0.78;
        const subPt = [bx + lx * subU * subU, stalkBaseY + h * subU, bz + lz * subU * subU];
        const branchAz = i * 2.39996 + 0.35;
        const outDist = (0.34 + (i % 3) * 0.08) * S;

        if (slot.hero) {
            const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_top_pivot', animGroup, topPt, {
                role: 'foliage_sway',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-6, 6], z: [-6, 6] },
                idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
            }));
            const crownPuff = makeMesh('bamboo_hero_crown_puff', puffGeoA, matFoliage);
            crownPuff.position.set(0.06 * S, 0.10 * S, 0.04 * S);
            crownPuff.scale.set(1.22, 1.15, 1.18);
            const crownTip = makeMesh('bamboo_hero_crown_tip', puffGeoB, matFoliageTip);
            crownTip.position.set(-0.14 * S, 0.24 * S, -0.06 * S);
            crownTip.scale.set(0.95, 0.92, 0.95);
            canopyPivot.add(crownPuff, crownTip);
        } else {
            const tipEnd = [
                topPt[0] + Math.cos(branchAz) * outDist * 0.65,
                topPt[1] + 0.16 * S,
                topPt[2] + Math.sin(branchAz) * outDist * 0.65
            ];
            makeStrutBetween(`bamboo_twig_top_${i + 1}`, topPt, tipEnd, [0.022 * S, 0.014 * S], matStalk, { parent: animGroup, embed: 0.025 * S });
            const puffMain = makeMesh(`bamboo_canopy_top_${i + 1}`, puffGeoA, matFoliage);
            puffMain.position.set(tipEnd[0], tipEnd[1] + 0.06 * S, tipEnd[2]);
            puffMain.rotation.set((rand() - 0.5) * 0.12, branchAz, (rand() - 0.5) * 0.12);
            puffMain.scale.setScalar(0.86 + (i % 3) * 0.12);
            animGroup.add(puffMain);

            const subAz = branchAz + Math.PI * 0.85;
            const subEnd = [
                subPt[0] + Math.cos(subAz) * outDist,
                subPt[1] + 0.22 * S,
                subPt[2] + Math.sin(subAz) * outDist
            ];
            makeStrutBetween(`bamboo_twig_sub_${i + 1}`, subPt, subEnd, [0.020 * S, 0.012 * S], matStalk, { parent: animGroup, embed: 0.025 * S });
            const puffSub = makeMesh(`bamboo_canopy_sub_${i + 1}`, puffGeoB, i % 2 === 0 ? matFoliageTip : matFoliage);
            puffSub.position.set(subEnd[0], subEnd[1] + 0.04 * S, subEnd[2]);
            puffSub.rotation.set((rand() - 0.5) * 0.14, subAz, (rand() - 0.5) * 0.14);
            animGroup.add(puffSub);
        }
    }
    nodeRingGeo.dispose();
    puffGeoA.dispose();
    puffGeoB.dispose();
    leafBladeGeo.dispose();

    // 3. Young Bamboo Shoots, Cut Stump & Low Tied Bamboo Fence (Back-3/4 Detail)
    const shootGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.092 * S, 0.09 * S],
        [0.068 * S, 0.26 * S],
        [0.032 * S, 0.44 * S],
        [0, 0.54 * S]
    ], lodSeg(10, 8));
    for (const [si, sx, sz, sc, tilt] of [
        [1, 0.72 * S, 0.46 * S, 1.0, 0.08],
        [2, 0.86 * S, 0.28 * S, 0.72, -0.10],
        [3, -0.44 * S, -0.52 * S, 0.84, 0.06]
    ]) {
        const shoot = makeMesh(`bamboo_shoot_${si}`, shootGeo, si === 2 ? matFoliageTip : matNode);
        shoot.position.set(sx, L.mossTopY - 0.03 * S, sz);
        shoot.scale.setScalar(sc);
        shoot.rotation.set(tilt, si * 1.1, -tilt * 0.7);
        animGroup.add(shoot);
    }
    shootGeo.dispose();

    // Low 2-rail garden bamboo fence along rear-right arc
    const fencePosts = [
        [0.98 * S, -0.18 * S],
        [0.82 * S, -0.62 * S],
        [0.36 * S, -0.88 * S]
    ];
    const fenceH = 0.64 * S;
    const fencePostGeo = makeLatheProfile([
        [0, 0],
        [0.048 * S, 0],
        [0.044 * S, fenceH],
        [0, fenceH + 0.012 * S]
    ], lodSeg(8, 6));
    const twineGeo = makeLatheProfile([
        [0, -0.022 * S],
        [0.056 * S, -0.022 * S],
        [0.060 * S, 0],
        [0.056 * S, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(8, 6));
    for (let fi = 0; fi < fencePosts.length; fi++) {
        const [fx, fz] = fencePosts[fi];
        const fp = makeMesh(`grove_fence_post_${fi + 1}`, fencePostGeo, matStalk);
        fp.position.set(fx, L.plinthH - 0.03 * S, fz);
        animGroup.add(fp);
        for (const ryOff of [0.22 * S, 0.48 * S]) {
            const twine = makeMesh(`grove_fence_tie_${fi + 1}_${ryOff > 0.3 * S ? 'u' : 'l'}`, twineGeo, matBronze);
            twine.position.set(fx, L.plinthH + ryOff, fz);
            animGroup.add(twine);
        }
        if (fi < fencePosts.length - 1) {
            const [nx, nz] = fencePosts[fi + 1];
            for (const ryOff of [0.22 * S, 0.48 * S]) {
                makeStrutBetween(
                    `grove_fence_rail_${fi + 1}_${ryOff > 0.3 * S ? 'u' : 'l'}`,
                    [fx, L.plinthH + ryOff, fz],
                    [nx, L.plinthH + ryOff, nz],
                    0.028 * S,
                    matNode,
                    { parent: animGroup, embed: 0.025 * S }
                );
            }
        }
    }
    fencePostGeo.dispose();
    twineGeo.dispose();

    // Grounded understory fern clumps
    for (const [gi, gx, gz, sc] of [
        [1, -0.94 * S, -0.20 * S, 1.0],
        [2, 0.56 * S, 0.58 * S, 0.85],
        [3, -0.02 * S, -0.82 * S, 0.92]
    ]) {
        const clump = makeGroundFoliageClump(`grove_fern_clump_${gi}`, matFern, {
            blades: 6, width: 0.24 * S * sc, height: 0.34 * S * sc, tiltDeg: 28
        });
        clump.position.set(gx, L.mossTopY - 0.02 * S, gz);
        clump.rotation.y = gi * 1.3;
        animGroup.add(clump);
    }

    // 4. Wooden Garden Plaque with 512px East Asian Motif Decal
    const plaqueX = 0.72 * S;
    const plaqueZ = 0.62 * S;
    const plaqueBoard = markNamedPart(makeMesh(
        'grove_garden_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.30 * S, 0.06 * S, 0.015 * S, 2, 2.5)),
        matPlaqueWood
    ));
    plaqueBoard.position.set(plaqueX, L.mossTopY + 0.36 * S, plaqueZ);
    plaqueBoard.rotation.set(-0.14, -0.42, 0);
    animGroup.add(plaqueBoard);

    for (const sgn of [-1, 1]) {
        const dx = Math.cos(-0.42) * sgn * 0.14 * S;
        const dz = -Math.sin(-0.42) * sgn * 0.14 * S;
        makeStrutBetween(
            `grove_plaque_stake_${sgn > 0 ? 'l' : 'r'}`,
            [plaqueX + dx, L.plinthH - 0.02 * S, plaqueZ + dz],
            [plaqueX + dx, L.mossTopY + 0.34 * S, plaqueZ + dz],
            0.022 * S,
            matStalk,
            { parent: animGroup, embed: 0.025 * S }
        );
    }

    const motifMat = makeCanvasDecal('mat_grove_plaque_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.plaque, primaryColor: '#E6C26B', accentColor: pal.stalk
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('grove_plaque_emblem', plaqueBoard, motifMat, [0.24 * S, 0.24 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: plaqueBoard
    });

    // 5. Optional Hero Asymmetric Stone Garden Lantern (Toro)
    let lanternGroup = null;
    if (L.hasStoneLantern) {
        lanternGroup = markNamedPart(makeMesh(
            'stone_lantern_base',
            makeLatheProfile([
                [0, 0],
                [0.26 * S, 0],
                [0.24 * S, 0.09 * S],
                [0.14 * S, 0.16 * S],
                [0, 0.16 * S]
            ], lodSeg(10, 8)),
            matStone
        ));
        lanternGroup.position.set(L.lanternX, L.mossTopY - 0.03 * S, L.lanternZ);
        animGroup.add(lanternGroup);

        const postY = L.mossTopY + 0.12 * S;
        const lanternPost = makeMesh(
            'stone_lantern_post',
            makeRoundedBox(0.18 * S, 0.42 * S, 0.18 * S, 0.03 * S, 2, 2.5, 0.88),
            matStone
        );
        lanternPost.position.set(L.lanternX, postY + 0.21 * S, L.lanternZ);
        animGroup.add(lanternPost);

        const platformY = postY + 0.40 * S;
        const lanternPlatform = makeMesh(
            'stone_lantern_platform',
            makeLatheProfile([
                [0, 0],
                [0.13 * S, 0],
                [0.25 * S, 0.09 * S],
                [0.23 * S, 0.13 * S],
                [0, 0.13 * S]
            ], lodSeg(10, 8)),
            matStone
        );
        lanternPlatform.position.set(L.lanternX, platformY, L.lanternZ);
        animGroup.add(lanternPlatform);

        const chamberY = platformY + 0.12 * S;
        const chamberH = 0.26 * S;
        const glowCore = markNamedPart(makeMesh(
            'stone_lantern_glow_core',
            makeRoundedBox(0.22 * S, chamberH, 0.22 * S, 0.025 * S, 1, 2.5),
            matLanternGlow,
            false
        ));
        glowCore.position.set(L.lanternX, chamberY + chamberH * 0.5, L.lanternZ);
        animGroup.add(glowCore);

        const mullionGeo = makeRoundedBox(0.055 * S, chamberH + 0.04 * S, 0.055 * S, 0.012 * S, 1, 2.6);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const m = makeMesh(`lantern_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matStone);
                m.position.set(L.lanternX + sx * 0.12 * S, chamberY + chamberH * 0.5, L.lanternZ + sz * 0.12 * S);
                animGroup.add(m);
            }
        }
        mullionGeo.dispose();

        const capY = chamberY + chamberH - 0.01 * S;
        const lanternRoof = markNamedPart(makeMesh(
            'stone_lantern_roof',
            makeFlaredRoof(0.56 * S, 0.22 * S, 0.56 * S, 0.055 * S, 0.045 * S, { ridgeAxis: 'x' }),
            matStone
        ));
        lanternRoof.position.set(L.lanternX, capY, L.lanternZ);
        animGroup.add(lanternRoof);

        const finial = makeMesh(
            'stone_lantern_finial',
            makeLatheProfile([
                [0, 0],
                [0.07 * S, 0],
                [0.055 * S, 0.04 * S],
                [0.082 * S, 0.08 * S],
                [0.036 * S, 0.14 * S],
                [0, 0.18 * S]
            ], lodSeg(10, 8)),
            matBronze
        );
        finial.position.set(L.lanternX, capY + 0.21 * S, L.lanternZ);
        animGroup.add(finial);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0.06 * S, L.mossTopY + 0.04 * S, L.rPlinth * 0.72], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0.08 * S, L.stalkHeight * 0.96, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(plinthMesh, { name: 'col_grove_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_grove_stalks',
        type: 'capsule',
        parentNode: animGroup,
        center: [0.05 * S, L.plinthH + L.stalkHeight * 0.48, -0.05 * S],
        radius: 0.78 * S,
        height: L.stalkHeight * 0.92,
        axis: 'y',
        layer: 'foliage'
    });
    if (L.hasStoneLantern) {
        addCollider({
            name: 'col_grove_lantern',
            type: 'box',
            parentNode: animGroup,
            center: [L.lanternX, L.mossTopY + 0.56 * S, L.lanternZ],
            halfExtents: [0.28 * S, 0.56 * S, 0.28 * S],
            layer: 'prop'
        });
    }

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