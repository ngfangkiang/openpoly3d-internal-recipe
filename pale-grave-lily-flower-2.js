// Asset: pale_grave_lily_flower | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'pale_grave_lily_flower',
    name: 'Pale Grave Lily Flower',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'botanical_flora', 'night_bioluminescence'],
    sceneTags: ['flower', 'lily', 'grave', 'gothic', 'flora', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonlight_bone', options: ['moonlight_bone', 'ashen_violet', 'withered_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.44, max: 0.82, step: 0.06 },
        bloomCount: { type: 'integer', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasGraveStones: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moonlight Grave Lily', values: { colorway: 'moonlight_bone', accentColor: '', stemHeight: 0.62, bloomCount: 3, hasGraveStones: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Solitary Sapling', values: { colorway: 'moonlight_bone', accentColor: '', stemHeight: 0.44, bloomCount: 1, hasGraveStones: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Cemetery Lily Cluster', values: { colorway: 'ashen_violet', accentColor: '', stemHeight: 0.82, bloomCount: 5, hasGraveStones: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Spectral Night Bloom', values: { colorway: 'ashen_violet', accentColor: '#7DF9FF', stemHeight: 0.68, bloomCount: 4, hasGraveStones: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Withered Jade Pair', values: { colorway: 'withered_jade', accentColor: '#9CF5C8', stemHeight: 0.56, bloomCount: 2, hasGraveStones: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['weathered_gothic_headstone', 'wrought_iron_grave_lantern', 'mossy_cemetery_urn', 'twisted_dead_willow'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonlight_bone', 'ashen_violet', 'withered_jade'], 'moonlight_bone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.44, 0.82, 0.62);
    const bloomCount = clampInt(options.bloomCount, 1, 5, 3);
    const hasGraveStones = options.hasGraveStones !== undefined ? Boolean(options.hasGraveStones) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stemHeight, bloomCount, hasGraveStones, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moonlight_bone: { petal: '#ECE9E2', throat: '#787285', stem: '#3D5646', moss: '#475E45', soil: '#3A3532', stone: '#6C737E', glow: '#A8E6FF' },
        ashen_violet: { petal: '#DFD9EA', throat: '#6A5B82', stem: '#3B4F4B', moss: '#465852', soil: '#37333A', stone: '#646A78', glow: '#B89EFF' },
        withered_jade: { petal: '#DCE6DE', throat: '#5D7066', stem: '#425942', moss: '#4E6342', soil: '#3C3730', stone: '#6E746F', glow: '#9CF5C8' }
    };
    const pal = PALETTES[colorway] || PALETTES.moonlight_bone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMound: 0.25 * S,
        moundH: 0.095 * S,
        heroStemH: stemHeight * S,
        rStem: 0.015 * S,
        petalLen: 0.175 * S,
        petalW: 0.056 * S,
        petalThick: 0.0085 * S,
        rCalyx: 0.024 * S,
        rAnther: 0.011 * S,
        rBud: 0.032 * S,
        rDew: 0.0075 * S,
        leafCount: bloomCount >= 4 ? 8 : 6,
        stoneW: 0.165 * S,
        stoneH: 0.275 * S,
        stoneD: 0.056 * S
    });

    const matSoil = makeMat('mat_lily_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_lily_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.03, microKind: 'stone' });
    const matMoss = makeMat('mat_lily_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matStem = makeMat('mat_lily_stem', 'wood_natural', { color: pal.stem, roughness: 0.66, metalness: 0.03, microKind: 'bark' });
    const matPetal = makeMat('mat_lily_petal', 'organic_skin', { color: pal.petal, roughness: 0.42, metalness: 0.02, aoMode: 'cool' });
    const matThroat = makeMat('mat_lily_throat', 'secondary_trim', { color: pal.throat, roughness: 0.48, metalness: 0.03, aoMode: 'cool' });
    const matIron = makeMat('mat_lily_iron', 'metal_hardware', { color: '#383E48', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matDew = makeMat('mat_lily_dew', 'glass_clear', { color: '#D4F1FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.72, depthWrite: false });
    const matGlow = makeMat('mat_lily_anther_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonlight_bone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lily_petal) matByName.mat_lily_petal.color.set(p.petal);
        if (matByName.mat_lily_throat) matByName.mat_lily_throat.color.set(p.throat);
        if (matByName.mat_lily_stem) matByName.mat_lily_stem.color.set(p.stem);
        if (matByName.mat_lily_moss) matByName.mat_lily_moss.color.set(p.moss);
        if (matByName.mat_lily_soil) matByName.mat_lily_soil.color.set(p.soil);
        if (matByName.mat_lily_stone) matByName.mat_lily_stone.color.set(p.stone);
        if (matByName.mat_lily_anther_glow) {
            matByName.mat_lily_anther_glow.color.set(g);
            setDayEmissive(matByName.mat_lily_anther_glow, g, 0.18);
            setNightEmissive(matByName.mat_lily_anther_glow, g, 1.45);
        }
    });

    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound * 1.02, L.moundH * 0.24],
        [L.rMound * 0.86, L.moundH * 0.62],
        [L.rMound * 0.48, L.moundH * 0.94],
        [0, L.moundH]
    ], lodSeg(16, 10), [1.08, 1.0, 0.96], 42);
    const moundMesh = markNamedPart(makeMesh('grave_soil_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    const mossSpecs = [
        [0.095 * S, L.moundH * 0.56, 0.085 * S, 0.082 * S, 1.25, 0.52, 1.05],
        [-0.105 * S, L.moundH * 0.52, 0.065 * S, 0.074 * S, 1.15, 0.48, 1.18],
        [0.035 * S, L.moundH * 0.58, -0.105 * S, 0.086 * S, 1.30, 0.54, 0.95]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [mx, my, mz, mr, sx, sy, sz] = mossSpecs[i];
        const mossGeo = makeSmoothBlob(mr, { wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 5), amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 101 + i * 17 });
        const mossMesh = makeMesh(`grave_moss_tuft_${i + 1}`, mossGeo, matMoss);
        mossMesh.position.set(mx, my, mz);
        mossMesh.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(mossMesh);
    }

    if (hasGraveStones) {
        const hw = L.stoneW * 0.5;
        const sh = L.stoneH;
        const stonePts = [
            [-hw, 0],
            [hw * 0.96, 0],
            [hw * 0.88, sh * 0.64],
            [hw * 0.58, sh * 0.86],
            [0.01 * S, sh],
            [-hw * 0.42, sh * 0.90],
            [-hw * 0.72, sh * 0.74],
            [-hw * 0.94, sh * 0.44]
        ];
        const headstoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stonePts, L.stoneD, 0.012 * S, {
            axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
        }));
        const headstone = markNamedPart(makeMesh('grave_marker_shard', headstoneGeo, matStone));
        headstone.position.set(-0.105 * S, L.moundH * 0.36, -0.095 * S);
        headstone.rotation.set(-0.08, 0.34, 0.11);
        animGroup.add(headstone);

        const plaqueMat = makeCanvasDecal('mat_grave_etching', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = '#3A404A';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(48, 48, w - 96, h - 96);
            ctx2d.strokeStyle = '#9BA4B0';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, 92);
            ctx2d.lineTo(w * 0.5, h - 92);
            ctx2d.moveTo(w * 0.28, h * 0.38);
            ctx2d.lineTo(w * 0.72, h * 0.38);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.38, 44, 0, Math.PI * 2);
            ctx2d.stroke();
        }, { width: 256, height: 256, roughness: 0.86, metalness: 0.02 });
        mountSurfaceDecal('grave_marker_etching', headstone, plaqueMat, [L.stoneW * 0.58, L.stoneH * 0.46], {
            face: '+z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.005 * S, parent: headstone
        });

        const pebbleSpecs = [
            [0.145 * S, L.moundH * 0.42, -0.055 * S, 0.044 * S, 1.28, 0.68, 0.92, 0.4],
            [-0.145 * S, L.moundH * 0.38, 0.085 * S, 0.036 * S, 1.12, 0.62, 1.15, -0.5]
        ];
        for (let i = 0; i < pebbleSpecs.length; i++) {
            const [px, py, pz, pr, sx, sy, sz, ry] = pebbleSpecs[i];
            const rawBlob = makeSmoothBlob(pr, { wSeg: 7, hSeg: 5, amp: 0.18, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 211 + i * 29 });
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawBlob));
            const pebble = makeMesh(`grave_pebble_${i + 1}`, rockGeo, matStone);
            pebble.position.set(px, py, pz);
            pebble.rotation.y = ry;
            animGroup.add(pebble);
        }

        const hoopPts = [
            [0.115 * S, L.moundH * 0.35, 0.035 * S],
            [0.135 * S, L.moundH + 0.085 * S, 0.045 * S],
            [0.105 * S, L.moundH + 0.145 * S, 0.025 * S],
            [0.065 * S, L.moundH + 0.125 * S, 0.005 * S],
            [0.082 * S, L.moundH + 0.075 * S, 0.022 * S]
        ];
        const hoopGeo = makeTaperedTube(hoopPts, [0.007 * S, 0.0065 * S, 0.006 * S, 0.0055 * S, 0.0045 * S], lodSeg(12, 8), lodSeg(6, 5));
        const ironMarker = markNamedPart(makeMesh('grave_iron_scroll', hoopGeo, matIron));
        animGroup.add(ironMarker);
    }

    for (let i = 0; i < L.leafCount; i++) {
        const ang = (i / L.leafCount) * Math.PI * 2 + 0.25 + (rand() - 0.5) * 0.22;
        const leafLen = (0.19 + (i % 3) * 0.045) * S;
        const leafLift = (0.11 + (i % 2) * 0.045) * S;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const leafPts = [
            [ca * 0.022 * S, L.moundH * 0.55, sa * 0.022 * S],
            [ca * leafLen * 0.38, L.moundH + leafLift * 0.78, sa * leafLen * 0.38],
            [ca * leafLen * 0.76, L.moundH + leafLift * 0.96, sa * leafLen * 0.76],
            [ca * leafLen * 1.06, L.moundH + leafLift * 0.42, sa * leafLen * 1.06]
        ];
        const leafGeo = makeTaperedTube(
            leafPts,
            [0.015 * S, 0.026 * S, 0.020 * S, 0.003 * S],
            lodSeg(9, 6), lodSeg(6, 5),
            { profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0] }
        );
        const leafMesh = makeMesh(`lily_basal_leaf_${i + 1}`, leafGeo, matStem);
        animGroup.add(leafMesh);
    }

    const petalPath = [
        [0, 0, 0],
        [0, 0.028 * S, L.petalLen * 0.26],
        [0, 0.044 * S, L.petalLen * 0.56],
        [0, 0.036 * S, L.petalLen * 0.84],
        [0, 0.008 * S, L.petalLen * 1.04]
    ];
    const petalStations = [
        { t: 0.00, profile: 'circle', scaleX: L.petalW * 0.20, scaleY: L.petalThick * 0.75 },
        { t: 0.28, profile: 'circle', scaleX: L.petalW * 0.52, scaleY: L.petalThick * 0.62 },
        { t: 0.58, profile: 'circle', scaleX: L.petalW * 0.66, scaleY: L.petalThick * 0.52 },
        { t: 0.84, profile: 'circle', scaleX: L.petalW * 0.38, scaleY: L.petalThick * 0.42 },
        { t: 1.00, profile: 'circle', scaleX: L.petalW * 0.06, scaleY: L.petalThick * 0.24 }
    ];
    const petalGeo = makeLoftSurface(petalPath, petalStations, {
        tubularSeg: lodSeg(8, 6), radialSeg: lodSeg(6, 5),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });

    const calyxGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rCalyx * 0.58, -0.016 * S],
        [L.rCalyx * 1.05, 0.006 * S],
        [L.rCalyx * 0.92, 0.030 * S],
        [0, 0.036 * S]
    ], lodSeg(10, 7), null, 36);

    const antherGeo = makeSmoothBlob(L.rAnther, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 0.65, scaleY: 0.55, scaleZ: 1.65, seed: 303 });
    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 6, hSeg: 5, amp: 0.04, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.15, seed: 404 });

    const buildOpenBloom = (tag, anchorPos, rotXYZ, bloomScale, addDewdrops) => {
        const bloomGrp = makeGroup(`lily_bloom_${tag}`);
        bloomGrp.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
        bloomGrp.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
        animGroup.add(bloomGrp);

        const calyx = makeMesh(`lily_calyx_${tag}`, calyxGeo, matThroat);
        calyx.scale.setScalar(bloomScale);
        calyx.rotation.x = Math.PI * 0.5;
        bloomGrp.add(calyx);

        for (let p = 0; p < 6; p++) {
            const isInner = p % 2 === 0;
            const ringAng = (p / 6) * Math.PI * 2;
            const holder = makeGroup(`lily_petal_holder_${tag}_${p + 1}`);
            holder.rotation.z = ringAng;
            bloomGrp.add(holder);

            const pMesh = makeMesh(`lily_petal_${tag}_${p + 1}`, petalGeo, matPetal);
            const sP = bloomScale * (isInner ? 1.0 : 0.94);
            pMesh.scale.set(sP, sP, sP);
            pMesh.position.set(0, (isInner ? 0.014 : 0.024) * S * bloomScale, (isInner ? 0.008 : 0.0) * S * bloomScale);
            pMesh.rotation.x = isInner ? -0.46 : -0.62;
            holder.add(pMesh);
        }

        const throatCore = makeMesh(`lily_throat_${tag}`, calyxGeo, matThroat);
        throatCore.scale.set(0.68 * bloomScale, 0.85 * bloomScale, 0.68 * bloomScale);
        throatCore.rotation.x = Math.PI * 0.5;
        throatCore.position.set(0, 0, 0.022 * S * bloomScale);
        bloomGrp.add(throatCore);

        const stylePts = [
            [0, 0, 0.012 * S * bloomScale],
            [0, 0.008 * S * bloomScale, 0.068 * S * bloomScale],
            [0, 0.018 * S * bloomScale, 0.125 * S * bloomScale]
        ];
        const styleGeo = makeTaperedTube(stylePts, [0.005 * S * bloomScale, 0.004 * S * bloomScale, 0.0035 * S * bloomScale], 6, 5);
        bloomGrp.add(makeMesh(`lily_pistil_${tag}`, styleGeo, matThroat));

        const stigma = makeMesh(`lily_stigma_${tag}`, antherGeo, matGlow, false);
        stigma.scale.setScalar(0.88 * bloomScale);
        stigma.position.set(0, 0.019 * S * bloomScale, 0.130 * S * bloomScale);
        bloomGrp.add(stigma);

        for (let f = 0; f < 6; f++) {
            const fa = (f / 6) * Math.PI * 2 + 0.26;
            const spread = 0.042 * S * bloomScale;
            const fx = Math.cos(fa) * spread;
            const fy = Math.sin(fa) * spread;
            const filPts = [
                [fx * 0.15, fy * 0.15, 0.016 * S * bloomScale],
                [fx * 0.68, fy * 0.68, 0.062 * S * bloomScale],
                [fx, fy + 0.008 * S * bloomScale, 0.106 * S * bloomScale]
            ];
            const filGeo = makeTaperedTube(filPts, [0.003 * S * bloomScale, 0.0024 * S * bloomScale, 0.002 * S * bloomScale], 5, 4);
            bloomGrp.add(makeMesh(`lily_filament_${tag}_${f + 1}`, filGeo, matPetal));

            const anth = makeMesh(`lily_anther_${tag}_${f + 1}`, antherGeo, matGlow, false);
            anth.scale.setScalar(bloomScale);
            anth.position.set(fx, fy + 0.009 * S * bloomScale, 0.110 * S * bloomScale);
            anth.rotation.set(0.35, fa, 0.25);
            bloomGrp.add(anth);
        }

        if (addDewdrops) {
            const dewCoords = [
                [0.012 * S * bloomScale, 0.068 * S * bloomScale, 0.082 * S * bloomScale],
                [-0.056 * S * bloomScale, -0.022 * S * bloomScale, 0.095 * S * bloomScale]
            ];
            for (let d = 0; d < dewCoords.length; d++) {
                const dew = makeMesh(`lily_dewdrop_${tag}_${d + 1}`, dewGeo, matDew, false);
                dew.position.set(dewCoords[d][0], dewCoords[d][1], dewCoords[d][2]);
                bloomGrp.add(dew);
            }
        }
        return bloomGrp;
    };

    const budGeo = makeLatheProfile([
        [0, 0],
        [L.rBud * 0.42, 0.014 * S],
        [L.rBud * 1.0, 0.048 * S],
        [L.rBud * 0.86, 0.088 * S],
        [L.rBud * 0.34, 0.124 * S],
        [0, 0.142 * S]
    ], lodSeg(10, 7), null, 38);

    const buildBud = (tag, anchorPos, rotXYZ, budScale) => {
        const budGrp = makeGroup(`lily_bud_grp_${tag}`);
        budGrp.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
        budGrp.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
        animGroup.add(budGrp);

        const cap = makeMesh(`lily_bud_calyx_${tag}`, calyxGeo, matThroat);
        cap.scale.setScalar(0.82 * budScale);
        cap.rotation.x = Math.PI * 0.5;
        budGrp.add(cap);

        const bud = makeMesh(`lily_bud_${tag}`, budGeo, matPetal);
        bud.scale.setScalar(budScale);
        bud.rotation.x = Math.PI * 0.5;
        bud.position.set(0, 0, 0.012 * S * budScale);
        budGrp.add(bud);
    };

    const heroTip = [0.028 * S, L.heroStemH, 0.082 * S];
    const heroStemPts = [
        [0, L.moundH * 0.45, 0],
        [-0.018 * S, L.heroStemH * 0.36, -0.012 * S],
        [0.014 * S, L.heroStemH * 0.72, 0.024 * S],
        [0.026 * S, L.heroStemH * 0.96, 0.056 * S],
        heroTip
    ];
    const heroStemMesh = markNamedPart(makeMesh('lily_hero_stem', makeTaperedTube(
        heroStemPts, [L.rStem * 1.22, L.rStem * 1.0, L.rStem * 0.86, L.rStem * 0.72, L.rStem * 0.65],
        lodSeg(12, 8), lodSeg(7, 5)
    ), matStem));
    animGroup.add(heroStemMesh);

    const bractPts = [
        [0.008 * S, L.heroStemH * 0.54, 0.010 * S],
        [0.068 * S, L.heroStemH * 0.59, 0.036 * S],
        [0.105 * S, L.heroStemH * 0.55, 0.052 * S]
    ];
    animGroup.add(makeMesh('lily_stem_bract', makeTaperedTube(bractPts, [0.012 * S, 0.018 * S, 0.003 * S], 6, 5, {
        profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0]
    }), matStem));

    const heroBloom = markNamedPart(buildOpenBloom('hero', heroTip, [0.34, 0.14, -0.06], 1.0, true));

    const secondarySpecs = [
        { type: 'open', tip: [-0.125 * S, L.heroStemH * 0.78, 0.065 * S], rot: [0.44, -0.82, 0.12], sc: 0.82, mid: [-0.072 * S, L.heroStemH * 0.46, 0.018 * S] },
        { type: 'bud', tip: [0.135 * S, L.heroStemH * 0.68, -0.038 * S], rot: [0.76, 1.32, -0.14], sc: 0.88, mid: [0.082 * S, L.heroStemH * 0.42, -0.022 * S] },
        { type: 'open', tip: [0.088 * S, L.heroStemH * 0.86, -0.095 * S], rot: [0.38, 2.38, 0.08], sc: 0.76, mid: [0.048 * S, L.heroStemH * 0.52, -0.052 * S] },
        { type: 'bud', tip: [-0.095 * S, L.heroStemH * 0.56, 0.118 * S], rot: [0.82, -0.45, 0.18], sc: 0.78, mid: [-0.058 * S, L.heroStemH * 0.34, 0.055 * S] }
    ];
    for (let i = 0; i < bloomCount - 1; i++) {
        const spec = secondarySpecs[i];
        const stemPts = [
            [spec.mid[0] * 0.18, L.moundH * 0.48, spec.mid[2] * 0.18],
            spec.mid,
            [spec.tip[0] * 0.92, spec.tip[1] * 1.03, spec.tip[2] * 0.92],
            spec.tip
        ];
        const sMesh = makeMesh(`lily_sec_stem_${i + 1}`, makeTaperedTube(
            stemPts, [L.rStem * 0.92, L.rStem * 0.78, L.rStem * 0.64, L.rStem * 0.56],
            lodSeg(10, 6), lodSeg(6, 5)
        ), matStem);
        animGroup.add(sMesh);
        if (spec.type === 'open') {
            buildOpenBloom(`sec_${i + 1}`, spec.tip, spec.rot, spec.sc, false);
        } else {
            buildBud(`sec_${i + 1}`, spec.tip, spec.rot, spec.sc);
        }
    }

    petalGeo.dispose();
    calyxGeo.dispose();
    antherGeo.dispose();
    dewGeo.dispose();
    budGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.moundH, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('top_stack', heroBloom, [0, 0.05 * S, 0.08 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_grave_lily_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}