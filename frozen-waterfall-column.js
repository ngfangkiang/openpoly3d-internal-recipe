// Asset: frozen_waterfall_column | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Primary: Stepped basalt cliff & fluted glacial ice column -> Secondary: Tiered icicle ledges & plunge pool -> Tertiary: Frost runestone, crystals & snowdrifts

export const meta = {
    id: 'frozen_waterfall_column',
    name: 'Frozen Waterfall Column',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['waterfall', 'frozen', 'ice', 'column', 'arctic', 'tundra', 'glacier', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'aurora_violet', 'frost_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        columnHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.4, max: 5.8, step: 0.4 },
        icicleTiers: { type: 'integer', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasRunestoneAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Cascade',
            values: { colorway: 'glacier_cyan', accentColor: '', columnHeight: 4.6, icicleTiers: 3, hasRunestoneAndCrystals: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Ice Fall',
            values: { colorway: 'glacier_cyan', accentColor: '', columnHeight: 3.4, icicleTiers: 1, hasRunestoneAndCrystals: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossal Glacier Spire',
            values: { colorway: 'frost_cobalt', accentColor: '', columnHeight: 5.8, icicleTiers: 4, hasRunestoneAndCrystals: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aurora Frost Glow',
            values: { colorway: 'aurora_violet', accentColor: '#00E5FF', columnHeight: 5.0, icicleTiers: 4, hasRunestoneAndCrystals: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cobalt Cliff Cascade',
            values: { colorway: 'frost_cobalt', accentColor: '#7CE8FF', columnHeight: 4.2, icicleTiers: 2, hasRunestoneAndCrystals: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arctic_ice_archway', 'nordic_frost_shrine', 'snowy_pine_cluster', 'glacial_crystal_outcrop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_violet', 'frost_cobalt'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const columnHeight = clamp(options.columnHeight, 3.4, 5.8, 4.6);
    const icicleTiers = clampInt(options.icicleTiers, 1, 4, 3);
    const hasRunestoneAndCrystals = options.hasRunestoneAndCrystals !== undefined ? Boolean(options.hasRunestoneAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, columnHeight, icicleTiers, hasRunestoneAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_cyan: {
            stone: '#525D6B',
            stoneDark: '#3B4452',
            snow: '#EEF5FB',
            iceCore: '#6AC6E8',
            iceGlaze: '#B8EEFF',
            poolIce: '#4298C6',
            iron: '#3E4652',
            glow: '#00E5FF'
        },
        aurora_violet: {
            stone: '#4B5268',
            stoneDark: '#353B4E',
            snow: '#ECEFF9',
            iceCore: '#7EA2E6',
            iceGlaze: '#C6D4FF',
            poolIce: '#526BB8',
            iron: '#3B3F50',
            glow: '#7A5CFF'
        },
        frost_cobalt: {
            stone: '#485461',
            stoneDark: '#313B47',
            snow: '#EAF3FA',
            iceCore: '#4B96D4',
            iceGlaze: '#9AD8FF',
            poolIce: '#2E6FA8',
            iron: '#39414C',
            glow: '#38D6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        colH: columnHeight * S,
        plinthR: 1.92 * S,
        plinthH: 0.34 * S,
        poolR: 1.18 * S,
        poolY: 0.34 * S,
        colZ: 0.14 * S,
        colRx: 0.56 * S,
        colRz: 0.44 * S,
        cliffZ: -0.56 * S,
        cliffW: 1.72 * S,
        cliffD: 1.05 * S,
        icicleTiers,
        hasRunestoneAndCrystals: hasRunestoneAndCrystals ? 1 : 0
    });

    const matStone = makeMat('mat_wf_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: Math.max(0.86, roleProfile.roughnessLadder.primary),
        metalness: 0.02,
        weathering: 'subtle'
    });
    const matStoneDark = makeMat('mat_wf_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.91,
        metalness: 0.03,
        weathering: 'subtle'
    });
    const matSnow = makeMat('mat_wf_snow', 'primary_surface', {
        color: pal.snow,
        roughness: 0.84,
        metalness: 0.01,
        aoMode: 'cool'
    });
    const matIceCore = makeMat('mat_wf_ice_core', 'primary_surface', {
        color: pal.iceCore,
        roughness: 0.24,
        metalness: 0.08,
        clearcoat: 0.32,
        clearcoatRoughness: 0.18,
        aoMode: 'cool'
    });
    const matIceGlaze = makeMat('mat_wf_ice_glaze', 'glass_clear', {
        color: pal.iceGlaze,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.76,
        depthWrite: false,
        side: THREE.FrontSide,
        transparentLayer: 'outer',
        renderOrder: 2
    });
    const matPoolIce = makeMat('mat_wf_pool_ice', 'secondary_trim', {
        color: pal.poolIce,
        roughness: 0.12,
        metalness: 0.16,
        clearcoat: 0.45,
        clearcoatRoughness: 0.12,
        aoMode: 'cool'
    });
    const matIron = makeMat('mat_wf_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_wf_frost_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wf_stone) matByName.mat_wf_stone.color.set(p.stone);
        if (matByName.mat_wf_stone_dark) matByName.mat_wf_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_wf_snow) matByName.mat_wf_snow.color.set(p.snow);
        if (matByName.mat_wf_ice_core) matByName.mat_wf_ice_core.color.set(p.iceCore);
        if (matByName.mat_wf_ice_glaze) matByName.mat_wf_ice_glaze.color.set(p.iceGlaze);
        if (matByName.mat_wf_pool_ice) matByName.mat_wf_pool_ice.color.set(p.poolIce);
        if (matByName.mat_wf_iron) matByName.mat_wf_iron.color.set(p.iron);
        if (matByName.mat_wf_frost_glow) {
            matByName.mat_wf_frost_glow.color.set(g);
            setDayEmissive(matByName.mat_wf_frost_glow, g, 0.22);
            setNightEmissive(matByName.mat_wf_frost_glow, g, 1.55);
        }
    });

    // 1. Stepped Arctic Basalt Plinth & Frozen Plunge Pool Basin
    const plinthProfile = [
        [0, 0],
        [L.plinthR * 0.98, 0],
        [L.plinthR, L.plinthH * 0.26],
        [L.plinthR * 0.95, L.plinthH * 0.82],
        [L.plinthR * 0.86, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinthProfile, lodSeg(14, 10))));
    const plinthMesh = markNamedPart(makeMesh('waterfall_plinth_base', plinthGeo, matStone));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);

    const upperApronProfile = [
        [0, 0],
        [L.plinthR * 0.80, 0],
        [L.plinthR * 0.82, 0.08 * S],
        [L.plinthR * 0.74, 0.14 * S],
        [0, 0.14 * S]
    ];
    const upperApron = makeMesh('waterfall_plinth_collar', makeLatheProfile(upperApronProfile, lodSeg(14, 10)), matStoneDark);
    upperApron.position.set(0, L.plinthH - 0.02 * S, -0.08 * S);
    animGroup.add(upperApron);

    const poolRimGeo = makeLatheProfile([
        [0, 0],
        [L.poolR * 1.06, 0],
        [L.poolR * 1.04, 0.09 * S],
        [L.poolR * 0.94, 0.12 * S],
        [0, 0.12 * S]
    ], lodSeg(16, 12));
    const poolRim = makeMesh('plunge_pool_rim', poolRimGeo, matSnow);
    poolRim.position.set(0, L.plinthH - 0.015 * S, 0.36 * S);
    animGroup.add(poolRim);

    const poolDiscGeo = makeLatheProfile([
        [0, 0],
        [L.poolR * 0.86, 0],
        [L.poolR * 0.84, 0.045 * S],
        [0, 0.045 * S]
    ], lodSeg(16, 12));
    const poolSurface = markNamedPart(makeMesh('plunge_pool_ice', poolDiscGeo, matPoolIce));
    poolSurface.position.set(0, L.plinthH + 0.085 * S, 0.38 * S);
    animGroup.add(poolSurface);

    const rippleRingGeo = makeLatheProfile([
        [0, 0],
        [L.colRx * 1.48, 0],
        [L.colRx * 1.44, 0.036 * S],
        [0, 0.036 * S]
    ], lodSeg(14, 10));
    const rippleRing = makeMesh('plunge_pool_frost_ring', rippleRingGeo, matIceCore);
    rippleRing.position.set(0, L.plinthH + 0.115 * S, L.colZ + 0.12 * S);
    animGroup.add(rippleRing);

    // 2. Rear Sculpted Basalt Cliff Buttress & Headwater Shelf (4-View & Back-3/4 Richness)
    const cliffY0 = L.plinthH - 0.04 * S;
    const cliffTopY = cliffY0 + L.colH;
    const cliffPrimitives = [
        { op: 'add', a: [-0.34 * S, 0.0, -0.14 * S], b: [-0.26 * S, L.colH * 0.88, -0.06 * S], r: [0.68 * S, 0.50 * S] },
        { op: 'add', a: [0.36 * S, 0.0, -0.12 * S], b: [0.24 * S, L.colH * 0.92, -0.05 * S], r: [0.64 * S, 0.48 * S] },
        { op: 'add', a: [0.0, 0.12 * S, -0.26 * S], b: [0.0, L.colH * 0.96, -0.08 * S], r: [0.76 * S, 0.56 * S] },
        { op: 'add', pos: [0.0, L.colH * 0.94, 0.04 * S], r: [0.72 * S, 0.34 * S, 0.56 * S] },
        { op: 'add', pos: [-0.58 * S, L.colH * 0.34, -0.22 * S], r: [0.46 * S, 0.52 * S, 0.44 * S] },
        { op: 'add', pos: [0.56 * S, L.colH * 0.48, -0.24 * S], r: [0.44 * S, 0.56 * S, 0.42 * S] },
        { op: 'sub', pos: [0.0, L.colH * 0.52, 0.38 * S], r: 0.42 * S }
    ];
    const cliffRawGeo = makeImplicitBlob(cliffPrimitives, {
        resolution: lodSeg(22, 16),
        blend: 0.22 * S,
        noiseAmp: 0.035 * S,
        noiseFreq: 2.1,
        creaseAO: 0.32,
        seed: 41
    });
    const cliffGeo = bakeConvexEdgeHighlight(makeFaceted(cliffRawGeo));
    const cliffMesh = markNamedPart(makeMesh('waterfall_cliff_buttress', cliffGeo, matStone));
    cliffMesh.position.set(0, cliffY0, L.cliffZ);
    animGroup.add(cliffMesh);

    // Back-3/4 stepped basalt outcrop rocks anchored on rear flank
    const rearRockSpecs = [
        { x: -0.78 * S, y: cliffY0 + 0.42 * S, z: L.cliffZ - 0.34 * S, r: 0.42 * S, sx: 1.12, sy: 0.95, sz: 0.88, rz: 0.06 },
        { x: 0.74 * S, y: cliffY0 + 0.56 * S, z: L.cliffZ - 0.32 * S, r: 0.38 * S, sx: 1.05, sy: 1.15, sz: 0.85, rz: -0.05 },
        { x: 0.08 * S, y: cliffY0 + 0.34 * S, z: L.cliffZ - 0.54 * S, r: 0.46 * S, sx: 1.24, sy: 0.78, sz: 0.82, rz: 0.03 }
    ];
    for (const [idx, rk] of rearRockSpecs.entries()) {
        const rg = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
            wSeg: 8, hSeg: 7, amp: 0.11, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: 100 + idx
        })));
        const rm = makeMesh(`cliff_rear_boulder_${idx + 1}`, rg, matStoneDark);
        rm.position.set(rk.x, rk.y, rk.z);
        rm.rotation.z = rk.rz;
        animGroup.add(rm);
    }

    // Top-down headwater snow banks & frozen creek lip feeding the waterfall
    const topCapY = cliffTopY - 0.04 * S;
    const headwaterBed = markNamedPart(makeMesh(
        'headwater_frozen_creek',
        makeRoundedBox(0.92 * S, 0.14 * S, 1.04 * S, 0.04 * S, 2, 2.4),
        matPoolIce
    ));
    headwaterBed.position.set(0, topCapY + 0.06 * S, L.cliffZ + 0.24 * S);
    animGroup.add(headwaterBed);

    const snowBankSpecs = [
        { x: -0.62 * S, y: topCapY + 0.14 * S, z: L.cliffZ + 0.06 * S, r: 0.34 * S, sx: 1.25, sy: 0.56, sz: 1.48 },
        { x: 0.60 * S, y: topCapY + 0.16 * S, z: L.cliffZ + 0.02 * S, r: 0.32 * S, sx: 1.18, sy: 0.60, sz: 1.42 },
        { x: -0.08 * S, y: topCapY + 0.18 * S, z: L.cliffZ - 0.42 * S, r: 0.36 * S, sx: 1.55, sy: 0.54, sz: 0.92 }
    ];
    for (const [idx, sb] of snowBankSpecs.entries()) {
        const sGeo = makeSmoothBlob(sb.r, {
            wSeg: 10, hSeg: 8, amp: 0.08, scaleX: sb.sx, scaleY: sb.sy, scaleZ: sb.sz, seed: 210 + idx
        });
        const sMesh = makeMesh(`cliff_top_snowbank_${idx + 1}`, sGeo, matSnow);
        sMesh.position.set(sb.x, sb.y, sb.z);
        animGroup.add(sMesh);
    }

    // 3. Hero Fluted Glacial Ice Column Core (Lofted Organic Water-Column)
    const flutedProfile = [];
    const fluteCount = 16;
    for (let i = 0; i < fluteCount; i++) {
        const ang = (i / fluteCount) * Math.PI * 2;
        const ripple = 1.0 + 0.14 * Math.cos(ang * 5) + 0.06 * Math.sin(ang * 3);
        flutedProfile.push([Math.cos(ang) * ripple, Math.sin(ang) * ripple]);
    }
    const corePath = [
        [0, cliffY0 + 0.04 * S, L.colZ + 0.14 * S],
        [0, cliffY0 + L.colH * 0.28, L.colZ + 0.10 * S],
        [0, cliffY0 + L.colH * 0.58, L.colZ + 0.04 * S],
        [0, cliffY0 + L.colH * 0.86, L.colZ - 0.04 * S],
        [0, topCapY + 0.08 * S, L.cliffZ + 0.36 * S]
    ];
    const coreStations = [
        { t: 0.0, profile: flutedProfile, scaleX: L.colRx * 1.18, scaleY: L.colRz * 1.14 },
        { t: 0.25, profile: flutedProfile, scaleX: L.colRx * 0.92, scaleY: L.colRz * 0.88 },
        { t: 0.55, profile: flutedProfile, scaleX: L.colRx * 0.84, scaleY: L.colRz * 0.82 },
        { t: 0.84, profile: flutedProfile, scaleX: L.colRx * 0.98, scaleY: L.colRz * 0.90 },
        { t: 1.0, profile: flutedProfile, scaleX: L.colRx * 0.82, scaleY: L.colRz * 0.52 }
    ];
    const coreGeo = makeLoftSurface(corePath, coreStations, {
        tubularSeg: lodSeg(20, 14),
        radialSeg: fluteCount,
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    const iceColumnCore = markNamedPart(makeMesh('waterfall_ice_column_core', coreGeo, matIceCore));
    animGroup.add(iceColumnCore);

    // 4. Translucent Outer Frozen Cascade Streams (Glazed Ice Ribs Over Cliff Lip)
    const streamDefs = [
        { xOff: 0.0, zBoost: 0.28 * S, rBase: 0.15 * S, rMid: 0.11 * S, rTop: 0.13 * S },
        { xOff: -0.26 * S, zBoost: 0.22 * S, rBase: 0.13 * S, rMid: 0.095 * S, rTop: 0.11 * S },
        { xOff: 0.27 * S, zBoost: 0.21 * S, rBase: 0.135 * S, rMid: 0.10 * S, rTop: 0.115 * S },
        { xOff: -0.46 * S, zBoost: 0.08 * S, rBase: 0.11 * S, rMid: 0.08 * S, rTop: 0.09 * S },
        { xOff: 0.45 * S, zBoost: 0.07 * S, rBase: 0.115 * S, rMid: 0.082 * S, rTop: 0.095 * S }
    ];
    for (const [idx, st] of streamDefs.entries()) {
        const sway = (rand() - 0.5) * 0.04 * S;
        const pts = [
            [st.xOff * 0.72, topCapY + 0.09 * S, L.cliffZ + 0.44 * S],
            [st.xOff * 0.90, topCapY - 0.06 * S, L.colZ + st.zBoost * 0.85],
            [st.xOff + sway, cliffY0 + L.colH * 0.66, L.colZ + st.zBoost],
            [st.xOff - sway * 0.8, cliffY0 + L.colH * 0.34, L.colZ + st.zBoost + 0.04 * S],
            [st.xOff * 1.12, cliffY0 + 0.08 * S, L.colZ + st.zBoost + 0.14 * S]
        ];
        const radii = [st.rTop * 0.82, st.rTop, st.rMid, st.rMid * 1.12, st.rBase];
        const sGeo = makeTaperedTube(pts, radii, lodSeg(16, 10), lodSeg(8, 6), { capEnds: true });
        const sMesh = makeMesh(`cascade_ice_stream_${idx + 1}`, sGeo, matIceGlaze, false);
        animGroup.add(sMesh);
    }

    // 5. Localized Bioluminescent Frost Veins Embedded in Inner Column Recesses (<= 10% Surface)
    for (const [vi, vx, vz, yStartFrac, yEndFrac] of [
        [1, -0.14 * S, L.colZ + 0.32 * S, 0.16, 0.78],
        [2, 0.16 * S, L.colZ + 0.30 * S, 0.24, 0.84]
    ]) {
        const vPts = [
            [vx * 0.85, cliffY0 + L.colH * yStartFrac, vz + 0.03 * S],
            [vx + (vi === 1 ? -0.04 : 0.04) * S, cliffY0 + L.colH * ((yStartFrac + yEndFrac) * 0.5), vz],
            [vx * 0.72, cliffY0 + L.colH * yEndFrac, vz - 0.05 * S]
        ];
        const veinGeo = makeTaperedTube(vPts, [0.022 * S, 0.034 * S, 0.018 * S], 10, 6, { capEnds: true });
        const veinMesh = makeMesh(`frost_glow_vein_${vi}`, veinGeo, matGlow, false);
        animGroup.add(veinMesh);
    }

    // 6. Tiered Overhanging Ice Shelves & Hanging Icicle Curtains (Controlled by icicleTiers)
    const icicleProfileBase = [
        [0, 0],
        [0.012 * S, 0.04 * S],
        [0.046 * S, 0.34 * S],
        [0.072 * S, 0.76 * S],
        [0.088 * S, 0.96 * S],
        [0, 1.0 * S]
    ];
    const sharedIcicleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(icicleProfileBase, 6)));

    for (let t = 0; t < L.icicleTiers; t++) {
        const frac = 0.24 + ((t + 0.65) / (L.icicleTiers + 0.35)) * 0.64;
        const tierY = cliffY0 + L.colH * frac;
        const shelfW = (0.58 - t * 0.04) * S;
        const shelfZ = L.colZ + (0.28 - t * 0.02) * S;
        const sideShift = (t % 2 === 0 ? 1 : -1) * 0.10 * S;

        const shelfGeo = makeSmoothBlob(shelfW, {
            wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.24, scaleY: 0.32, scaleZ: 0.88, seed: 300 + t
        });
        const shelfMesh = markNamedPart(makeMesh(`ice_cascade_ledge_${t + 1}`, shelfGeo, matSnow));
        shelfMesh.position.set(sideShift, tierY, shelfZ);
        animGroup.add(shelfMesh);

        const icicleCount = 4 + (t % 2);
        for (let k = 0; k < icicleCount; k++) {
            const u = (k / (icicleCount - 1)) - 0.5;
            const ix = sideShift + u * shelfW * 1.65;
            const iz = shelfZ + (0.22 + (1 - Math.abs(u) * 2) * 0.14) * S;
            const lenScale = (0.42 + (1 - Math.abs(u)) * 0.36 + (rand() - 0.5) * 0.14);
            const rScale = 0.78 + (1 - Math.abs(u)) * 0.34;
            const icicle = makeMesh(
                `tier_${t + 1}_icicle_${k + 1}`,
                sharedIcicleGeo,
                k % 2 === 0 ? matIceGlaze : matIceCore,
                k % 2 !== 0
            );
            icicle.scale.set(rScale, lenScale, rScale);
            icicle.position.set(ix, tierY - lenScale * S + 0.06 * S, iz);
            icicle.rotation.z = (rand() - 0.5) * 0.06;
            animGroup.add(icicle);
        }
    }
    sharedIcicleGeo.dispose();

    // 7. Frozen Splash Crown & Plunge-Pool Snowdrifts (Zero-Floating, Clamped to Plinth)
    const splashAngles = [-1.15, -0.55, 0.0, 0.58, 1.18];
    for (const [idx, ang] of splashAngles.entries()) {
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const hSpike = (0.46 + (idx % 2) * 0.16) * S;
        const rBase = 0.12 * S;
        const spPts = [
            [sx * 0.32 * S, L.plinthH + 0.06 * S, L.colZ + 0.12 * S + cz * 0.24 * S],
            [sx * 0.54 * S, L.plinthH + hSpike * 0.58, L.colZ + 0.16 * S + cz * 0.44 * S],
            [sx * 0.72 * S, L.plinthH + hSpike, L.colZ + 0.20 * S + cz * 0.60 * S]
        ];
        const spGeo = makeTaperedTube(spPts, [rBase, rBase * 0.62, 0.018 * S], 8, 6, { capEnds: true });
        const spMesh = makeMesh(`frozen_splash_plume_${idx + 1}`, spGeo, idx % 2 === 0 ? matIceGlaze : matIceCore, idx % 2 !== 0);
        animGroup.add(spMesh);
    }

    const driftSpecs = [
        { x: -1.16 * S, z: 0.42 * S, r: 0.34 * S, sx: 1.32, sy: 0.52, sz: 1.05 },
        { x: 1.18 * S, z: 0.32 * S, r: 0.32 * S, sx: 1.24, sy: 0.48, sz: 1.12 },
        { x: -0.96 * S, z: -0.78 * S, r: 0.38 * S, sx: 1.18, sy: 0.58, sz: 1.18 },
        { x: 1.02 * S, z: -0.74 * S, r: 0.36 * S, sx: 1.22, sy: 0.54, sz: 1.08 }
    ];
    for (const [idx, dr] of driftSpecs.entries()) {
        const drGeo = makeSmoothBlob(dr.r, {
            wSeg: 9, hSeg: 7, amp: 0.09, scaleX: dr.sx, scaleY: dr.sy, scaleZ: dr.sz, seed: 420 + idx
        });
        const drMesh = makeMesh(`plinth_snowdrift_${idx + 1}`, drGeo, matSnow);
        drMesh.position.set(dr.x, L.plinthH + dr.r * dr.sy * 0.42, dr.z);
        animGroup.add(drMesh);
    }

    // 8. Hero Asymmetric Accents: Ancient Frost Runestone & Bioluminescent Crystal Cluster
    if (hasRunestoneAndCrystals) {
        // Front-Right (-X, +Z) Ancient Nordic Frost Runestone with 512px Carved Sigil Decal
        const runeX = -1.12 * S;
        const runeZ = 0.88 * S;
        const runeH = 1.18 * S;
        const runeW = 0.54 * S;
        const runeD = 0.28 * S;

        const runestoneMesh = markNamedPart(makeMesh(
            'arctic_frost_runestone',
            bakeConvexEdgeHighlight(makeRoundedBox(runeW, runeH, runeD, 0.045 * S, 2, 2.4, 0.84)),
            matStoneDark
        ));
        runestoneMesh.position.set(runeX, L.plinthH + runeH * 0.5 - 0.04 * S, runeZ);
        runestoneMesh.rotation.set(0.03, 0.42, -0.05);
        animGroup.add(runestoneMesh);

        const runeIronBand = makeMesh(
            'runestone_iron_band',
            bakeConvexEdgeHighlight(makeRoundedBox(runeW * 0.98, 0.09 * S, runeD * 1.12, 0.018 * S, 1, 2.5)),
            matIron
        );
        runeIronBand.position.set(0, -runeH * 0.24, 0);
        runestoneMesh.add(runeIronBand);

        const runeSnowCap = makeMesh(
            'runestone_snow_cap',
            makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: 1.18, scaleY: 0.46, scaleZ: 0.74, seed: 515 }),
            matSnow
        );
        runeSnowCap.position.set(0, runeH * 0.49, 0);
        runestoneMesh.add(runeSnowCap);

        const runeDecalMat = makeCanvasDecal('mat_wf_rune_sigil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.fillStyle = glowHex;
            ctx2d.lineCap = 'round';
            ctx2d.lineJoin = 'round';
            ctx2d.lineWidth = w * 0.042;

            // Outer Nordic frost diamond frame
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.10);
            ctx2d.lineTo(w * 0.82, h * 0.50);
            ctx2d.lineTo(w * 0.5, h * 0.90);
            ctx2d.lineTo(w * 0.18, h * 0.50);
            ctx2d.closePath();
            ctx2d.stroke();

            // Central vertical frost stave & branches
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.18);
            ctx2d.lineTo(w * 0.5, h * 0.82);
            ctx2d.moveTo(w * 0.34, h * 0.34);
            ctx2d.lineTo(w * 0.5, h * 0.46);
            ctx2d.lineTo(w * 0.66, h * 0.34);
            ctx2d.moveTo(w * 0.34, h * 0.66);
            ctx2d.lineTo(w * 0.5, h * 0.54);
            ctx2d.lineTo(w * 0.66, h * 0.66);
            ctx2d.stroke();

            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.065, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512,
            height: 512,
            roughness: 0.24,
            metalness: 0.12,
            emissive: glowHex,
            emissiveIntensity: nightMode ? 1.45 : 0.28,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.45,
            nightUseAccent: true
        });
        mountSurfaceDecal('runestone_frost_glyph', runestoneMesh, runeDecalMat, [0.32 * S, 0.44 * S], {
            face: '+z',
            offsetUV: [0, 0.08 * S],
            surfaceOffset: 0.008 * S,
            parent: runestoneMesh
        });

        // Front-Left (+X, +Z) Faceted Frost Crystal Cluster Seated in Non-Overlapping Pocket
        const crystalPrismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [0.12 * S, 0.02 * S],
            [0.14 * S, 0.62 * S],
            [0.09 * S, 0.84 * S],
            [0, 1.0 * S]
        ], 6)));
        const crystalPocket = makeMesh(
            'frost_crystal_rock_pocket',
            bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.32 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.15, seed: 601 }))),
            matStoneDark
        );
        crystalPocket.position.set(1.14 * S, L.plinthH + 0.06 * S, 0.86 * S);
        animGroup.add(crystalPocket);

        const crystalSpecs = [
            { dx: 0.0, dz: 0.0, sx: 1.05, sy: 0.86, sz: 1.05, rx: 0.12, rz: -0.14, glow: true },
            { dx: 0.16 * S, dz: 0.10 * S, sx: 0.78, sy: 0.62, sz: 0.78, rx: 0.28, rz: -0.32, glow: false },
            { dx: -0.14 * S, dz: 0.12 * S, sx: 0.72, sy: 0.54, sz: 0.72, rx: 0.24, rz: 0.26, glow: false }
        ];
        for (const [idx, cr] of crystalSpecs.entries()) {
            const cMesh = markNamedPart(makeMesh(
                `frost_crystal_shard_${idx + 1}`,
                crystalPrismGeo,
                cr.glow ? matGlow : matIceCore,
                !cr.glow
            ));
            cMesh.scale.set(cr.sx, cr.sy, cr.sz);
            cMesh.position.set(1.14 * S + cr.dx, L.plinthH + 0.04 * S, 0.86 * S + cr.dz);
            cMesh.rotation.set(cr.rx, idx * 0.9, cr.rz);
            animGroup.add(cMesh);
        }
        crystalPrismGeo.dispose();
    }

    // 9. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.12 * S, L.plinthR * 0.74], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, topCapY + 0.14 * S, L.cliffZ + 0.24 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_emitter', animGroup, [0, L.plinthH + 0.24 * S, L.colZ + 0.34 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });

    addAutoCollider(plinthMesh, { name: 'col_waterfall_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([cliffMesh, iceColumnCore], { name: 'col_waterfall_column', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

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