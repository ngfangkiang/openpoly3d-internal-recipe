// Asset: mountain_peak | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi alpine mountain peak diorama with layered snow caps, rocky crags, pine grove, alpine stream, and summit beacon.
// Pure parametric Three.js recipe for OpenPoly3D V1.0 micro-kernel.

export const meta = {
    id: 'mountain_peak',
    name: 'Stylized Alpine Mountain Peak',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_diorama', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['mountain', 'peak', 'alpine', 'nature', 'rock', 'snow', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'alpine_winter', options: ['alpine_winter', 'autumn_crag', 'emerald_summit', 'volcanic_ridge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        peakHeight: { type: 'number', group: 'proportion', default: 6.0, min: 4.8, max: 7.6, step: 0.4 },
        hasSummitBeaconAndPines: { type: 'boolean', group: 'structure', default: true },
        hasAlpineStream: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Snow Peak', values: { season: 'alpine_winter', accentColor: '', peakHeight: 6.0, hasSummitBeaconAndPines: true, hasAlpineStream: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Foothill Crag', values: { season: 'emerald_summit', accentColor: '', peakHeight: 4.8, hasSummitBeaconAndPines: false, hasAlpineStream: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Matterhorn Spire', values: { season: 'alpine_winter', accentColor: '', peakHeight: 7.6, hasSummitBeaconAndPines: true, hasAlpineStream: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Beacon Peak', values: { season: 'alpine_winter', accentColor: '#FF9E2C', peakHeight: 6.4, hasSummitBeaconAndPines: true, hasAlpineStream: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Dry Ridge', values: { season: 'autumn_crag', accentColor: '#FF9E2C', peakHeight: 5.6, hasSummitBeaconAndPines: true, hasAlpineStream: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alpine_pine_cluster', 'wooden_trail_bridge', 'mountain_basecamp_tent', 'boulder_cairn_scatter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeSmoothBlob, makeSubdividedSheet, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['alpine_winter', 'autumn_crag', 'emerald_summit', 'volcanic_ridge'], 'alpine_winter');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const peakHeight = clamp(options.peakHeight, 4.8, 7.6, 6.0);
    const hasSummitBeaconAndPines = options.hasSummitBeaconAndPines !== undefined ? Boolean(options.hasSummitBeaconAndPines) : true;
    const hasAlpineStream = options.hasAlpineStream !== undefined ? Boolean(options.hasAlpineStream) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, peakHeight, hasSummitBeaconAndPines, hasAlpineStream, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        alpine_winter: {
            rock: '#78818D', slate: '#525A66', snow: '#EEF5FB', turf: '#4E9A48',
            pine: '#2D6B42', wood: '#8B5E34', water: '#3FA7D6', flag: '#C93B4B', glow: '#FF9E2C'
        },
        autumn_crag: {
            rock: '#82776E', slate: '#59524C', snow: '#F4F1EB', turf: '#9A8B3C',
            pine: '#C4682D', wood: '#734B28', water: '#469BB8', flag: '#D9533B', glow: '#FFAE38'
        },
        emerald_summit: {
            rock: '#707B7E', slate: '#4B5459', snow: '#E9F2F5', turf: '#56A846',
            pine: '#2E7D46', wood: '#94663B', water: '#2FB5C9', flag: '#2F6FD6', glow: '#00E5FF'
        },
        volcanic_ridge: {
            rock: '#4C4A50', slate: '#313036', snow: '#9BA2AB', turf: '#5D614B',
            pine: '#3E5238', wood: '#5A3E2A', water: '#FF6B2B', flag: '#E04438', glow: '#FF7B1C'
        }
    };
    const pal = PALETTES[season] || PALETTES.alpine_winter;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 3.15 * S,
        plinthH: 0.34 * S,
        turfH: 0.14 * S,
        peakH: peakHeight * S,
        rMainBase: 2.05 * S,
        rLeftBase: 1.28 * S,
        rRightBase: 1.18 * S,
        leftPeakH: peakHeight * 0.64 * S,
        rightPeakH: peakHeight * 0.54 * S,
        snowStartT: 0.56,
        rPool: 0.68 * S,
        hasSummitBeaconAndPines,
        hasAlpineStream
    });

    const matRock = makeMat('mat_peak_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSlate = makeMat('mat_peak_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matSnow = makeMat('mat_peak_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.54, metalness: 0.02, clearcoat: 0.14, clearcoatRoughness: 0.42
    });
    const matTurf = makeMat('mat_peak_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.84, metalness: 0.02
    });
    const matPine = makeMat('mat_peak_pine', 'primary_surface', {
        color: pal.pine, roughness: 0.78, metalness: 0.02
    });
    const matWood = makeMat('mat_peak_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'bark'
    });
    const matBrass = makeMat('mat_peak_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlag = makeMat('mat_peak_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matWater = makeMat('mat_peak_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.16, clearcoat: 0.45, clearcoatRoughness: 0.12
    });
    const matFoam = makeMat('mat_peak_foam', 'secondary_trim', {
        color: '#F4FAFF', roughness: 0.46, metalness: 0.02
    });
    const matBeacon = makeMat('mat_peak_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const signDecalMat = makeCanvasDecal('mat_peak_trail_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#5C3D22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);

        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.18, h * 0.56);
        ctx2d.lineTo(w * 0.42, h * 0.20);
        ctx2d.lineTo(w * 0.62, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = '#C9D8E8';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.46, h * 0.56);
        ctx2d.lineTo(w * 0.68, h * 0.26);
        ctx2d.lineTo(w * 0.84, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SUMMIT 3420M', w * 0.5, h * 0.80, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.alpine_winter;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_peak_rock) matByName.mat_peak_rock.color.set(p.rock);
        if (matByName.mat_peak_slate) matByName.mat_peak_slate.color.set(p.slate);
        if (matByName.mat_peak_snow) matByName.mat_peak_snow.color.set(p.snow);
        if (matByName.mat_peak_turf) matByName.mat_peak_turf.color.set(p.turf);
        if (matByName.mat_peak_pine) matByName.mat_peak_pine.color.set(p.pine);
        if (matByName.mat_peak_wood) matByName.mat_peak_wood.color.set(p.wood);
        if (matByName.mat_peak_water) matByName.mat_peak_water.color.set(p.water);
        if (matByName.mat_peak_flag) matByName.mat_peak_flag.color.set(p.flag);
        if (matByName.mat_peak_beacon) {
            matByName.mat_peak_beacon.color.set(g);
            setDayEmissive(matByName.mat_peak_beacon, g, 0.24);
            setNightEmissive(matByName.mat_peak_beacon, g, 1.55);
        }
    });

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.92, 0],
        [L.rPlinth, L.plinthH * 0.36],
        [L.rPlinth * 0.96, L.plinthH],
        [0, L.plinthH]
    ], 12)));
    const plinth = markNamedPart(makeMesh('peak_bedrock_plinth', plinthGeo, matSlate));
    animGroup.add(plinth);

    const turfY0 = L.plinthH - 0.02 * S;
    const turfGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.91, 0],
        [L.rPlinth * 0.89, L.turfH * 0.65],
        [L.rPlinth * 0.83, L.turfH],
        [0, L.turfH]
    ], 12)));
    const turfCap = markNamedPart(makeMesh('peak_meadow_deck', turfGeo, matTurf));
    turfCap.position.set(0, turfY0, 0);
    animGroup.add(turfCap);

    const deckY = turfY0 + L.turfH;

    const makeRidgeProfile = (ptsCount, ridgeAmp, phase) => {
        const pts = [];
        for (let i = 0; i < ptsCount; i++) {
            const ang = (i / ptsCount) * Math.PI * 2 + phase;
            const r = 1.0 + ridgeAmp * Math.cos(ang * 3 + phase) + ridgeAmp * 0.45 * Math.sin(ang * 5 - phase);
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const buildSpireWithSnow = (prefix, posX, posZ, baseR, height, twistDeg, phase, ridgeAmp, snowFrac) => {
        const prof = makeRidgeProfile(10, ridgeAmp, phase);
        const path = [
            [0, -0.06 * S, 0],
            [0.06 * S * Math.cos(phase), height * 0.34, 0.05 * S * Math.sin(phase)],
            [-0.04 * S * Math.sin(phase), height * 0.70, 0.03 * S * Math.cos(phase)],
            [0, height, 0]
        ];
        const stations = [
            { t: 0.0, profile: prof, scaleX: baseR * 1.04, scaleY: baseR * 0.96, twistDeg: 0 },
            { t: 0.32, profile: prof, scaleX: baseR * 0.76, scaleY: baseR * 0.72, twistDeg: twistDeg * 0.35 },
            { t: 0.65, profile: prof, scaleX: baseR * 0.42, scaleY: baseR * 0.39, twistDeg: twistDeg * 0.72 },
            { t: 0.90, profile: prof, scaleX: baseR * 0.16, scaleY: baseR * 0.15, twistDeg: twistDeg * 0.92 },
            { t: 1.0, profile: prof, scaleX: 0.05 * S, scaleY: 0.05 * S, twistDeg }
        ];
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(path, stations, {
            tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false
        })));
        const rockMesh = markNamedPart(makeMesh(`${prefix}_rock`, rockGeo, matRock));
        rockMesh.position.set(posX, deckY - 0.04 * S, posZ);
        animGroup.add(rockMesh);

        const snowBaseY = height * snowFrac;
        const snowPath = [
            [-0.03 * S * Math.sin(phase), snowBaseY, 0.02 * S * Math.cos(phase)],
            [-0.015 * S * Math.sin(phase), snowBaseY + (height - snowBaseY) * 0.55, 0.01 * S * Math.cos(phase)],
            [0, height + 0.05 * S, 0]
        ];
        const rAtSnow = baseR * (1 - snowFrac * 0.84) * 1.08;
        const snowProf = makeRidgeProfile(10, ridgeAmp * 1.15, phase);
        const snowStations = [
            { t: 0.0, profile: snowProf, scaleX: rAtSnow * 1.02, scaleY: rAtSnow * 0.98, twistDeg: twistDeg * snowFrac },
            { t: 0.48, profile: snowProf, scaleX: rAtSnow * 0.58, scaleY: rAtSnow * 0.55, twistDeg: twistDeg * (snowFrac + (1 - snowFrac) * 0.5) },
            { t: 0.86, profile: snowProf, scaleX: rAtSnow * 0.22, scaleY: rAtSnow * 0.20, twistDeg: twistDeg * 0.94 },
            { t: 1.0, profile: snowProf, scaleX: 0.055 * S, scaleY: 0.055 * S, twistDeg }
        ];
        const snowGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(snowPath, snowStations, {
            tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false
        })));
        const snowMesh = markNamedPart(makeMesh(`${prefix}_snow_cap`, snowGeo, matSnow));
        snowMesh.position.set(posX, deckY - 0.04 * S, posZ);
        animGroup.add(snowMesh);

        return { rockMesh, snowMesh };
    };

    const mainPeak = buildSpireWithSnow('peak_main_spire', -0.08 * S, -0.18 * S, L.rMainBase, L.peakH, 24, 0.35, 0.18, L.snowStartT);
    const leftPeak = buildSpireWithSnow('peak_shoulder_l', -1.22 * S, -0.52 * S, L.rLeftBase, L.leftPeakH, -18, 1.45, 0.20, 0.62);
    const rightPeak = buildSpireWithSnow('peak_crag_r', 1.18 * S, -0.68 * S, L.rRightBase, L.rightPeakH, 16, 2.55, 0.22, 0.66);

    const boulderConfigs = [
        [1, -1.68 * S, 0.56 * S, 0.54 * S, 0.46 * S, 0.48 * S, 0.04],
        [2, -0.82 * S, 1.54 * S, 0.44 * S, 0.34 * S, 0.40 * S, -0.05],
        [3, 1.56 * S, 0.42 * S, 0.52 * S, 0.42 * S, 0.46 * S, 0.06],
        [4, 0.22 * S, -1.88 * S, 0.64 * S, 0.54 * S, 0.52 * S, -0.04],
        [5, -1.35 * S, -1.48 * S, 0.56 * S, 0.48 * S, 0.50 * S, 0.05],
        [6, 1.24 * S, -1.52 * S, 0.50 * S, 0.44 * S, 0.44 * S, -0.06]
    ];
    for (const [bi, bx, bz, rx, ry, rz, tilt] of boulderConfigs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(1.0, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: rx, scaleY: ry, scaleZ: rz, seed: 100 + bi * 17
        })));
        const bMesh = makeMesh(`peak_boulder_${bi}`, bGeo, bi % 2 === 0 ? matSlate : matRock);
        bMesh.position.set(bx, deckY + ry * 0.52, bz);
        bMesh.rotation.set(tilt, rand() * Math.PI * 2, -tilt * 0.7);
        animGroup.add(bMesh);
    }

    const stepSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.4));
    const trailSteps = [
        [-0.32 * S, 0.05 * S, 2.18 * S, 0.18],
        [-0.58 * S, 0.11 * S, 1.72 * S, 0.35],
        [-0.86 * S, 0.24 * S, 1.28 * S, 0.52],
        [-1.06 * S, 0.48 * S, 0.82 * S, 0.64],
        [-1.14 * S, 0.78 * S, 0.34 * S, 0.42]
    ];
    for (const [si, [sx, sy, sz, sry]] of trailSteps.entries()) {
        const slab = makeMesh(`trail_step_${si + 1}`, stepSlabGeo, matSlate);
        slab.position.set(sx, deckY + sy, sz);
        slab.rotation.set(0.03 * (rand() - 0.5), sry, 0.03 * (rand() - 0.5));
        animGroup.add(slab);
    }
    stepSlabGeo.dispose();

    const ledgeY = deckY + L.peakH * 0.24;
    const ledgeShelf = markNamedPart(makeMesh('peak_overlook_ledge', bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(1.16 * S, 0.34 * S, 1.06 * S, 0.08 * S, 2, 2.3, 0.88))), matSlate));
    ledgeShelf.position.set(-1.12 * S, ledgeY, 0.26 * S);
    ledgeShelf.rotation.y = 0.28;
    animGroup.add(ledgeShelf);

    if (L.hasAlpineStream) {
        const poolX = 0.96 * S;
        const poolZ = 1.24 * S;

        const poolRimGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [L.rPool * 1.18, 0],
            [L.rPool * 1.14, 0.14 * S],
            [L.rPool * 0.94, 0.16 * S],
            [L.rPool * 0.88, 0.04 * S],
            [0, 0.04 * S]
        ], 12)));
        const poolRim = markNamedPart(makeMesh('alpine_pool_basin', poolRimGeo, matSlate));
        poolRim.position.set(poolX, deckY - 0.02 * S, poolZ);
        animGroup.add(poolRim);

        const poolWaterGeo = makeLatheProfile([
            [0, 0],
            [L.rPool * 0.95, 0],
            [L.rPool * 0.95, 0.09 * S],
            [0, 0.09 * S]
        ], 12);
        const poolWater = markNamedPart(makeMesh('alpine_pool_water', poolWaterGeo, matWater, false));
        poolWater.position.set(poolX, deckY + 0.03 * S, poolZ);
        animGroup.add(poolWater);

        const streamPts = [
            [0.34 * S, deckY + L.peakH * 0.44, 0.22 * S],
            [0.54 * S, deckY + L.peakH * 0.30, 0.56 * S],
            [0.72 * S, deckY + L.peakH * 0.16, 0.82 * S],
            [0.84 * S, deckY + 0.48 * S, 1.02 * S],
            [poolX - 0.06 * S, deckY + 0.09 * S, poolZ - 0.10 * S]
        ];
        const streamGeo = makeTaperedTube(streamPts, [0.09 * S, 0.13 * S, 0.16 * S, 0.20 * S, 0.24 * S], 14, 8, {
            profile: 'ribbon', aspect: 0.42, normalHint: [0.5, 0.6, 0.6]
        });
        const waterfall = markNamedPart(makeMesh('alpine_waterfall_stream', streamGeo, matWater, false));
        animGroup.add(waterfall);

        const foamGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.25, seed: 404 });
        for (const [fi, fx, fy, fz, fsc] of [
            [1, poolX - 0.08 * S, deckY + 0.14 * S, poolZ - 0.14 * S, 1.0],
            [2, poolX + 0.12 * S, deckY + 0.12 * S, poolZ - 0.22 * S, 0.76],
            [3, poolX - 0.22 * S, deckY + 0.12 * S, poolZ + 0.04 * S, 0.72]
        ]) {
            const foam = makeMesh(`waterfall_foam_${fi}`, foamGeo, matFoam, false);
            foam.position.set(fx, fy, fz);
            foam.scale.setScalar(fsc);
            animGroup.add(foam);
        }
        foamGeo.dispose();

        const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.0, seed: 512 })));
        for (let pi = 0; pi < 5; pi++) {
            const pang = -0.6 + pi * 0.92;
            const peb = makeMesh(`pool_pebble_${pi + 1}`, pebbleGeo, pi % 2 === 0 ? matRock : matSlate);
            peb.position.set(poolX + Math.cos(pang) * (L.rPool * 1.06), deckY + 0.08 * S, poolZ + Math.sin(pang) * (L.rPool * 1.06));
            peb.rotation.y = pang;
            animGroup.add(peb);
        }
        pebbleGeo.dispose();
    }

    if (L.hasSummitBeaconAndPines) {
        const cairnX = -1.16 * S;
        const cairnY = ledgeY + 0.15 * S;
        const cairnZ = 0.28 * S;

        for (const [ci, cr, ch, cy] of [
            [1, 0.28 * S, 0.14 * S, 0.06 * S],
            [2, 0.21 * S, 0.12 * S, 0.18 * S],
            [3, 0.14 * S, 0.10 * S, 0.28 * S]
        ]) {
            const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(1.0, {
                wSeg: 7, hSeg: 5, amp: 0.12, scaleX: cr, scaleY: ch * 0.65, scaleZ: cr * 0.92, seed: 600 + ci * 13
            })));
            const stone = makeMesh(`summit_cairn_stone_${ci}`, stoneGeo, ci === 2 ? matSlate : matRock);
            stone.position.set(cairnX + (ci === 2 ? 0.02 * S : 0), cairnY + cy, cairnZ);
            animGroup.add(stone);
        }

        const postBase = [cairnX + 0.26 * S, cairnY - 0.04 * S, cairnZ + 0.10 * S];
        const postTop = [cairnX + 0.26 * S, cairnY + 1.18 * S, cairnZ + 0.10 * S];
        const beaconPost = markNamedPart(makeStrutBetween('summit_beacon_post', postBase, postTop, [0.055 * S, 0.042 * S], matWood, { parent: animGroup, embed: 0.04 * S }));
        const armEnd = [cairnX + 0.26 * S, cairnY + 1.04 * S, cairnZ + 0.46 * S];
        makeStrutBetween('beacon_lantern_arm', [cairnX + 0.26 * S, cairnY + 1.04 * S, cairnZ + 0.10 * S], armEnd, 0.026 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('beacon_arm_brace', [cairnX + 0.26 * S, cairnY + 0.80 * S, cairnZ + 0.10 * S], [cairnX + 0.26 * S, cairnY + 1.04 * S, cairnZ + 0.34 * S], 0.02 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const lanternY = cairnY + 0.84 * S;
        const lanternCap = makeMesh('beacon_lantern_cap', makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.10 * S, 0.09 * S], [0.03 * S, 0.14 * S], [0, 0.14 * S]
        ], 8), matBrass);
        lanternCap.position.set(armEnd[0], lanternY + 0.08 * S, armEnd[2]);
        const lanternCore = markNamedPart(makeMesh('beacon_lantern_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 2, 2.4), matBeacon, false));
        lanternCore.position.set(armEnd[0], lanternY, armEnd[2]);
        const lanternBase = makeMesh('beacon_lantern_base', makeRoundedBox(0.18 * S, 0.06 * S, 0.18 * S, 0.02 * S, 1, 2.5), matBrass);
        lanternBase.position.set(armEnd[0], lanternY - 0.10 * S, armEnd[2]);
        animGroup.add(lanternCap, lanternCore, lanternBase);
        makeStrutBetween('beacon_lantern_link', armEnd, [armEnd[0], lanternY + 0.20 * S, armEnd[2]], 0.015 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const flagGeo = makeSubdividedSheet(0.54 * S, 0.24 * S, 0.014 * S, {
            segX: 6, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 0.72, wrapCurvX: 0.65, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        });
        const summitFlag = markNamedPart(makeMesh('summit_pennant_flag', flagGeo, matFlag));
        summitFlag.position.set(postTop[0] + 0.02 * S, postTop[1] - 0.04 * S, postTop[2]);
        summitFlag.rotation.y = 0.22;
        animGroup.add(summitFlag);
        void beaconPost;

        const signX = -1.08 * S;
        const signZ = 1.96 * S;
        makeStrutBetween('trail_sign_post', [signX, deckY - 0.05 * S, signZ], [signX, deckY + 0.88 * S, signZ], [0.048 * S, 0.042 * S], matWood, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('trail_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.38 * S, 0.08 * S, 0.02 * S, 2, 2.5)), matWood));
        signBoard.position.set(signX, deckY + 0.72 * S, signZ + 0.05 * S);
        signBoard.rotation.y = 0.26;
        animGroup.add(signBoard);
        mountSurfaceDecal('trail_sign_plaque', signBoard, signDecalMat, [0.68 * S, 0.32 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const buildAlpinePine = (idx, px, pz, treeH) => {
            const trunkH = treeH * 0.36;
            const trunkGeo = makeLatheProfile([
                [0, 0], [0.12 * S, 0], [0.075 * S, trunkH * 0.45], [0.055 * S, trunkH], [0, trunkH]
            ], 7);
            const trunk = makeMesh(`alpine_pine_trunk_${idx}`, trunkGeo, matWood);
            trunk.position.set(px, deckY - 0.03 * S, pz);
            animGroup.add(trunk);

            const tiers = [
                { y: trunkH * 0.72, r: treeH * 0.34, h: treeH * 0.38 },
                { y: trunkH * 0.72 + treeH * 0.26, r: treeH * 0.26, h: treeH * 0.34 },
                { y: trunkH * 0.72 + treeH * 0.50, r: treeH * 0.17, h: treeH * 0.30 }
            ];
            for (const [ti, tier] of tiers.entries()) {
                const boughGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                    [0, 0],
                    [tier.r, 0.02 * S],
                    [tier.r * 0.74, tier.h * 0.38],
                    [tier.r * 0.34, tier.h * 0.76],
                    [0.02 * S, tier.h],
                    [0, tier.h]
                ], 7)));
                const bough = makeMesh(`alpine_pine_${idx}_tier_${ti + 1}`, boughGeo, matPine);
                bough.position.set(px, deckY + tier.y, pz);
                bough.rotation.y = idx * 0.9 + ti * 0.65;
                animGroup.add(bough);
            }
        };

        const pineSpots = [
            [1, -1.96 * S, 1.18 * S, 1.28 * S],
            [2, -2.18 * S, 0.36 * S, 1.04 * S],
            [3, 1.98 * S, 0.96 * S, 1.22 * S],
            [4, 2.08 * S, -0.18 * S, 1.08 * S],
            [5, -0.76 * S, -2.06 * S, 1.32 * S],
            [6, 0.88 * S, -1.98 * S, 1.16 * S]
        ];
        for (const [pi, px, pz, th] of pineSpots) {
            buildAlpinePine(pi, px, pz, th);
        }
    }

    addSocket('front_entry', animGroup, [-0.32 * S, deckY, L.rPlinth * 0.84], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-0.08 * S, deckY + L.peakH + 0.04 * S, -0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_peak_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([mainPeak.rockMesh, mainPeak.snowMesh], { name: 'col_peak_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([leftPeak.rockMesh, rightPeak.rockMesh], { name: 'col_peak_shoulders', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}