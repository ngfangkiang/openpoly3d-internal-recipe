// Asset: arctic_crystal_cluster | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi glacial crystal cluster on a stepped permafrost basalt plinth with snowdrifts, faceted ice spires, bioluminescent core, and optional Nordic rune monolith.
export const meta = {
    id: 'arctic_crystal_cluster',
    name: 'Arctic Crystal Cluster',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_scatter', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['crystal', 'arctic', 'ice', 'tundra', 'mineral', 'nature', 'rune', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_cyan', options: ['glacial_cyan', 'aurora_violet', 'frost_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 2.3, min: 1.7, max: 2.9, step: 0.3 },
        shardCount: { type: 'integer', group: 'structure', default: 6, min: 4, max: 8, step: 1 },
        hasRuneMonolith: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Cyan Spire', values: { colorway: 'glacial_cyan', accentColor: '', crystalHeight: 2.3, shardCount: 6, hasRuneMonolith: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frost Outcrop', values: { colorway: 'glacial_cyan', accentColor: '', crystalHeight: 1.7, shardCount: 4, hasRuneMonolith: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Aurora Crown Cluster', values: { colorway: 'aurora_violet', accentColor: '', crystalHeight: 2.9, shardCount: 8, hasRuneMonolith: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Midnight Biolume', values: { colorway: 'glacial_cyan', accentColor: '#00E5FF', crystalHeight: 2.3, shardCount: 7, hasRuneMonolith: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Glacier Vein', values: { colorway: 'frost_amber', accentColor: '#FF9E2C', crystalHeight: 2.6, shardCount: 5, hasRuneMonolith: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_ice_arch', 'frost_pine_tree', 'nordic_cairn_lantern', 'frozen_glacier_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_cyan', 'aurora_violet', 'frost_amber'], 'glacial_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 1.7, 2.9, 2.3);
    const shardCount = clampInt(options.shardCount, 4, 8, 6);
    const hasRuneMonolith = options.hasRuneMonolith !== undefined ? Boolean(options.hasRuneMonolith) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, crystalHeight, shardCount, hasRuneMonolith, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacial_cyan: {
            crystalMain: '#5CD6F5', crystalDeep: '#2A7EC4', iceGlass: '#C7F2FF',
            glow: '#00E5FF', basalt: '#4E5B6B', snow: '#EEF5FB', bronze: '#C79B52'
        },
        aurora_violet: {
            crystalMain: '#A678F2', crystalDeep: '#5A3A9E', iceGlass: '#DFCCFF',
            glow: '#C25BFF', basalt: '#4A5066', snow: '#F0EEFA', bronze: '#B89A64'
        },
        frost_amber: {
            crystalMain: '#F2B85C', crystalDeep: '#B86A28', iceGlass: '#FFE6B8',
            glow: '#FF9E2C', basalt: '#545A62', snow: '#F4F2EC', bronze: '#9E7848'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.24 * S,
        plinthBaseH: 0.22 * S,
        rPlinthTop: 1.06 * S,
        plinthUpperH: 0.16 * S,
        plinthTopY: 0.34 * S,
        heroH: crystalHeight * S,
        rHeroBot: 0.28 * S,
        rHeroMid: 0.32 * S,
        rCore: 0.13 * S,
        coreH: 0.56 * S,
        shardCount,
        hasRuneMonolith: hasRuneMonolith ? 1 : 0,
        monolithW: 0.44 * S,
        monolithH: 1.08 * S,
        monolithD: 0.22 * S,
        monolithX: -0.58 * S,
        monolithZ: 0.38 * S,
        beaconX: 0.62 * S,
        beaconZ: 0.34 * S
    });

    const matBasalt = makeMat('mat_arctic_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool', aoBottom: 0.66, aoTop: 1.0
    });
    const matSnow = makeMat('mat_arctic_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.86, metalness: 0.01,
        aoMode: 'cool', aoBottom: 0.78, aoTop: 1.0
    });
    const matCrystalMain = makeMat('mat_crystal_main', 'primary_surface', {
        color: pal.crystalMain, roughness: 0.14, metalness: 0.16,
        clearcoat: 0.72, clearcoatRoughness: 0.12, hdrMetalness: 0.28,
        aoMode: 'cool', aoBottom: 0.70, aoTop: 1.06
    });
    const matCrystalDeep = makeMat('mat_crystal_deep', 'secondary_trim', {
        color: pal.crystalDeep, roughness: 0.16, metalness: 0.22,
        clearcoat: 0.65, clearcoatRoughness: 0.14, hdrMetalness: 0.34,
        aoMode: 'cool', aoBottom: 0.64, aoTop: 1.02
    });
    const matIceGlass = makeMat('mat_ice_glass', 'glass_clear', {
        color: pal.iceGlass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide,
        renderOrder: 6
    });
    const matBronze = makeMat('mat_arctic_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crystal_main) matByName.mat_crystal_main.color.set(p.crystalMain);
        if (matByName.mat_crystal_deep) matByName.mat_crystal_deep.color.set(p.crystalDeep);
        if (matByName.mat_ice_glass) matByName.mat_ice_glass.color.set(p.iceGlass);
        if (matByName.mat_arctic_basalt) matByName.mat_arctic_basalt.color.set(p.basalt);
        if (matByName.mat_arctic_snow) matByName.mat_arctic_snow.color.set(p.snow);
        if (matByName.mat_arctic_bronze) matByName.mat_arctic_bronze.color.set(p.bronze);
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(g);
            setDayEmissive(matByName.mat_crystal_core, g, 0.28);
            setNightEmissive(matByName.mat_crystal_core, g, 1.65);
        }
    });

    const makePolygonPts = (sides, radius, jitter = 0.06) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const ang = (i / sides) * Math.PI * 2 + Math.PI / sides;
            const r = radius * (1 + (rand() - 0.5) * jitter * 2);
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const makeCrystalPrismGeo = (rBot, rMid, hBody, hTip, sides = 6) => {
        const lathe = makeLatheProfile([
            [0, 0],
            [rBot, 0.015 * hBody],
            [rMid, hBody * 0.68],
            [rMid * 0.92, hBody],
            [0, hBody + hTip]
        ], sides, null, 28);
        return bakeConvexEdgeHighlight(makeFaceted(lathe), 0.24, 0.22);
    };

    const makeDoublePointCrystalGeo = (rMid, halfH, sides = 6) => {
        const lathe = makeLatheProfile([
            [0, -halfH],
            [rMid * 0.88, -halfH * 0.34],
            [rMid, 0],
            [rMid * 0.88, halfH * 0.34],
            [0, halfH]
        ], sides, null, 28);
        return bakeConvexEdgeHighlight(makeFaceted(lathe), 0.26, 0.22);
    };

    const plinthBaseGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makePolygonPts(8, L.rPlinth, 0.05), L.plinthBaseH, 0.04 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }),
        0.14
    );
    const plinthBase = markNamedPart(makeMesh('arctic_plinth_base', plinthBaseGeo, matBasalt));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthUpperGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makePolygonPts(8, L.rPlinthTop, 0.06), L.plinthUpperH, 0.035 * S, { axis: 'y', cornerRadius: 0.07 * S, bevelSegments: 2 }),
        0.14
    );
    const plinthUpper = markNamedPart(makeMesh('arctic_plinth_upper', plinthUpperGeo, matBasalt));
    plinthUpper.position.set(0, L.plinthBaseH + L.plinthUpperH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinthUpper);

    const outcropGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, 0.24 * S, -0.22 * S], rx: 0.44 * S, ry: 0.28 * S, rz: 0.38 * S },
            { op: 'add', pos: [-0.36 * S, 0.18 * S, -0.32 * S], rx: 0.30 * S, ry: 0.22 * S, rz: 0.28 * S },
            { op: 'add', pos: [0.34 * S, 0.20 * S, -0.26 * S], rx: 0.28 * S, ry: 0.24 * S, rz: 0.26 * S },
            { op: 'sub', pos: [0.06 * S, 0.36 * S, 0.02 * S], r: 0.16 * S }
        ], { resolution: 14, blend: 0.14, noiseAmp: 0.025 * S, seed: 41 })),
        0.18
    );
    const basaltOutcrop = markNamedPart(makeMesh('arctic_basalt_outcrop', outcropGeo, matBasalt));
    basaltOutcrop.position.set(0, L.plinthTopY - 0.08 * S, -0.06 * S);
    animGroup.add(basaltOutcrop);

    const boulderConfigs = [
        ['boulder_rear_l', 0.46 * S, -0.52 * S, 0.24 * S, [1.2, 0.78, 1.0], 0.35],
        ['boulder_rear_r', -0.54 * S, -0.44 * S, 0.26 * S, [1.15, 0.84, 0.95], -0.45],
        ['boulder_front_r', 0.42 * S, 0.62 * S, 0.20 * S, [1.22, 0.72, 1.05], 0.62]
    ];
    const terrainColliders = [plinthBase, plinthUpper, basaltOutcrop];
    for (const [bName, bx, bz, rB, sc, ry] of boulderConfigs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: sc[0], scaleY: sc[1], scaleZ: sc[2], seed: Math.round(rand() * 999)
        })), 0.16);
        const bMesh = makeMesh(bName, bGeo, matBasalt);
        bMesh.position.set(bx, L.plinthTopY + rB * sc[1] * 0.42 - 0.04 * S, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
        terrainColliders.push(bMesh);
    }

    const snowConfigs = [
        ['snow_drift_front', 0.04 * S, 0.56 * S, 0.36 * S, [1.55, 0.36, 0.95]],
        ['snow_drift_left', 0.62 * S, -0.06 * S, 0.30 * S, [1.15, 0.38, 1.28]],
        ['snow_drift_right', -0.60 * S, -0.08 * S, 0.32 * S, [1.12, 0.40, 1.22]],
        ['snow_drift_back', -0.06 * S, -0.62 * S, 0.34 * S, [1.45, 0.38, 0.92]]
    ];
    for (const [sName, sx, sz, rSn, sc] of snowConfigs) {
        const sGeo = makeSmoothBlob(rSn, {
            wSeg: 10, hSeg: 7, amp: 0.09, scaleX: sc[0], scaleY: sc[1], scaleZ: sc[2], seed: Math.round(rand() * 999)
        });
        const sMesh = makeMesh(sName, sGeo, matSnow);
        sMesh.position.set(sx, L.plinthTopY + rSn * sc[1] * 0.32 - 0.03 * S, sz);
        animGroup.add(sMesh);
    }

    const heroBodyH = L.heroH * 0.72;
    const heroTipH = L.heroH * 0.28;
    const heroGeo = makeCrystalPrismGeo(L.rHeroBot, L.rHeroMid, heroBodyH, heroTipH, 6);
    const heroSpire = markNamedPart(makeMesh('crystal_hero_spire', heroGeo, matCrystalMain));
    heroSpire.position.set(0.02 * S, L.plinthTopY - 0.06 * S, -0.06 * S);
    heroSpire.rotation.set(-0.08, 0.26, -0.09);
    animGroup.add(heroSpire);

    const veilGeo = makeCrystalPrismGeo(L.rHeroBot * 0.68, L.rHeroMid * 0.76, heroBodyH * 0.78, heroTipH * 0.88, 6);
    const iceVeilSpire = markNamedPart(makeMesh('crystal_ice_veil_spire', veilGeo, matIceGlass, false));
    iceVeilSpire.position.set(-0.26 * S, L.plinthTopY - 0.05 * S, 0.14 * S);
    iceVeilSpire.rotation.set(0.16, -0.42, 0.22);
    animGroup.add(iceVeilSpire);

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.14 * S, 0.38 * S, 0.035 * S, 2, 2.45, 0.88), 0.15);
    const coreCradle = markNamedPart(makeMesh('crystal_core_cradle', cradleGeo, matBasalt));
    coreCradle.position.set(0.08 * S, L.plinthTopY + 0.04 * S, 0.28 * S);
    animGroup.add(coreCradle);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.08 * S, L.plinthTopY + 0.34 * S, 0.28 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.65 }
    }));
    const coreHeartGeo = makeDoublePointCrystalGeo(L.rCore, L.coreH * 0.5, 6);
    const coreHeart = markNamedPart(makeMesh('crystal_core_heart', coreHeartGeo, matCore, false));
    corePivot.add(coreHeart);

    const crystalColliders = [heroSpire, iceVeilSpire];
    const secondaryRingAngles = [0.22, 1.05, 1.92, 2.78, 3.65, 4.48, 5.25, 5.88];
    for (let i = 0; i < L.shardCount; i++) {
        const ang = secondaryRingAngles[i % secondaryRingAngles.length];
        const radialDist = (0.34 + (i % 2) * 0.12) * S;
        const sx = Math.cos(ang) * radialDist;
        const sz = Math.sin(ang) * radialDist - 0.04 * S;
        const hFrac = 0.44 + ((i * 37) % 100) / 100 * 0.28;
        const sH = L.heroH * hFrac;
        const rBase = (0.11 + (i % 3) * 0.025) * S;
        const sGeo = makeCrystalPrismGeo(rBase, rBase * 1.16, sH * 0.70, sH * 0.30, i % 2 === 0 ? 6 : 5);
        const sMat = i % 3 === 0 ? matCrystalDeep : (i === 2 ? matIceGlass : matCrystalMain);
        const shard = makeMesh(`crystal_shard_${i + 1}`, sGeo, sMat, sMat !== matIceGlass);
        shard.position.set(sx, L.plinthTopY - 0.06 * S, sz);
        const outTilt = 0.22 + (i % 3) * 0.08;
        shard.rotation.set(Math.sin(ang) * outTilt, ang + 0.4, -Math.cos(ang) * outTilt);
        animGroup.add(shard);
        crystalColliders.push(shard);

        const microDist = (0.56 + (i % 2) * 0.14) * S;
        const mx = Math.cos(ang + 0.36) * microDist;
        const mz = Math.sin(ang + 0.36) * microDist - 0.02 * S;
        const mH = (0.38 + (i % 3) * 0.12) * S;
        const rMicro = (0.065 + (i % 2) * 0.015) * S;
        const mGeo = makeCrystalPrismGeo(rMicro, rMicro * 1.12, mH * 0.66, mH * 0.34, 5);
        const mMat = i % 2 === 0 ? matCrystalDeep : matCrystalMain;
        const microShard = makeMesh(`crystal_micro_${i + 1}`, mGeo, mMat);
        microShard.position.set(mx, L.plinthTopY - 0.04 * S, mz);
        microShard.rotation.set(Math.sin(ang + 0.36) * 0.36, ang + 1.1, -Math.cos(ang + 0.36) * 0.36);
        animGroup.add(microShard);
    }

    const frostCollarGeo = makeCrystalPrismGeo(0.08 * S, 0.095 * S, 0.24 * S, 0.14 * S, 5);
    for (const [fIdx, fx, fz, rx, rz] of [
        [1, -0.14 * S, 0.44 * S, 0.42, 0.18],
        [2, 0.32 * S, 0.42 * S, 0.38, -0.26]
    ]) {
        const fShard = makeMesh(`crystal_front_accent_${fIdx}`, frostCollarGeo, matCrystalDeep);
        fShard.position.set(fx, L.plinthTopY - 0.03 * S, fz);
        fShard.rotation.set(rx, fIdx * 0.9, rz);
        animGroup.add(fShard);
    }
    frostCollarGeo.dispose();

    if (L.hasRuneMonolith) {
        const monoGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.monolithW, L.monolithH, L.monolithD, 0.04 * S, 2, 2.35, 0.84),
            0.18
        );
        const runeMonolith = markNamedPart(makeMesh('arctic_rune_monolith', monoGeo, matBasalt));
        runeMonolith.position.set(L.monolithX, L.plinthTopY + L.monolithH * 0.46 - 0.04 * S, L.monolithZ);
        runeMonolith.rotation.set(0.05, 0.32, 0.08);
        animGroup.add(runeMonolith);

        const capGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.32, scaleY: 0.42, scaleZ: 0.85, seed: 77 });
        const monoSnowCap = makeMesh('monolith_snow_cap', capGeo, matSnow);
        monoSnowCap.position.set(L.monolithX - 0.04 * S, L.plinthTopY + L.monolithH * 0.92, L.monolithZ + 0.02 * S);
        monoSnowCap.rotation.set(0.05, 0.32, 0.08);
        animGroup.add(monoSnowCap);

        const runeDecalMat = makeCanvasDecal('mat_arctic_rune_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 18;
            ctx2d.lineCap = 'round';
            ctx2d.lineJoin = 'round';
            const cx = w * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, h * 0.12);
            ctx2d.lineTo(cx, h * 0.88);
            ctx2d.moveTo(cx, h * 0.22);
            ctx2d.lineTo(cx + w * 0.22, h * 0.36);
            ctx2d.lineTo(cx, h * 0.50);
            ctx2d.moveTo(cx, h * 0.40);
            ctx2d.lineTo(cx - w * 0.22, h * 0.54);
            ctx2d.lineTo(cx, h * 0.68);
            ctx2d.moveTo(cx - w * 0.16, h * 0.80);
            ctx2d.lineTo(cx + w * 0.16, h * 0.80);
            ctx2d.stroke();
            ctx2d.strokeStyle = pal.bronze;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(w * 0.14, h * 0.06, w * 0.72, h * 0.88);
        }, {
            width: 512, height: 512, roughness: 0.22, metalness: 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
        });
        mountSurfaceDecal('monolith_rune_plaque', runeMonolith, runeDecalMat, [0.28 * S, 0.64 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });

        const collarBandGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.76 * S, 0.09 * S, 0.76 * S, 0.025 * S, 2, 2.5),
            0.16
        );
        const bronzeCollar = markNamedPart(makeMesh('crystal_bronze_collar', collarBandGeo, matBronze));
        bronzeCollar.position.set(0.02 * S, L.plinthTopY + 0.16 * S, -0.06 * S);
        bronzeCollar.rotation.y = Math.PI * 0.125;
        animGroup.add(bronzeCollar);

        const rivetGeo = makeSmoothBlob(0.032 * S, { wSeg: 6, hSeg: 5, amp: 0.02 });
        for (const [rIdx, rx, rz] of [
            [1, 0.36 * S, 0.0], [2, -0.36 * S, 0.0], [3, 0.0, 0.36 * S], [4, 0.0, -0.36 * S]
        ]) {
            const rivet = makeMesh(`collar_rivet_${rIdx}`, rivetGeo, matBronze);
            rivet.position.set(0.02 * S + rx, L.plinthTopY + 0.16 * S, -0.06 * S + rz);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.03 * S, 2, 2.4, 0.86), 0.16);
        const beaconBase = markNamedPart(makeMesh('arctic_beacon_pedestal', beaconBaseGeo, matBronze));
        beaconBase.position.set(L.beaconX, L.plinthTopY + 0.12 * S, L.beaconZ);
        animGroup.add(beaconBase);

        const beaconGemGeo = makeDoublePointCrystalGeo(0.08 * S, 0.16 * S, 6);
        const beaconGem = makeMesh('arctic_beacon_gem', beaconGemGeo, matCore, false);
        beaconGem.position.set(L.beaconX, L.plinthTopY + 0.36 * S, L.beaconZ);
        animGroup.add(beaconGem);

        const beaconCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.07 * S, 0.26 * S, 0.02 * S, 2, 2.4, 0.72), 0.15);
        const beaconCap = makeMesh('arctic_beacon_crown', beaconCapGeo, matBronze);
        beaconCap.position.set(L.beaconX, L.plinthTopY + 0.54 * S, L.beaconZ);
        animGroup.add(beaconCap);

        for (const [sIdx, dx, dz] of [[1, 0.09 * S, 0.09 * S], [2, -0.09 * S, -0.09 * S]]) {
            makeStrutBetween(
                `beacon_strut_${sIdx}`,
                [L.beaconX + dx, L.plinthTopY + 0.22 * S, L.beaconZ + dz],
                [L.beaconX + dx * 0.9, L.plinthTopY + 0.54 * S, L.beaconZ + dz * 0.9],
                0.016 * S, matBronze, { parent: animGroup, embed: 0.02 * S }
            );
        }

        makeStrutBetween(
            'collar_to_beacon_brace',
            [0.34 * S, L.plinthTopY + 0.16 * S, 0.14 * S],
            [L.beaconX - 0.08 * S, L.plinthTopY + 0.12 * S, L.beaconZ - 0.06 * S],
            0.024 * S, matBronze, { parent: animGroup, embed: 0.025 * S }
        );
    }

    addSocket('front_entry', animGroup, [0, L.plinthBaseH, L.rPlinth * 0.88], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0.02 * S, L.plinthTopY + L.heroH + 0.04 * S, -0.06 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(terrainColliders, { name: 'col_arctic_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(crystalColliders, { name: 'col_arctic_crystals', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}