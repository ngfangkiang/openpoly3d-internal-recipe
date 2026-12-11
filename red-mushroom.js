// Asset: red_mushroom | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Spotted Red Mushroom Cluster (Amanita Diorama)
// Static diorama with sculpted gills, 3D cap spots, companion sprouts & bioluminescent night mode

export const meta = {
    id: 'red_mushroom',
    name: 'Spotted Red Mushroom Cluster',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'bioluminescent_gills', 'equippable_sockets'],
    sceneTags: ['mushroom', 'toadstool', 'fungi', 'forest', 'nature', 'red', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_toadstool', options: ['crimson_toadstool', 'autumn_amber', 'twilight_berry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        stalkHeight: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.72, step: 0.05 },
        hasCompanionCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Red Toadstool',
            values: { colorway: 'crimson_toadstool', accentColor: '', capSpread: 1.0, stalkHeight: 0.56, hasCompanionCluster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Solitary Forest Cap',
            values: { colorway: 'crimson_toadstool', accentColor: '', capSpread: 0.85, stalkHeight: 0.44, hasCompanionCluster: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Giant Autumn Cluster',
            values: { colorway: 'autumn_amber', accentColor: '', capSpread: 1.2, stalkHeight: 0.68, hasCompanionCluster: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Twilight',
            values: { colorway: 'twilight_berry', accentColor: '#00E5FF', capSpread: 1.05, stalkHeight: 0.58, hasCompanionCluster: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Umbrella Cap',
            values: { colorway: 'crimson_toadstool', accentColor: '#FF9E2C', capSpread: 1.15, stalkHeight: 0.48, hasCompanionCluster: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mossy_forest_boulder', 'glowing_fairy_lantern', 'stylized_oak_tree', 'woodland_tree_stump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_toadstool', 'autumn_amber', 'twilight_berry'], 'crimson_toadstool');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capSpread = clamp(options.capSpread, 0.8, 1.25, 1.0);
    const stalkHeight = clamp(options.stalkHeight, 0.42, 0.72, 0.56);
    const hasCompanionCluster = options.hasCompanionCluster !== undefined ? Boolean(options.hasCompanionCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, capSpread, stalkHeight, hasCompanionCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_toadstool: { cap: '#C9323E', stalk: '#F4E8D4', spot: '#FFF8EC', moss: '#4E9942', soil: '#5E4634', glow: '#FF9E2C' },
        autumn_amber: { cap: '#D4612A', stalk: '#EFE0C6', spot: '#FFF5E0', moss: '#6B8F3A', soil: '#59402E', glow: '#FFB833' },
        twilight_berry: { cap: '#A32A5C', stalk: '#EAE2F2', spot: '#FFF4FA', moss: '#3B7D5C', soil: '#443C4F', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_toadstool;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMound: 0.38 * S,
        moundH: 0.11 * S,
        stalkH: stalkHeight * S,
        rStalkBase: 0.088 * S,
        rStalkTop: 0.056 * S,
        rCap: 0.28 * capSpread * S,
        capH: 0.21 * S,
        leanX: 0.032 * S,
        leanZ: 0.018 * S,
        capBaseY: (0.11 * 0.78 + stalkHeight) * S,
        hasCompanionCluster
    });

    const matSoil = makeMat('mat_mush_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_mush_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matStone = makeMat('mat_mush_stone', 'stone_mineral', {
        color: '#7A828E', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matWood = makeMat('mat_mush_wood', 'wood_natural', {
        color: '#6E4726', roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matStalk = makeMat('mat_mush_stalk', 'organic_skin', {
        color: pal.stalk, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matSpot = makeMat('mat_mush_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.46, metalness: 0.02
    });
    const matCap = makeMat('mat_mush_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.28, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.22, aoMode: 'warm'
    });
    const matGills = makeMat('mat_mush_gills', 'emissive_core', {
        color: '#F2DEC0', roughness: 0.38, metalness: 0.03,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matDew = makeMat('mat_mush_dew', 'glass_clear', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const lichenDecalMat = makeCanvasDecal('mat_mush_lichen_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#568C48';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#9ED46E';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0.2, Math.PI * 1.75);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF4D2';
        for (const [dx, dy, dr] of [[0.38, 0.42, 0.055], [0.62, 0.54, 0.048], [0.48, 0.64, 0.042]]) {
            ctx2d.beginPath();
            ctx2d.arc(w * dx, h * dy, w * dr, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_toadstool;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.cap);
        if (matByName.mat_mush_stalk) matByName.mat_mush_stalk.color.set(p.stalk);
        if (matByName.mat_mush_spot) matByName.mat_mush_spot.color.set(p.spot);
        if (matByName.mat_mush_moss) matByName.mat_mush_moss.color.set(p.moss);
        if (matByName.mat_mush_soil) matByName.mat_mush_soil.color.set(p.soil);
        if (matByName.mat_mush_gills) {
            setDayEmissive(matByName.mat_mush_gills, g, 0.08);
            setNightEmissive(matByName.mat_mush_gills, g, 1.35);
        }
        if (matByName.mat_mush_dew) {
            matByName.mat_mush_dew.color.set(g);
            setDayEmissive(matByName.mat_mush_dew, g, 0.12);
            setNightEmissive(matByName.mat_mush_dew, g, 1.45);
        }
    });

    const evalCapDome = (t, rCapVal, capHVal) => {
        const ang = t * Math.PI * 0.5;
        const r = rCapVal * Math.cos(ang) * (1 + 0.05 * Math.sin(ang * 2));
        const y = capHVal * Math.sin(ang) * (0.94 + 0.06 * Math.sin(ang));
        return [r, y];
    };

    const makeCapDomeGeo = (rCapVal, capHVal, segs) => {
        const pts = [
            [0, 0.015 * capHVal],
            [rCapVal * 0.88, 0.008 * capHVal],
            [rCapVal * 0.99, 0.04 * capHVal],
            [rCapVal * 1.01, 0.12 * capHVal]
        ];
        const steps = 8;
        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            const [r, y] = evalCapDome(t, rCapVal, capHVal);
            pts.push([i === steps ? 0 : r, y]);
        }
        return makeLatheProfile(pts, segs);
    };

    const mountCapSpots = (parentGroup, prefix, rCapVal, capHVal, spotDefs) => {
        const baseSpotGeo = makeSmoothBlob(1.0, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.06, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0 });
        for (let i = 0; i < spotDefs.length; i++) {
            const [tElev, azDeg, rSpot] = spotDefs[i];
            const [r0, y0] = evalCapDome(tElev, rCapVal, capHVal);
            const [r1, y1] = evalCapDome(Math.min(0.99, tElev + 0.04), rCapVal, capHVal);
            const dr = r1 - r0;
            const dy = y1 - y0;
            const nLen = Math.hypot(dr, dy) || 1;
            const nr = dy / nLen;
            const ny = -dr / nLen;
            const az = azDeg * Math.PI / 180;
            const embed = rSpot * 0.16;
            const px = (r0 - nr * embed) * Math.cos(az);
            const pz = (r0 - nr * embed) * Math.sin(az);
            const py = y0 - ny * embed;
            const normalVec = new THREE.Vector3(nr * Math.cos(az), ny, nr * Math.sin(az)).normalize();
            const spotMesh = makeMesh(`${prefix}_spot_${i + 1}`, baseSpotGeo, matSpot);
            spotMesh.position.set(px, py, pz);
            spotMesh.scale.set(rSpot, rSpot, rSpot);
            spotMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normalVec);
            parentGroup.add(spotMesh);
        }
        baseSpotGeo.dispose();
    };

    const moundPts = [
        [0, 0],
        [L.rMound * 0.92, 0],
        [L.rMound, L.moundH * 0.36],
        [L.rMound * 0.94, L.moundH * 0.72],
        [L.rMound * 0.68, L.moundH * 0.95],
        [0, L.moundH]
    ];
    const moundMesh = markNamedPart(makeMesh('mushroom_earth_mound', makeLatheProfile(moundPts, lodSeg(24, 16)), matSoil));
    animGroup.add(moundMesh);

    const mossCushion = markNamedPart(makeMesh('mushroom_moss_cushion', makeSmoothBlob(L.rMound * 0.86, {
        wSeg: lodSeg(16, 12), hSeg: lodSeg(10, 8), amp: 0.08, freq: 2.2, scaleX: 1.04, scaleY: 0.24, scaleZ: 0.98
    }), matMoss));
    mossCushion.position.set(-0.01 * S, L.moundH * 0.68, 0.01 * S);
    animGroup.add(mossCushion);

    const volvaPts = [
        [0, 0],
        [L.rStalkBase * 1.38, 0],
        [L.rStalkBase * 1.46, 0.045 * S],
        [L.rStalkBase * 1.24, 0.095 * S],
        [L.rStalkBase * 0.96, 0.13 * S],
        [0, 0.13 * S]
    ];
    const volvaMesh = markNamedPart(makeMesh('mushroom_volva_base', makeLatheProfile(volvaPts, lodSeg(18, 12)), matStalk));
    volvaMesh.position.set(0, L.moundH * 0.62, 0);
    animGroup.add(volvaMesh);

    const stalkCurvePts = [
        [0, L.moundH * 0.45, 0],
        [-0.012 * S, L.moundH * 0.75 + L.stalkH * 0.32, 0.008 * S],
        [L.leanX * 0.55, L.moundH * 0.78 + L.stalkH * 0.68, L.leanZ * 0.6],
        [L.leanX, L.capBaseY + 0.055 * S, L.leanZ]
    ];
    const stalkRadii = [L.rStalkBase * 1.08, L.rStalkBase * 0.86, L.rStalkTop * 1.04, L.rStalkTop * 0.92];
    const heroStalk = markNamedPart(makeMesh('mushroom_hero_stalk', makeTaperedTube(stalkCurvePts, stalkRadii, lodSeg(16, 12), lodSeg(16, 12), { capEnds: true }), matStalk));
    animGroup.add(heroStalk);

    const annulusPts = [
        [0, 0],
        [L.rStalkTop * 1.65, -0.028 * S],
        [L.rStalkTop * 1.72, -0.012 * S],
        [L.rStalkTop * 1.34, 0.018 * S],
        [L.rStalkTop * 0.95, 0.032 * S],
        [0, 0.032 * S]
    ];
    const annulusMesh = markNamedPart(makeMesh('mushroom_annulus_ring', makeLatheProfile(annulusPts, lodSeg(18, 12)), matSpot));
    annulusMesh.position.set(L.leanX * 0.62, L.moundH * 0.78 + L.stalkH * 0.72, L.leanZ * 0.65);
    annulusMesh.rotation.set(0.05, 0, -0.06);
    animGroup.add(annulusMesh);

    const heroCapGroup = makeGroup('mushroom_hero_cap_group');
    heroCapGroup.position.set(L.leanX, L.capBaseY, L.leanZ);
    heroCapGroup.rotation.set(0.05, 0, -0.07);
    animGroup.add(heroCapGroup);

    const heroCapMesh = markNamedPart(makeMesh('mushroom_hero_cap', makeCapDomeGeo(L.rCap, L.capH, lodSeg(26, 18)), matCap));
    heroCapGroup.add(heroCapMesh);

    const gillPlatePts = [
        [0, -0.008 * S],
        [L.rCap * 0.32, -0.012 * S],
        [L.rCap * 0.86, 0.006 * S],
        [L.rCap * 0.91, 0.018 * S],
        [0, 0.022 * S]
    ];
    const heroGills = markNamedPart(makeMesh('mushroom_hero_gills', makeLatheProfile(gillPlatePts, lodSeg(22, 14)), matGills));
    heroCapGroup.add(heroGills);

    const gillRibGeo = makeRoundedBox(0.012 * S, 0.018 * S, L.rCap * 0.72, 0.004 * S, 1, 2.4);
    const gillCount = 12;
    for (let g = 0; g < gillCount; g++) {
        const a = (g / gillCount) * Math.PI * 2;
        const rib = makeMesh(`mushroom_gill_rib_${g + 1}`, gillRibGeo, matGills);
        rib.position.set(Math.sin(a) * L.rCap * 0.46, -0.003 * S, Math.cos(a) * L.rCap * 0.46);
        rib.rotation.y = a;
        heroCapGroup.add(rib);
    }
    gillRibGeo.dispose();

    mountCapSpots(heroCapGroup, 'hero_cap', L.rCap, L.capH, [
        [0.86, 28, 0.044 * S],
        [0.62, 15, 0.036 * S],
        [0.58, 92, 0.040 * S],
        [0.64, 170, 0.038 * S],
        [0.56, 250, 0.035 * S],
        [0.60, 325, 0.032 * S],
        [0.32, 52, 0.029 * S],
        [0.28, 138, 0.031 * S],
        [0.30, 215, 0.028 * S],
        [0.32, 292, 0.030 * S]
    ]);

    const stepStonePts = [
        [0, 0],
        [0.095 * S, 0],
        [0.102 * S, 0.024 * S],
        [0.088 * S, 0.046 * S],
        [0, 0.048 * S]
    ];
    const stepStone = markNamedPart(makeMesh('mushroom_stepping_stone', makeLatheProfile(stepStonePts, lodSeg(14, 10)), matStone));
    stepStone.position.set(0.18 * S, L.moundH * 0.58, 0.16 * S);
    stepStone.rotation.set(0.06, 0.4, -0.05);
    animGroup.add(stepStone);
    mountSurfaceDecal('mushroom_stone_lichen', stepStone, lichenDecalMat, [0.13 * S, 0.13 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: stepStone
    });

    const backPebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.072 * S, {
        wSeg: 7, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05
    })));
    const backPebble = markNamedPart(makeMesh('mushroom_back_pebble', backPebbleGeo, matStone));
    backPebble.position.set(-0.20 * S, L.moundH * 0.72, -0.15 * S);
    backPebble.rotation.set(-0.08, 0.6, 0.12);
    animGroup.add(backPebble);

    const twigMesh = markNamedPart(makeMesh('mushroom_fallen_twig', makeTaperedTube([
        [-0.25 * S, L.moundH * 0.62, -0.02 * S],
        [-0.14 * S, L.moundH * 0.88, -0.18 * S],
        [-0.03 * S, L.moundH * 0.76, -0.26 * S]
    ], [0.022 * S, 0.017 * S, 0.012 * S], 10, 8, { capEnds: true }), matWood));
    animGroup.add(twigMesh);

    const tuftConfigs = [
        [0.14 * S, -0.21 * S, 0.09 * S, 0.22],
        [-0.12 * S, 0.22 * S, 0.085 * S, -0.18],
        [0.24 * S, 0.04 * S, 0.075 * S, 0.30],
        [-0.24 * S, 0.03 * S, 0.08 * S, -0.26]
    ];
    for (let i = 0; i < tuftConfigs.length; i++) {
        const [tx, tz, th, tilt] = tuftConfigs[i];
        const blade = makeMesh(`mushroom_grass_sprout_${i + 1}`, makeTaperedTube([
            [tx, L.moundH * 0.55, tz],
            [tx + tilt * 0.08 * S, L.moundH * 0.82 + th * 0.55, tz + 0.015 * S],
            [tx + tilt * 0.18 * S, L.moundH * 0.82 + th, tz + 0.03 * S]
        ], [0.016 * S, 0.013 * S, 0.005 * S], 8, 6, { capEnds: true }), matMoss);
        animGroup.add(blade);
    }

    if (L.hasCompanionCluster) {
        const medGroup = makeGroup('mushroom_companion_med');
        medGroup.position.set(-0.19 * S, L.moundH * 0.58, 0.13 * S);
        medGroup.rotation.set(0.14, 0.3, 0.24);
        animGroup.add(medGroup);

        const medH = 0.25 * S;
        const rMedCap = 0.135 * S;
        const medCapH = 0.105 * S;
        const medStalk = markNamedPart(makeMesh('companion_med_stalk', makeTaperedTube([
            [0, 0, 0],
            [0.008 * S, medH * 0.52, 0.006 * S],
            [0, medH + 0.025 * S, 0]
        ], [0.044 * S, 0.034 * S, 0.028 * S], 10, 12, { capEnds: true }), matStalk));
        medGroup.add(medStalk);

        const medCapHolder = makeGroup('companion_med_cap_holder');
        medCapHolder.position.set(0, medH, 0);
        medGroup.add(medCapHolder);

        const medCap = markNamedPart(makeMesh('companion_med_cap', makeCapDomeGeo(rMedCap, medCapH, lodSeg(18, 12)), matCap));
        const medGills = makeMesh('companion_med_gills', makeLatheProfile([
            [0, -0.004 * S], [rMedCap * 0.86, 0.004 * S], [0, 0.012 * S]
        ], lodSeg(14, 10)), matGills);
        medCapHolder.add(medCap, medGills);
        mountCapSpots(medCapHolder, 'med_cap', rMedCap, medCapH, [
            [0.78, 40, 0.022 * S], [0.46, 130, 0.020 * S], [0.50, 235, 0.021 * S], [0.42, 320, 0.018 * S]
        ]);

        const babyGroup = makeGroup('mushroom_companion_baby');
        babyGroup.position.set(0.20 * S, L.moundH * 0.58, -0.10 * S);
        babyGroup.rotation.set(-0.14, -0.4, -0.22);
        animGroup.add(babyGroup);

        const babyH = 0.15 * S;
        const rBabyCap = 0.088 * S;
        const babyCapH = 0.078 * S;
        const babyStalk = markNamedPart(makeMesh('companion_baby_stalk', makeTaperedTube([
            [0, 0, 0], [0, babyH + 0.018 * S, 0]
        ], [0.032 * S, 0.022 * S], 8, 10, { capEnds: true }), matStalk));
        babyGroup.add(babyStalk);

        const babyCapHolder = makeGroup('companion_baby_cap_holder');
        babyCapHolder.position.set(0, babyH, 0);
        babyGroup.add(babyCapHolder);

        const babyCap = markNamedPart(makeMesh('companion_baby_cap', makeCapDomeGeo(rBabyCap, babyCapH, lodSeg(16, 12)), matCap));
        const babyGills = makeMesh('companion_baby_gills', makeLatheProfile([
            [0, -0.003 * S], [rBabyCap * 0.84, 0.003 * S], [0, 0.010 * S]
        ], lodSeg(12, 8)), matGills);
        babyCapHolder.add(babyCap, babyGills);
        mountCapSpots(babyCapHolder, 'baby_cap', rBabyCap, babyCapH, [
            [0.72, 20, 0.016 * S], [0.44, 165, 0.015 * S], [0.48, 280, 0.014 * S]
        ]);

        const dewGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 0.85 });
        for (const [di, dx, dy, dz] of [
            [1, 0.08 * S, L.moundH * 0.96, 0.21 * S],
            [2, -0.09 * S, L.moundH * 0.94, -0.17 * S],
            [3, 0.16 * S, L.moundH * 0.88, -0.02 * S]
        ]) {
            const dew = makeMesh(`mushroom_spore_dew_${di}`, dewGeo, matDew);
            dew.position.set(dx, dy, dz);
            animGroup.add(dew);
        }
        dewGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.leanX, L.capBaseY + L.capH + 0.01 * S, L.leanZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(moundMesh, { name: 'col_mushroom_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroStalk, heroCapMesh], { name: 'col_mushroom_hero', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'foliage' });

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