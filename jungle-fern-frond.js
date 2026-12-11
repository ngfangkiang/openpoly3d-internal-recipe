// Asset: jungle_fern_frond | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi jungle fern frond clump with arched rachis stems, paired beveled pinnae, spiral fiddleheads, and bioluminescent dew spores.
export const meta = {
    id: 'jungle_fern_frond',
    name: 'Jungle Fern Frond',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'biome_foliage', 'bioluminescent_spores'],
    sceneTags: ['fern', 'jungle', 'foliage', 'plant', 'nature', 'scatter', 'tropical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_rainforest', options: ['emerald_rainforest', 'golden_canopy', 'twilight_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        frondCount: { type: 'integer', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasFiddleheadsAndSpores: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Rainforest', values: { colorway: 'emerald_rainforest', accentColor: '', foliageSpread: 1.0, frondCount: 7, hasFiddleheadsAndSpores: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'emerald_rainforest', accentColor: '', foliageSpread: 0.75, frondCount: 5, hasFiddleheadsAndSpores: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Giant Canopy Fern', values: { colorway: 'golden_canopy', accentColor: '', foliageSpread: 1.3, frondCount: 9, hasFiddleheadsAndSpores: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Dusk', values: { colorway: 'twilight_moss', accentColor: '#00E5FF', foliageSpread: 1.05, frondCount: 7, hasFiddleheadsAndSpores: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunlit Wide Clump', values: { colorway: 'golden_canopy', accentColor: '#FF9E2C', foliageSpread: 1.2, frondCount: 6, hasFiddleheadsAndSpores: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mossy_jungle_boulder', 'tropical_palm_cluster', 'glowing_forest_mushroom', 'ancient_vine_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeTaperedTube,
        makeBeveledExtrude, makeGroundFoliageClump, makeFoliageAlphaTexture,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_rainforest', 'golden_canopy', 'twilight_moss'], 'emerald_rainforest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.75, 1.3, 1.0);
    const frondCount = clampInt(options.frondCount, 5, 9, 7);
    const hasFiddleheadsAndSpores = options.hasFiddleheadsAndSpores !== undefined ? Boolean(options.hasFiddleheadsAndSpores) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, foliageSpread, frondCount, hasFiddleheadsAndSpores, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_rainforest: {
            soil: '#4B3A2A', stone: '#6E7872', bark: '#5E4229', rachis: '#3B6E32',
            leafOuter: '#2F8A47', leafInner: '#63B84D', leafTip: '#8CE062', glow: '#7BFFB2'
        },
        golden_canopy: {
            soil: '#5A432D', stone: '#7C7A6E', bark: '#6E4C2C', rachis: '#5B782E',
            leafOuter: '#4F9438', leafInner: '#8DC443', leafTip: '#C8E05A', glow: '#FFB83D'
        },
        twilight_moss: {
            soil: '#363242', stone: '#5B6273', bark: '#46384B', rachis: '#285C54',
            leafOuter: '#1F7368', leafInner: '#3AA68E', leafTip: '#63D6BC', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_rainforest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        foliageSpread,
        frondCount,
        rMound: 0.34 * S,
        moundH: 0.14 * S,
        rCrown: 0.13 * S,
        crownY: 0.11 * S,
        outerLen: 0.78 * S * foliageSpread,
        outerH: 0.56 * S,
        innerLen: 0.50 * S * foliageSpread,
        innerH: 0.68 * S,
        rRachisBase: 0.022 * S,
        rRachisTip: 0.006 * S,
        pinnaMaxLen: 0.165 * S * Math.sqrt(foliageSpread),
        pinnaThick: 0.015 * S,
        rFiddle: 0.015 * S,
        rSpore: 0.026 * S
    });

    const matSoil = makeMat('mat_fern_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.91, metalness: 0.01,
        aoMode: 'warm', aoBottom: 0.45, aoTop: 1.0, weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_fern_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.52, aoTop: 1.0, weathering: 'subtle'
    });
    const matBark = makeMat('mat_fern_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.82, metalness: 0.02, microKind: 'bark',
        aoMode: 'warm', aoBottom: 0.48, aoTop: 1.0
    });
    const matRachis = makeMat('mat_fern_rachis', 'wood_natural', {
        color: pal.rachis, roughness: 0.64, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.55, aoTop: 1.0
    });
    const matLeafOuter = makeMat('mat_fern_leaf_outer', 'primary_surface', {
        color: pal.leafOuter, roughness: 0.46, metalness: 0.03,
        aoMode: 'warm', aoBottom: 0.58, aoTop: 1.04
    });
    const matLeafInner = makeMat('mat_fern_leaf_inner', 'secondary_trim', {
        color: pal.leafInner, roughness: 0.36, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.64, aoTop: 1.06
    });
    const understoryTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, baseColor: pal.leafOuter, tipColor: pal.leafTip
    });
    const matUnderstory = makeMat('mat_fern_understory', 'primary_surface', {
        color: '#FFFFFF', map: understoryTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.54, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.48, aoTop: 1.0
    });
    const matSpore = makeMat('mat_fern_spore', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_rainforest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fern_soil) matByName.mat_fern_soil.color.set(p.soil);
        if (matByName.mat_fern_stone) matByName.mat_fern_stone.color.set(p.stone);
        if (matByName.mat_fern_bark) matByName.mat_fern_bark.color.set(p.bark);
        if (matByName.mat_fern_rachis) matByName.mat_fern_rachis.color.set(p.rachis);
        if (matByName.mat_fern_leaf_outer) matByName.mat_fern_leaf_outer.color.set(p.leafOuter);
        if (matByName.mat_fern_leaf_inner) matByName.mat_fern_leaf_inner.color.set(p.leafInner);
        if (matByName.mat_fern_spore) {
            matByName.mat_fern_spore.color.set(g);
            setDayEmissive(matByName.mat_fern_spore, g, 0.28);
            setNightEmissive(matByName.mat_fern_spore, g, 1.55);
        }
    });

    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.11, freq: 2.2,
        scaleX: 1.12, scaleY: L.moundH / L.rMound, scaleZ: 1.04, seed: 11
    });
    const moundMesh = markNamedPart(makeMesh('fern_earth_mound', moundGeo, matSoil));
    moundMesh.position.set(0, L.moundH * 0.56, 0);
    animGroup.add(moundMesh);

    const crownGeo = makeSmoothBlob(L.rCrown, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.14, freq: 3.1,
        scaleX: 1.05, scaleY: 0.88, scaleZ: 1.02, seed: 23
    });
    const crownMesh = markNamedPart(makeMesh('fern_rhizome_crown', crownGeo, matBark));
    crownMesh.position.set(0, L.crownY, 0);
    animGroup.add(crownMesh);

    for (let rIdx = 0; rIdx < 4; rIdx++) {
        const ang = (rIdx / 4) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.25;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rootPts = [
            [ca * L.rCrown * 0.45, L.crownY + 0.02 * S, sa * L.rCrown * 0.45],
            [ca * L.rMound * 0.58, L.moundH * 0.78, sa * L.rMound * 0.58],
            [ca * L.rMound * 0.86, L.moundH * 0.28, sa * L.rMound * 0.86]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.026 * S, 0.018 * S, 0.008 * S], lodSeg(8, 6), lodSeg(6, 5));
        const rootMesh = makeMesh(`fern_root_${rIdx + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    const stoneConfigs = [
        { x: 0.23 * S, z: 0.17 * S, r: 0.088 * S, sx: 1.25, sy: 0.68, sz: 0.96, ry: 0.4, seed: 31 },
        { x: -0.24 * S, z: -0.14 * S, r: 0.072 * S, sx: 1.12, sy: 0.74, sz: 1.18, ry: -0.9, seed: 47 }
    ];
    for (let si = 0; si < stoneConfigs.length; si++) {
        const sc = stoneConfigs[si];
        const rawStone = makeSmoothBlob(sc.r, {
            wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.14, freq: 2.4,
            scaleX: sc.sx, scaleY: sc.sy, scaleZ: sc.sz, seed: sc.seed
        });
        const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(rawStone), 0.09, 0.32);
        const stoneMesh = markNamedPart(makeMesh(`jungle_moss_stone_${si + 1}`, stoneGeo, matStone));
        stoneMesh.position.set(sc.x, L.moundH * 0.46 + sc.r * sc.sy * 0.36, sc.z);
        stoneMesh.rotation.set((rand() - 0.5) * 0.12, sc.ry, (rand() - 0.5) * 0.12);
        animGroup.add(stoneMesh);
    }

    const twigPts = [
        [-0.27 * S, L.moundH * 0.38, 0.16 * S],
        [-0.14 * S, L.moundH * 0.62, 0.23 * S],
        [0.04 * S, L.moundH * 0.46, 0.28 * S]
    ];
    const twigGeo = makeTaperedTube(twigPts, [0.022 * S, 0.017 * S, 0.011 * S], lodSeg(8, 6), lodSeg(6, 5));
    const twigMesh = markNamedPart(makeMesh('fallen_jungle_twig', twigGeo, matBark));
    animGroup.add(twigMesh);

    const understoryClump = markNamedPart(makeGroundFoliageClump('fern_base_understory', matUnderstory, {
        blades: 5, width: 0.32 * S, height: 0.24 * S, tiltDeg: 34, shadow: true
    }));
    understoryClump.position.set(0, L.moundH * 0.68, 0);
    animGroup.add(understoryClump);

    const pinnaPts = [
        [0.0, -0.14],
        [0.18, -0.24],
        [0.48, -0.23],
        [0.78, -0.14],
        [1.0, 0.0],
        [0.78, 0.14],
        [0.48, 0.23],
        [0.18, 0.24],
        [0.0, 0.14]
    ];
    const sharedPinnaGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(pinnaPts, 1.0, 0.08, {
            axis: 'y', cornerRadius: 0.05, cornerSegments: 2, bevelSegments: 1, smoothBevel: true
        }),
        0.07, 0.28
    );

    const evalArchPoint = (t, reach, height, droop) => {
        const z = reach * (0.14 * t + 0.86 * Math.pow(t, 1.08));
        const y = height * Math.sin(t * Math.PI * 0.68) - droop * Math.pow(t, 2.6);
        return [0, y, z];
    };

    const innerCount = Math.max(2, Math.floor(L.frondCount * 0.4));
    const outerCount = L.frondCount - innerCount;
    const sporeAnchors = [];

    for (let fIdx = 0; fIdx < L.frondCount; fIdx++) {
        const isInner = fIdx >= outerCount;
        const tierIdx = isInner ? (fIdx - outerCount) : fIdx;
        const tierTotal = isInner ? innerCount : outerCount;
        const yawAngle = (tierIdx / tierTotal) * Math.PI * 2 + (isInner ? Math.PI / tierTotal + 0.22 : 0.12) + (rand() - 0.5) * 0.22;
        const reach = (isInner ? L.innerLen : L.outerLen) * (0.92 + rand() * 0.16);
        const archH = (isInner ? L.innerH : L.outerH) * (0.93 + rand() * 0.14);
        const droop = (isInner ? 0.10 : 0.26) * S * L.foliageSpread;

        const frondGrp = makeGroup(`fern_frond_${fIdx + 1}`);
        frondGrp.position.set(0, L.crownY + (isInner ? 0.02 * S : -0.005 * S), 0);
        frondGrp.rotation.y = yawAngle;
        animGroup.add(frondGrp);

        const rachisPts = [];
        const rachisRadii = [];
        const segCount = 6;
        for (let k = 0; k <= segCount; k++) {
            const t = k / segCount;
            const pt = evalArchPoint(t, reach, archH, droop);
            rachisPts.push(pt);
            rachisRadii.push(L.rRachisBase * (1 - t * 0.74) + L.rRachisTip * t);
        }
        const rachisGeo = makeTaperedTube(rachisPts, rachisRadii, lodSeg(10, 6), lodSeg(6, 5));
        const rachisMesh = markNamedPart(makeMesh(`frond_${fIdx + 1}_rachis`, rachisGeo, matRachis));
        frondGrp.add(rachisMesh);

        const leafMat = isInner ? matLeafInner : matLeafOuter;
        const pairStations = isInner ? [0.24, 0.42, 0.60, 0.78] : [0.18, 0.34, 0.50, 0.66, 0.82];
        for (let pIdx = 0; pIdx < pairStations.length; pIdx++) {
            const t = pairStations[pIdx];
            const p0 = evalArchPoint(t, reach, archH, droop);
            const p1 = evalArchPoint(Math.min(1, t + 0.03), reach, archH, droop);
            const pitch = Math.atan2(-(p1[1] - p0[1]), Math.max(1e-4, p1[2] - p0[2]));
            const envelope = Math.sin(Math.pow(t, 0.78) * Math.PI * 0.94);
            const pLen = L.pinnaMaxLen * (isInner ? 0.76 : 1.0) * (0.42 + 0.74 * envelope);
            const pWid = pLen * (0.82 - 0.14 * t);
            const pThick = L.pinnaThick * (1.15 - 0.45 * t);

            for (const side of [-1, 1]) {
                const pinna = makeMesh(`frond_${fIdx + 1}_pinna_${pIdx + 1}_${side > 0 ? 'l' : 'r'}`, sharedPinnaGeo, leafMat);
                pinna.position.set(side * 0.004 * S, p0[1], p0[2]);
                pinna.rotation.order = 'YXZ';
                pinna.rotation.y = side > 0 ? -0.34 : (Math.PI + 0.34);
                pinna.rotation.x = side > 0 ? pitch * 0.85 : -pitch * 0.85;
                pinna.rotation.z = side > 0 ? (0.20 + (1 - t) * 0.12) : -(0.20 + (1 - t) * 0.12);
                pinna.scale.set(pLen, pThick, pWid);
                frondGrp.add(pinna);
            }
        }

        const tipPt = evalArchPoint(0.95, reach, archH, droop);
        const tipPrev = evalArchPoint(0.90, reach, archH, droop);
        const tipPitch = Math.atan2(-(tipPt[1] - tipPrev[1]), Math.max(1e-4, tipPt[2] - tipPrev[2]));
        const tipPinna = makeMesh(`frond_${fIdx + 1}_tip`, sharedPinnaGeo, leafMat);
        tipPinna.position.set(0, tipPt[1], tipPt[2] - 0.012 * S);
        tipPinna.rotation.order = 'YXZ';
        tipPinna.rotation.y = -Math.PI * 0.5;
        tipPinna.rotation.z = -tipPitch;
        tipPinna.scale.set(L.pinnaMaxLen * 0.52, L.pinnaThick * 0.75, L.pinnaMaxLen * 0.36);
        frondGrp.add(tipPinna);

        if (!isInner && sporeAnchors.length < 3) {
            const sPt = evalArchPoint(0.28, reach, archH, droop);
            const wx = sPt[2] * Math.sin(yawAngle);
            const wz = sPt[2] * Math.cos(yawAngle);
            sporeAnchors.push([wx, L.crownY + sPt[1] + 0.018 * S, wz]);
        }
    }
    sharedPinnaGeo.dispose();

    if (hasFiddleheadsAndSpores) {
        const fiddleSpecs = [
            { yaw: 0.45, h: 0.34 * S, curlR: 0.056 * S, lean: 0.08 * S },
            { yaw: 2.55, h: 0.28 * S, curlR: 0.048 * S, lean: 0.07 * S },
            { yaw: 4.45, h: 0.24 * S, curlR: 0.042 * S, lean: 0.06 * S }
        ];
        for (let ci = 0; ci < fiddleSpecs.length; ci++) {
            const fs = fiddleSpecs[ci];
            const fGrp = makeGroup(`fern_fiddlehead_grp_${ci + 1}`);
            fGrp.position.set(0, L.crownY + 0.01 * S, 0);
            fGrp.rotation.y = fs.yaw;
            animGroup.add(fGrp);

            const pts = [];
            const rads = [];
            const stemSteps = 4;
            for (let k = 0; k <= stemSteps; k++) {
                const u = k / stemSteps;
                pts.push([0, u * fs.h, fs.lean * Math.pow(u, 1.4)]);
                rads.push(L.rFiddle * (1.25 - 0.32 * u));
            }
            const curlCenterY = fs.h;
            const curlCenterZ = fs.lean + fs.curlR;
            const spiralSteps = 10;
            for (let s = 1; s <= spiralSteps; s++) {
                const v = s / spiralSteps;
                const theta = Math.PI + v * Math.PI * 2.15;
                const rr = fs.curlR * (1 - 0.68 * v);
                pts.push([0, curlCenterY + Math.sin(theta) * rr, curlCenterZ + Math.cos(theta) * rr]);
                rads.push(L.rFiddle * (0.92 - 0.55 * v));
            }
            const fiddleGeo = makeTaperedTube(pts, rads, lodSeg(14, 10), lodSeg(6, 5));
            const fiddleMesh = markNamedPart(makeMesh(`fern_fiddlehead_${ci + 1}`, fiddleGeo, matLeafInner));
            fGrp.add(fiddleMesh);
        }

        const sporeGeo = makeSmoothBlob(L.rSpore, {
            wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.06, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 71
        });
        const allSporePts = [
            ...sporeAnchors,
            [0.21 * S, L.moundH * 0.88, 0.16 * S],
            [-0.12 * S, L.crownY + 0.08 * S, 0.09 * S]
        ];
        for (let di = 0; di < allSporePts.length; di++) {
            const sp = allSporePts[di];
            const pod = markNamedPart(makeMesh(`fern_spore_dew_${di + 1}`, sporeGeo, matSpore, false));
            pod.position.set(sp[0], sp[1], sp[2]);
            const sc = 0.82 + (di % 3) * 0.16;
            pod.scale.set(sc, sc, sc);
            animGroup.add(pod);
        }
        sporeGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.crownY + L.rCrown * 0.65, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_fern_clump', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider([moundMesh, crownMesh], { name: 'col_fern_base', type: 'sphere', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}