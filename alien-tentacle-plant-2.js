// Asset: alien_tentacle_plant | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi bioluminescent tentacle flora with porous basalt mound, cupped tentacles, and spore crown.
export const meta = {
    id: 'alien_tentacle_plant',
    name: 'Alien Tentacle Plant',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'organic_tentacles', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'exoplanet', 'plant', 'tentacle', 'flora', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nebula_violet', options: ['nebula_violet', 'acid_jade', 'abyssal_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentacleCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        tentacleReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasSporeCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nebula Bloom',
            values: { colorway: 'nebula_violet', accentColor: '', tentacleCount: 5, tentacleReach: 1.0, hasSporeCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Acid Sprout',
            values: { colorway: 'acid_jade', accentColor: '', tentacleCount: 3, tentacleReach: 0.8, hasSporeCrown: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Elder Crimson Hydra',
            values: { colorway: 'abyssal_crimson', accentColor: '', tentacleCount: 7, tentacleReach: 1.25, hasSporeCrown: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Night',
            values: { colorway: 'nebula_violet', accentColor: '#00E5FF', tentacleCount: 5, tentacleReach: 1.05, hasSporeCrown: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sprawling Jade Lasher',
            values: { colorway: 'acid_jade', accentColor: '#FF3B6B', tentacleCount: 6, tentacleReach: 1.15, hasSporeCrown: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_pod', 'bioluminescent_fungal_tree', 'alien_mineral_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCurvedPatch, makeImplicitBlob, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        inferWorldTerrainRoleProfile, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nebula_violet', 'acid_jade', 'abyssal_crimson'], 'nebula_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentacleCount = clampInt(options.tentacleCount, 3, 7, 5);
    const tentacleReach = clamp(options.tentacleReach, 0.75, 1.25, 1.0);
    const hasSporeCrown = options.hasSporeCrown !== undefined ? Boolean(options.hasSporeCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, tentacleCount, tentacleReach, hasSporeCrown, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nebula_violet: {
            calyx: '#6A3B9E',
            tentacle: '#8B4BC4',
            sepal: '#2E2A4F',
            sucker: '#E8A8D8',
            soil: '#3D3B4C',
            rock: '#4F4C63',
            chitin: '#252236',
            glow: '#00E5FF'
        },
        acid_jade: {
            calyx: '#2F8F6B',
            tentacle: '#44B87E',
            sepal: '#1F4B43',
            sucker: '#D9F09E',
            soil: '#36413E',
            rock: '#4A5954',
            chitin: '#1D2B27',
            glow: '#B8FF2C'
        },
        abyssal_crimson: {
            calyx: '#9B2D48',
            tentacle: '#C43D5C',
            sepal: '#451C2D',
            sucker: '#F2B6A0',
            soil: '#3F3238',
            rock: '#57454D',
            chitin: '#2B1B22',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nebula_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMound: 1.08 * S,
        moundH: 0.28 * S,
        calyxBaseY: 0.20 * S,
        calyxH: 0.92 * S,
        calyxTopY: 1.12 * S,
        rCalyxBase: 0.44 * S,
        rCalyxBelly: 0.50 * S,
        rCalyxWaist: 0.34 * S,
        rCalyxLip: 0.42 * S,
        mawY: 1.04 * S,
        reach: tentacleReach * S,
        tentacleCount,
        hasSporeCrown
    });

    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_alien_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matCalyx = makeMat('mat_alien_calyx', 'organic_skin', {
        color: pal.calyx, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matTentacle = makeMat('mat_alien_tentacle', 'primary_surface', {
        color: pal.tentacle, roughness: 0.40, metalness: 0.05, microKind: 'scales', aoMode: 'warm'
    });
    const matSepal = makeMat('mat_alien_sepal', 'cloth_accent', {
        color: pal.sepal, roughness: 0.68, metalness: 0.04, microKind: 'bark'
    });
    const matSucker = makeMat('mat_alien_sucker', 'secondary_trim', {
        color: pal.sucker, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matChitin = makeMat('mat_alien_chitin', 'metal_hardware', {
        color: pal.chitin, roughness: 0.24, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGlow = makeMat('mat_alien_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.72, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nebula_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_rock) matByName.mat_alien_rock.color.set(p.rock);
        if (matByName.mat_alien_calyx) matByName.mat_alien_calyx.color.set(p.calyx);
        if (matByName.mat_alien_tentacle) matByName.mat_alien_tentacle.color.set(p.tentacle);
        if (matByName.mat_alien_sepal) matByName.mat_alien_sepal.color.set(p.sepal);
        if (matByName.mat_alien_sucker) matByName.mat_alien_sucker.color.set(p.sucker);
        if (matByName.mat_alien_chitin) matByName.mat_alien_chitin.color.set(p.chitin);
        if (matByName.mat_alien_glow) {
            matByName.mat_alien_glow.color.set(g);
            setDayEmissive(matByName.mat_alien_glow, g, 0.28);
            setNightEmissive(matByName.mat_alien_glow, g, 1.55);
        }
    });

    const evalCurvePt = (pts, t) => {
        const segs = pts.length - 1;
        const scaled = t * segs;
        const idx = Math.min(segs - 1, Math.floor(scaled));
        const u = scaled - idx;
        const a = pts[idx], b = pts[idx + 1];
        return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
    };

    const moundProfile = [
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound * 1.02, L.moundH * 0.24],
        [L.rMound * 0.94, L.moundH * 0.62],
        [L.rMound * 0.72, L.moundH * 0.92],
        [L.rMound * 0.36, L.moundH],
        [0, L.moundH * 0.96]
    ];
    const moundMesh = markNamedPart(makeMesh('alien_soil_mound', makeLatheProfile(moundProfile, lodSeg(18, 12)), matSoil));
    animGroup.add(moundMesh);

    const rimStoneGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.18 * S, 0.08 * S, -0.06 * S], b: [-0.04 * S, 0.34 * S, 0.02 * S], r: 0.14 * S },
        { op: 'add', a: [-0.04 * S, 0.34 * S, 0.02 * S], b: [0.16 * S, 0.26 * S, 0.08 * S], r: 0.12 * S },
        { op: 'add', a: [0.16 * S, 0.26 * S, 0.08 * S], b: [0.22 * S, 0.06 * S, 0.06 * S], r: 0.13 * S },
        { op: 'sub', pos: [0.02 * S, 0.14 * S, 0.02 * S], r: 0.11 * S }
    ], { resolution: 18, blend: 0.06 * S, noiseAmp: 0.015 * S, seed: 17 }));
    const porousArch = markNamedPart(makeMesh('alien_porous_arch', bakeConvexEdgeHighlight(rimStoneGeo, 0.12), matRock));
    porousArch.position.set(0.58 * S, L.moundH * 0.42, -0.34 * S);
    porousArch.rotation.y = -0.62;
    animGroup.add(porousArch);

    const boulderConfigs = [
        [1, -0.64 * S, 0.42 * S, 0.20 * S, 1.25, 0.72, 1.05, 0.3],
        [2, 0.56 * S, 0.52 * S, 0.17 * S, 1.15, 0.68, 1.2, -0.5],
        [3, -0.52 * S, -0.58 * S, 0.22 * S, 1.3, 0.78, 0.95, 1.1],
        [4, 0.18 * S, -0.74 * S, 0.16 * S, 1.1, 0.7, 1.15, 0.8]
    ];
    for (const [bi, bx, bz, rB, sx, sy, sz, ry] of boulderConfigs) {
        const bGeo = makeFaceted(makeSmoothBlob(rB, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + bi }));
        const bMesh = makeMesh(`alien_boulder_${bi}`, bakeConvexEdgeHighlight(bGeo, 0.1), matRock);
        bMesh.position.set(bx, L.moundH * 0.62 + rB * sy * 0.28, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.12, ry, (rand() - 0.5) * 0.12);
        animGroup.add(bMesh);
    }

    const runeStone = markNamedPart(makeMesh('alien_lichen_stone', makeRoundedBox(0.32 * S, 0.26 * S, 0.20 * S, 0.045 * S, 2, 2.4, 0.86), matRock));
    runeStone.position.set(-0.24 * S, L.moundH * 0.78 + 0.10 * S, 0.66 * S);
    runeStone.rotation.set(-0.18, 0.24, 0.06);
    animGroup.add(runeStone);

    const lichenDecalMat = makeCanvasDecal('mat_alien_lichen_glyph', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.chitin;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.5 + Math.sin(a) * h * 0.34);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.2 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });
    mountSurfaceDecal('alien_lichen_decal', runeStone, lichenDecalMat, [0.18 * S, 0.18 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const calyxProfile = [
        [0, 0],
        [L.rCalyxBase * 0.92, 0.02 * S],
        [L.rCalyxBelly, L.calyxH * 0.28],
        [L.rCalyxBelly * 0.96, L.calyxH * 0.52],
        [L.rCalyxWaist, L.calyxH * 0.76],
        [L.rCalyxLip, L.calyxH * 0.94],
        [L.rCalyxLip * 0.88, L.calyxH * 1.02],
        [L.rCalyxWaist * 0.62, L.calyxH * 0.90],
        [L.rCalyxWaist * 0.42, L.calyxH * 0.70],
        [0, L.calyxH * 0.66]
    ];
    const calyxMesh = markNamedPart(makeMesh('alien_calyx_bulb', makeLatheProfile(calyxProfile, lodSeg(20, 14)), matCalyx));
    calyxMesh.position.set(0, L.calyxBaseY, 0);
    animGroup.add(calyxMesh);

    const lipRingProfile = [
        [0, -0.04 * S],
        [L.rCalyxLip * 0.72, -0.04 * S],
        [L.rCalyxLip * 1.06, 0.01 * S],
        [L.rCalyxLip * 1.04, 0.08 * S],
        [L.rCalyxLip * 0.82, 0.10 * S],
        [L.rCalyxLip * 0.64, 0.03 * S],
        [0, 0.01 * S]
    ];
    const lipMesh = markNamedPart(makeMesh('alien_calyx_lip', makeLatheProfile(lipRingProfile, lodSeg(18, 12)), matSucker));
    lipMesh.position.set(0, L.calyxTopY - 0.04 * S, 0);
    animGroup.add(lipMesh);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.mawY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.75 }
    }));
    const nectarCore = markNamedPart(makeMesh('alien_nectar_core', makeSmoothBlob(0.16 * S, { wSeg: 12, hSeg: 10, amp: 0.12, scaleX: 1.0, scaleY: 1.28, scaleZ: 1.0, seed: 7 }), matGlow));
    nectarCore.position.set(0, 0.03 * S, 0);
    corePivot.add(nectarCore);

    for (let si = 0; si < 3; si++) {
        const sAng = (si / 3) * Math.PI * 2 + 0.4;
        const fPts = [
            [Math.cos(sAng) * 0.16 * S, -0.14 * S, Math.sin(sAng) * 0.16 * S],
            [Math.cos(sAng) * 0.18 * S, -0.02 * S, Math.sin(sAng) * 0.18 * S],
            [Math.cos(sAng) * 0.10 * S, 0.12 * S, Math.sin(sAng) * 0.10 * S]
        ];
        const fil = makeMesh(`alien_stamen_${si + 1}`, makeTaperedTube(fPts, [0.022 * S, 0.018 * S, 0.014 * S], 8, 6), matChitin);
        corePivot.add(fil);
    }

    const sepalGeo = makeCurvedPatch(0.36 * S, 0.50 * S, 0.055 * S, 0.24, 0.34, { segX: 6, segY: 6, oval: 0.85 });
    for (let li = 0; li < 5; li++) {
        const ang = (li / 5) * Math.PI * 2 + 0.25;
        const sepal = makeMesh(`alien_sepal_${li + 1}`, sepalGeo, matSepal);
        sepal.position.set(Math.sin(ang) * L.rCalyxBelly * 0.88, L.calyxBaseY + L.calyxH * 0.42, Math.cos(ang) * L.rCalyxBelly * 0.88);
        sepal.rotation.set(0.46 + (rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
        animGroup.add(sepal);
    }
    sepalGeo.dispose();

    for (let ri = 0; ri < 5; ri++) {
        const rAng = (ri / 5) * Math.PI * 2 + 0.58 + (rand() - 0.5) * 0.14;
        const rCos = Math.cos(rAng), rSin = Math.sin(rAng);
        const rootPts = [
            [rSin * (L.rCalyxBase * 0.68), L.calyxBaseY + 0.26 * S, rCos * (L.rCalyxBase * 0.68)],
            [rSin * (L.rCalyxBase * 1.18), L.calyxBaseY + 0.18 * S, rCos * (L.rCalyxBase * 1.18)],
            [rSin * (L.rMound * 0.74), L.moundH * 0.72, rCos * (L.rMound * 0.74)],
            [rSin * (L.rMound * 0.88), L.moundH * 0.26, rCos * (L.rMound * 0.88)]
        ];
        const rootMesh = makeMesh(`alien_root_${ri + 1}`, makeTaperedTube(rootPts, [0.085 * S, 0.072 * S, 0.052 * S, 0.028 * S], 10, 7), matSepal);
        animGroup.add(rootMesh);
    }

    const suckerProfile = [
        [0, -0.015 * S],
        [0.036 * S, -0.012 * S],
        [0.044 * S, 0.012 * S],
        [0.036 * S, 0.024 * S],
        [0.022 * S, 0.010 * S],
        [0, 0.008 * S]
    ];
    const suckerGeo = makeLatheProfile(suckerProfile, 8);
    const tipBulbGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.1, scaleX: 0.95, scaleY: 1.35, scaleZ: 0.95, seed: 42 });
    const spineGeo = makeLatheProfile([[0, 0], [0.028 * S, 0.005 * S], [0.016 * S, 0.055 * S], [0, 0.095 * S]], 6);
    const upVec = new THREE.Vector3(0, 1, 0);

    for (let ti = 0; ti < L.tentacleCount; ti++) {
        const az = (ti / L.tentacleCount) * Math.PI * 2 + 0.32 + (rand() - 0.5) * 0.14;
        const isHigh = ti % 2 === 0;
        const reachMul = (isHigh ? 1.02 : 0.88) * L.reach;
        const heightMul = (isHigh ? 1.12 : 0.82) * S;
        const curlSign = ti % 2 === 0 ? 1 : -1;
        const sinA = Math.sin(az), cosA = Math.cos(az);
        const tanX = cosA * curlSign, tanZ = -sinA * curlSign;

        const rStart = L.rCalyxWaist * 0.72;
        const yStart = L.calyxBaseY + L.calyxH * 0.72;
        const pts = [
            [sinA * rStart, yStart, cosA * rStart],
            [sinA * (rStart + 0.34 * reachMul) + tanX * 0.05 * S, yStart + 0.38 * heightMul, cosA * (rStart + 0.34 * reachMul) + tanZ * 0.05 * S],
            [sinA * (rStart + 0.68 * reachMul) + tanX * 0.16 * S, yStart + 0.74 * heightMul, cosA * (rStart + 0.68 * reachMul) + tanZ * 0.16 * S],
            [sinA * (rStart + 0.92 * reachMul) + tanX * 0.24 * S, yStart + 0.98 * heightMul, cosA * (rStart + 0.92 * reachMul) + tanZ * 0.24 * S],
            [sinA * (rStart + 0.82 * reachMul) + tanX * 0.34 * S, yStart + 1.20 * heightMul, cosA * (rStart + 0.82 * reachMul) + tanZ * 0.34 * S],
            [sinA * (rStart + 0.62 * reachMul) + tanX * 0.38 * S, yStart + 1.12 * heightMul, cosA * (rStart + 0.62 * reachMul) + tanZ * 0.38 * S]
        ];
        const radii = [0.115 * S, 0.095 * S, 0.076 * S, 0.058 * S, 0.042 * S, 0.028 * S];
        const tMesh = markNamedPart(makeMesh(`alien_tentacle_${ti + 1}`, makeTaperedTube(pts, radii, lodSeg(16, 12), lodSeg(8, 6)), matTentacle));
        animGroup.add(tMesh);

        for (const [si, u] of [0.34, 0.50, 0.66, 0.80].entries()) {
            const p = evalCurvePt(pts, u);
            const pNext = evalCurvePt(pts, Math.min(1, u + 0.05));
            const dir = new THREE.Vector3(pNext[0] - p[0], pNext[1] - p[1], pNext[2] - p[2]).normalize();
            const inward = new THREE.Vector3(-sinA, -0.35, -cosA).normalize();
            const norm = inward.clone().addScaledVector(dir, -inward.dot(dir)).normalize();
            const rAtU = (0.10 - u * 0.065) * S;
            const cup = makeMesh(`tentacle_${ti + 1}_sucker_${si + 1}`, suckerGeo, matSucker);
            cup.position.set(p[0] + norm.x * (rAtU - 0.008 * S), p[1] + norm.y * (rAtU - 0.008 * S), p[2] + norm.z * (rAtU - 0.008 * S));
            cup.quaternion.setFromUnitVectors(upVec, norm);
            const sScale = 1.08 - si * 0.16;
            cup.scale.set(sScale, sScale, sScale);
            animGroup.add(cup);
        }

        const spinePt = evalCurvePt(pts, 0.42);
        const outDir = new THREE.Vector3(sinA, 0.45, cosA).normalize();
        const spine = makeMesh(`tentacle_${ti + 1}_spine`, spineGeo, matChitin);
        spine.position.set(spinePt[0] + outDir.x * 0.062 * S, spinePt[1] + outDir.y * 0.062 * S, spinePt[2] + outDir.z * 0.062 * S);
        spine.quaternion.setFromUnitVectors(upVec, outDir);
        animGroup.add(spine);

        const tipPt = pts[pts.length - 1];
        const prevPt = pts[pts.length - 2];
        const tipDir = new THREE.Vector3(tipPt[0] - prevPt[0], tipPt[1] - prevPt[1], tipPt[2] - prevPt[2]).normalize();
        const bulb = makeMesh(`tentacle_${ti + 1}_bulb`, tipBulbGeo, matGlow);
        bulb.position.set(tipPt[0] + tipDir.x * 0.025 * S, tipPt[1] + tipDir.y * 0.025 * S, tipPt[2] + tipDir.z * 0.025 * S);
        bulb.quaternion.setFromUnitVectors(upVec, tipDir);
        animGroup.add(bulb);
    }
    suckerGeo.dispose();
    tipBulbGeo.dispose();
    spineGeo.dispose();

    const sprout1Pts = [
        [0.44 * S, L.moundH * 0.72, 0.24 * S],
        [0.64 * S, L.moundH + 0.20 * S, 0.36 * S],
        [0.72 * S, L.moundH + 0.44 * S, 0.26 * S],
        [0.58 * S, L.moundH + 0.50 * S, 0.18 * S]
    ];
    const sprout2Pts = [
        [-0.48 * S, L.moundH * 0.74, 0.18 * S],
        [-0.70 * S, L.moundH + 0.16 * S, 0.28 * S],
        [-0.74 * S, L.moundH + 0.34 * S, 0.14 * S]
    ];
    animGroup.add(
        makeMesh('alien_baby_sprout_1', makeTaperedTube(sprout1Pts, [0.048 * S, 0.038 * S, 0.026 * S, 0.016 * S], 10, 6), matTentacle),
        makeMesh('alien_baby_sprout_2', makeTaperedTube(sprout2Pts, [0.044 * S, 0.032 * S, 0.018 * S], 10, 6), matTentacle)
    );

    if (L.hasSporeCrown) {
        const stalkPts = [
            [-0.14 * S, L.calyxBaseY + L.calyxH * 0.62, -0.18 * S],
            [-0.28 * S, L.calyxTopY + 0.34 * S, -0.34 * S],
            [-0.18 * S, L.calyxTopY + 0.88 * S, -0.26 * S],
            [0.02 * S, L.calyxTopY + 1.18 * S, -0.06 * S],
            [0.14 * S, L.calyxTopY + 1.06 * S, 0.08 * S]
        ];
        const broodStalk = markNamedPart(makeMesh('alien_brood_stalk', makeTaperedTube(stalkPts, [0.092 * S, 0.072 * S, 0.056 * S, 0.044 * S, 0.036 * S], 14, 8), matCalyx));
        animGroup.add(broodStalk);

        const lanternTip = stalkPts[stalkPts.length - 1];
        const podCapProfile = [
            [0, 0.16 * S],
            [0.14 * S, 0.13 * S],
            [0.24 * S, 0.04 * S],
            [0.26 * S, -0.06 * S],
            [0.18 * S, -0.10 * S],
            [0, -0.04 * S]
        ];
        const podCap = markNamedPart(makeMesh('alien_spore_lantern_cap', makeLatheProfile(podCapProfile, 14), matSepal));
        podCap.position.set(lanternTip[0], lanternTip[1] + 0.02 * S, lanternTip[2]);
        podCap.rotation.set(0.24, 0, -0.18);
        animGroup.add(podCap);

        const podCore = markNamedPart(makeMesh('alien_spore_lantern_core', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.24, scaleZ: 1.0, seed: 91 }), matGlow));
        podCore.position.set(lanternTip[0] + 0.02 * S, lanternTip[1] - 0.09 * S, lanternTip[2] + 0.02 * S);
        animGroup.add(podCore);

        const mushCapProfile = [
            [0, 0.10 * S],
            [0.12 * S, 0.08 * S],
            [0.18 * S, 0.01 * S],
            [0.15 * S, -0.03 * S],
            [0, -0.02 * S]
        ];
        const mushCapGeo = makeLatheProfile(mushCapProfile, 12);
        const mushConfigs = [
            [1, -0.46 * S, 0.56 * S, 0.24 * S, 1.0, 0.14, -0.12],
            [2, 0.34 * S, 0.66 * S, 0.19 * S, 0.82, -0.12, 0.16],
            [3, -0.68 * S, -0.18 * S, 0.21 * S, 0.90, 0.10, 0.14]
        ];
        for (const [mi, mx, mz, mh, ms, rx, rz] of mushConfigs) {
            const stemPts = [
                [mx, L.moundH * 0.66, mz],
                [mx + rz * 0.12 * S, L.moundH * 0.66 + mh * 0.55, mz + rx * 0.12 * S],
                [mx + rz * 0.20 * S, L.moundH * 0.66 + mh, mz + rx * 0.20 * S]
            ];
            const stem = makeMesh(`alien_spore_stem_${mi}`, makeTaperedTube(stemPts, [0.034 * S * ms, 0.026 * S * ms, 0.022 * S * ms], 8, 6), matSucker);
            const cap = makeMesh(`alien_spore_cap_${mi}`, mushCapGeo, matCalyx);
            cap.position.set(stemPts[2][0], stemPts[2][1] + 0.01 * S, stemPts[2][2]);
            cap.rotation.set(rx, mi * 1.4, rz);
            cap.scale.set(ms, ms, ms);
            const spot = makeMesh(`alien_spore_glow_${mi}`, makeSmoothBlob(0.032 * S * ms, { wSeg: 6, hSeg: 5, amp: 0.06, seed: 50 + mi }), matGlow);
            spot.position.set(stemPts[2][0], stemPts[2][1] + 0.095 * S * ms, stemPts[2][2]);
            animGroup.add(stem, cap, spot);
        }
        mushCapGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.moundH * 0.5, L.rMound + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.calyxTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_breath'] });
    addSocket('vfx_emitter', corePivot, [0, 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_breath'] });

    addAutoCollider(moundMesh, { name: 'col_alien_plant_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(calyxMesh, { name: 'col_alien_plant_body', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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