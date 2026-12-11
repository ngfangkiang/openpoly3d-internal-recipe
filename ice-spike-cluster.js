// Asset: ice_spike_cluster | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Faceted glacial crystal spires on sculpted permafrost with snow drifts & optional Nordic rune monolith.

export const meta = {
    id: 'ice_spike_cluster',
    name: 'Ice Spike Cluster',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'environmental_hazard', 'bioluminescent_night'],
    sceneTags: ['ice', 'crystal', 'spike', 'arctic', 'tundra', 'glacier', 'frozen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'aurora_violet', 'frostbite_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spikeHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.45, step: 0.05 },
        clusterDensity: { type: 'number', group: 'structure', default: 7, min: 4, max: 10, step: 1 },
        hasFrostRingAndRune: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Spire Cluster',
            values: { colorway: 'glacier_cyan', accentColor: '', spikeHeight: 1.05, clusterDensity: 7, hasFrostRingAndRune: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Frost Outcrop',
            values: { colorway: 'glacier_cyan', accentColor: '', spikeHeight: 0.75, clusterDensity: 4, hasFrostRingAndRune: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Towering Glacier Crown',
            values: { colorway: 'frostbite_cobalt', accentColor: '', spikeHeight: 1.45, clusterDensity: 10, hasFrostRingAndRune: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Aurora Core Glow',
            values: { colorway: 'aurora_violet', accentColor: '#00E5FF', spikeHeight: 1.1, clusterDensity: 8, hasFrostRingAndRune: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Raw Jagged Ice',
            values: { colorway: 'frostbite_cobalt', accentColor: '#7CE8FF', spikeHeight: 1.25, clusterDensity: 6, hasFrostRingAndRune: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['arctic_ice_arch', 'frozen_boulder_mound', 'nordic_frost_lantern', 'snowy_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_violet', 'frostbite_cobalt'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spikeHeight = clamp(options.spikeHeight, 0.75, 1.45, 1.05);
    const clusterDensity = clampInt(options.clusterDensity, 4, 10, 7);
    const hasFrostRingAndRune = options.hasFrostRingAndRune !== undefined ? Boolean(options.hasFrostRingAndRune) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spikeHeight, clusterDensity, hasFrostRingAndRune, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        glacier_cyan: {
            iceCore: '#4DB6E5',
            iceShell: '#AEEBFF',
            frostTrim: '#D6F3FF',
            snow: '#EEF5FB',
            rock: '#525C6B',
            iron: '#3A414A',
            glow: '#00E5FF'
        },
        aurora_violet: {
            iceCore: '#6E7BD8',
            iceShell: '#C8D4FF',
            frostTrim: '#E2E8FF',
            snow: '#EDF2FA',
            rock: '#4E5063',
            iron: '#383A4A',
            glow: '#9C5CFF'
        },
        frostbite_cobalt: {
            iceCore: '#2E6FD6',
            iceShell: '#8CC9F8',
            frostTrim: '#C7E7FF',
            snow: '#E9F2FA',
            rock: '#475362',
            iron: '#333B46',
            glow: '#38D6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.74 * S,
        plinthH: 0.28 * S,
        heroH: spikeHeight * 1.18 * S,
        rHero: 0.21 * S,
        heroBaseY: 0.16 * S,
        heroTopY: 0.16 * S + spikeHeight * 1.18 * S,
        satRingR: 0.36 * S,
        outerRingR: 0.62 * S,
        relicW: 0.24 * S,
        relicH: 0.38 * S,
        relicD: 0.15 * S,
        clusterDensity,
        hasFrostRingAndRune: hasFrostRingAndRune ? 1 : 0
    });

    const matRock = makeMat('mat_ice_permafrost', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.90,
        metalness: 0.03,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool'
    });
    const matSnow = makeMat('mat_ice_snow_drift', 'primary_surface', {
        color: pal.snow,
        roughness: 0.84,
        metalness: 0.01,
        aoMode: 'cool'
    });
    const matIceCore = makeMat('mat_ice_crystal_core', 'primary_surface', {
        color: pal.iceCore,
        roughness: 0.24,
        metalness: 0.08,
        clearcoat: 0.50,
        clearcoatRoughness: 0.14,
        aoMode: 'cool'
    });
    const matFrostTrim = makeMat('mat_ice_frost_trim', 'secondary_trim', {
        color: pal.frostTrim,
        roughness: 0.38,
        metalness: 0.05,
        aoMode: 'cool'
    });
    const matIceShell = makeMat('mat_ice_crystal_shell', 'glass_clear', {
        color: pal.iceShell,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.68,
        depthWrite: false,
        side: THREE.FrontSide,
        transparentLayer: 'outer',
        aoMode: 'cool'
    });
    const matIron = makeMat('mat_ice_relic_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.32,
        metalness: 0.56,
        hdrMetalness: 0.86
    });
    const matGlowCore = makeMat('mat_ice_glow_heart', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlowCore, { pulseHz: 0.65, pulseAmpRange: [0.8, 1.3] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ice_permafrost) matByName.mat_ice_permafrost.color.set(p.rock);
        if (matByName.mat_ice_snow_drift) matByName.mat_ice_snow_drift.color.set(p.snow);
        if (matByName.mat_ice_crystal_core) matByName.mat_ice_crystal_core.color.set(p.iceCore);
        if (matByName.mat_ice_frost_trim) matByName.mat_ice_frost_trim.color.set(p.frostTrim);
        if (matByName.mat_ice_crystal_shell) matByName.mat_ice_crystal_shell.color.set(p.iceShell);
        if (matByName.mat_ice_glow_heart) {
            matByName.mat_ice_glow_heart.color.set(g);
            setDayEmissive(matByName.mat_ice_glow_heart, g, 0.26);
            setNightEmissive(matByName.mat_ice_glow_heart, g, 1.55);
        }
    });

    const buildCrystalSpireGeo = (rBot, height, sides, shoulderT, flareMul) => {
        const pts = [
            [0, 0],
            [rBot * 0.92, 0.0],
            [rBot, height * 0.10],
            [rBot * flareMul, height * shoulderT],
            [rBot * 0.42, height * 0.80],
            [0, height]
        ];
        const raw = makeLatheProfile(pts, sides, [1.0, 1.0, 0.88]);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.18, 0.28);
    };

    const buildFrostCollarGeo = (rCollar, hCollar, sides) => {
        const pts = [
            [0, 0],
            [rCollar * 1.16, 0],
            [rCollar * 1.04, hCollar * 0.55],
            [rCollar * 0.72, hCollar],
            [0, hCollar]
        ];
        const raw = makeLatheProfile(pts, sides);
        return bakeConvexEdgeHighlight(makeFaceted(raw, true), 0.14, 0.30);
    };

    // 1. Primary Sculpted Permafrost Mound (Implicit Blob, Grounded >= 0)
    const permafrostRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], rx: 0.66 * S, ry: 0.17 * S, rz: 0.60 * S },
        { op: 'add', pos: [-0.28 * S, 0.16 * S, 0.16 * S], rx: 0.34 * S, ry: 0.18 * S, rz: 0.32 * S },
        { op: 'add', pos: [0.30 * S, 0.15 * S, -0.18 * S], rx: 0.36 * S, ry: 0.17 * S, rz: 0.34 * S },
        { op: 'add', pos: [0.06 * S, 0.18 * S, -0.32 * S], rx: 0.34 * S, ry: 0.20 * S, rz: 0.28 * S },
        { op: 'add', pos: [-0.24 * S, 0.13 * S, -0.26 * S], rx: 0.28 * S, ry: 0.14 * S, rz: 0.26 * S },
        { op: 'sub', pos: [0.04 * S, 0.34 * S, 0.28 * S], r: 0.16 * S },
        { op: 'sub', pos: [-0.34 * S, 0.33 * S, -0.08 * S], r: 0.15 * S }
    ], { resolution: 22, blend: 0.12 * S, noiseAmp: 0.022 * S, noiseFreq: 4.2, creaseAO: 0.35, seed: 109 });
    const permafrostGeo = bakeConvexEdgeHighlight(makeFaceted(permafrostRaw, true), 0.12, 0.32);
    const basePlinth = markNamedPart(makeMesh('ice_permafrost_base', permafrostGeo, matRock));
    basePlinth.position.set(0, 0.02 * S, 0);
    animGroup.add(basePlinth);

    // Snow drift cushions tucked over permafrost ledges (front, side, back)
    const snowSpecs = [
        { name: 'snow_drift_front_l', pos: [-0.22 * S, 0.20 * S, 0.28 * S], r: 0.26 * S, sx: 1.35, sy: 0.48, sz: 1.05, ry: 0.35, seed: 17 },
        { name: 'snow_drift_right', pos: [0.34 * S, 0.19 * S, 0.12 * S], r: 0.24 * S, sx: 1.20, sy: 0.46, sz: 1.15, ry: -0.55, seed: 29 },
        { name: 'snow_drift_rear', pos: [-0.08 * S, 0.22 * S, -0.34 * S], r: 0.28 * S, sx: 1.42, sy: 0.52, sz: 0.96, ry: 0.18, seed: 43 }
    ];
    for (const sd of snowSpecs) {
        const sGeo = makeSmoothBlob(sd.r, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: sd.sx, scaleY: sd.sy, scaleZ: sd.sz, seed: sd.seed });
        const sMesh = makeMesh(sd.name, sGeo, matSnow);
        sMesh.position.set(sd.pos[0], sd.pos[1], sd.pos[2]);
        sMesh.rotation.y = sd.ry;
        animGroup.add(sMesh);
    }

    // Perimeter permafrost rock outcrops (back-3/4 and side visual interest)
    const rockSpecs = [
        { name: 'tundra_rock_rear_l', pos: [-0.46 * S, 0.09 * S, -0.34 * S], r: 0.17 * S, sx: 1.2, sy: 0.78, sz: 1.0, rx: 0.08, ry: 0.6, seed: 51 },
        { name: 'tundra_rock_rear_r', pos: [0.42 * S, 0.10 * S, -0.36 * S], r: 0.19 * S, sx: 1.15, sy: 0.84, sz: 0.95, rx: -0.06, ry: -0.8, seed: 67 },
        { name: 'tundra_rock_front_l', pos: [-0.52 * S, 0.08 * S, 0.22 * S], r: 0.15 * S, sx: 1.1, sy: 0.72, sz: 1.15, rx: 0.05, ry: 1.1, seed: 83 }
    ];
    for (const rk of rockSpecs) {
        const rRaw = makeSmoothBlob(rk.r, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed });
        const rMesh = makeMesh(rk.name, bakeConvexEdgeHighlight(makeFaceted(rRaw, true), 0.12, 0.34), matRock);
        rMesh.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        rMesh.rotation.set(rk.rx, rk.ry, 0);
        animGroup.add(rMesh);
    }

    // 2. Hero Central Glacial Spire (Inner Core + Translucent Faceted Sheath + Localized Heart Crystal + Side Splinters)
    const heroTiltX = -0.09;
    const heroTiltZ = 0.07;

    const heroCoreGeo = buildCrystalSpireGeo(L.rHero * 0.88, L.heroH * 0.96, 6, 0.36, 0.86);
    const heroCore = markNamedPart(makeMesh('ice_hero_spire_core', heroCoreGeo, matIceCore));
    heroCore.position.set(-0.02 * S, L.heroBaseY, -0.02 * S);
    heroCore.rotation.set(heroTiltX, 0.28, heroTiltZ);
    animGroup.add(heroCore);

    const heroShellGeo = buildCrystalSpireGeo(L.rHero * 1.05, L.heroH * 1.02, 6, 0.38, 0.89);
    const heroShell = markNamedPart(makeMesh('ice_hero_spire_shell', heroShellGeo, matIceShell, false));
    heroShell.position.set(-0.02 * S, L.heroBaseY - 0.01 * S, -0.02 * S);
    heroShell.rotation.set(heroTiltX, 0.28, heroTiltZ);
    animGroup.add(heroShell);

    const heroCollar = makeMesh('ice_hero_frost_collar', buildFrostCollarGeo(L.rHero * 1.24, 0.18 * S, 7), matFrostTrim);
    heroCollar.position.set(-0.02 * S, L.heroBaseY + 0.01 * S, -0.02 * S);
    heroCollar.rotation.y = 0.52;
    animGroup.add(heroCollar);

    // Localized glowing heart crystal nestled at the hero root (<= 10% accent area)
    const heartGeo = buildCrystalSpireGeo(0.085 * S, 0.34 * S, 6, 0.42, 0.95);
    const heartMesh = markNamedPart(makeMesh('ice_heart_crystal', heartGeo, matGlowCore, false));
    heartMesh.position.set(0.08 * S, L.heroBaseY + 0.06 * S, 0.12 * S);
    heartMesh.rotation.set(0.32, 0.45, -0.22);
    animGroup.add(heartMesh);

    // Asymmetric secondary crystal splinters branching off the hero spire
    const splinterSpecs = [
        { name: 'hero_splinter_l', pos: [-0.14 * S, L.heroBaseY + 0.26 * S, 0.04 * S], r: 0.075 * S, h: L.heroH * 0.42, rx: 0.16, ry: 0.8, rz: 0.44 },
        { name: 'hero_splinter_rear', pos: [0.06 * S, L.heroBaseY + 0.32 * S, -0.14 * S], r: 0.068 * S, h: L.heroH * 0.38, rx: -0.38, ry: -0.4, rz: -0.18 }
    ];
    for (const sp of splinterSpecs) {
        const spMesh = makeMesh(sp.name, buildCrystalSpireGeo(sp.r, sp.h, 5, 0.34, 0.84), matIceCore);
        spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        spMesh.rotation.set(sp.rx, sp.ry, sp.rz);
        animGroup.add(spMesh);
    }

    // 3. Satellite Crystal Spikes (Controlled by clusterDensity: 4..10)
    const satCount = Math.max(3, clusterDensity - 1);
    for (let i = 0; i < satCount; i++) {
        const frac = i / satCount;
        const baseAz = frac * Math.PI * 2 + 0.42 + (rand() - 0.5) * 0.22;
        const tierMod = (i % 3 === 0) ? 0.74 : (i % 3 === 1 ? 0.56 : 0.42);
        const satH = L.heroH * (tierMod + (rand() - 0.5) * 0.08);
        const rSat = L.rHero * (0.48 + tierMod * 0.34);
        const dist = L.satRingR * (0.72 + (1 - tierMod) * 0.55);
        const sx = Math.cos(baseAz) * dist;
        const sz = Math.sin(baseAz) * dist;
        const splayTilt = 0.24 + (1 - tierMod) * 0.30;
        const sides = (i % 2 === 0) ? 6 : 5;

        const satCoreGeo = buildCrystalSpireGeo(rSat, satH, sides, 0.34, 0.85);
        const satMesh = markNamedPart(makeMesh(`ice_sat_spike_${i + 1}`, satCoreGeo, i % 3 === 1 ? matFrostTrim : matIceCore));
        satMesh.position.set(sx, 0.14 * S, sz);
        satMesh.rotation.order = 'YXZ';
        satMesh.rotation.set(Math.sin(baseAz) * splayTilt, -baseAz + 0.3, -Math.cos(baseAz) * splayTilt);
        animGroup.add(satMesh);

        if (i < 3) {
            const shellGeo = buildCrystalSpireGeo(rSat * 1.12, satH * 1.03, sides, 0.36, 0.88);
            const satShell = makeMesh(`ice_sat_shell_${i + 1}`, shellGeo, matIceShell, false);
            satShell.position.copy(satMesh.position);
            satShell.rotation.copy(satMesh.rotation);
            animGroup.add(satShell);

            const colMesh = makeMesh(`ice_sat_collar_${i + 1}`, buildFrostCollarGeo(rSat * 1.25, 0.12 * S, 6), matFrostTrim);
            colMesh.position.set(sx, 0.13 * S, sz);
            colMesh.rotation.y = baseAz;
            animGroup.add(colMesh);
        }
    }

    // 4. Optional Hero Asymmetric Relic Monolith, Rune Plaque, Outer Frost Teeth & Ice Bridges
    if (hasFrostRingAndRune) {
        const relicX = 0.40 * S;
        const relicZ = 0.34 * S;
        const relicYaw = 0.48;
        const relicMesh = markNamedPart(makeMesh(
            'arctic_rune_monolith',
            bakeConvexEdgeHighlight(makeRoundedBox(L.relicW, L.relicH, L.relicD, 0.025 * S, 2, 2.35, 0.86), 0.14, 0.30),
            matRock
        ));
        relicMesh.position.set(relicX, 0.12 * S + L.relicH * 0.5, relicZ);
        relicMesh.rotation.set(-0.06, relicYaw, -0.05);
        animGroup.add(relicMesh);

        const ironBand = makeMesh(
            'arctic_relic_iron_band',
            bakeConvexEdgeHighlight(makeRoundedBox(L.relicW + 0.028 * S, 0.055 * S, L.relicD + 0.028 * S, 0.012 * S, 1, 2.5), 0.15, 0.32),
            matIron
        );
        ironBand.position.set(relicX, 0.12 * S + L.relicH * 0.28, relicZ);
        ironBand.rotation.copy(relicMesh.rotation);
        animGroup.add(ironBand);

        const runeDecalMat = makeCanvasDecal('mat_arctic_rune_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = Math.round(w * 0.045);
            ctx2d.lineCap = 'round';
            ctx2d.lineJoin = 'round';
            const cx = w * 0.5;
            const cy = h * 0.5;
            const rad = w * 0.34;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - rad);
            ctx2d.lineTo(cx, cy + rad);
            ctx2d.moveTo(cx - rad * 0.65, cy - rad * 0.35);
            ctx2d.lineTo(cx, cy - rad * 0.85);
            ctx2d.lineTo(cx + rad * 0.65, cy - rad * 0.35);
            ctx2d.moveTo(cx - rad * 0.58, cy + rad * 0.25);
            ctx2d.lineTo(cx, cy - rad * 0.20);
            ctx2d.lineTo(cx + rad * 0.58, cy + rad * 0.25);
            ctx2d.moveTo(cx - rad * 0.40, cy + rad * 0.72);
            ctx2d.lineTo(cx + rad * 0.40, cy + rad * 0.72);
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy - rad * 0.20, w * 0.055, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512,
            height: 512,
            roughness: 0.25,
            metalness: 0.10,
            dayEmissive: glowHex,
            dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex,
            nightEmissiveIntensity: 1.45,
            nightUseAccent: true
        });
        mountSurfaceDecal('arctic_rune_plaque', relicMesh, runeDecalMat, [L.relicW * 0.76, L.relicH * 0.52], {
            face: '+z',
            offsetUV: [0, 0.04 * S],
            surfaceOffset: 0.006 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });

        // 5 Outer perimeter low frost shards (including back-3/4 silhouette accents)
        for (let k = 0; k < 5; k++) {
            const ang = k * (Math.PI * 2 / 5) + 1.05;
            const fx = Math.cos(ang) * L.outerRingR;
            const fz = Math.sin(ang) * L.outerRingR;
            const shardH = (0.24 + (k % 2) * 0.11) * S;
            const shardMesh = makeMesh(`frost_ring_shard_${k + 1}`, buildCrystalSpireGeo(0.068 * S, shardH, 5, 0.32, 0.82), matFrostTrim);
            shardMesh.position.set(fx, 0.08 * S, fz);
            shardMesh.rotation.order = 'YXZ';
            shardMesh.rotation.set(Math.sin(ang) * 0.52, -ang, -Math.cos(ang) * 0.52);
            animGroup.add(shardMesh);
        }

        // Crystalline ice-bridge struts anchoring hero spire to adjacent permafrost ledges
        makeStrutBetween('ice_bridge_strut_l', [-0.08 * S, L.heroBaseY + 0.34 * S, 0.02 * S], [-0.42 * S, 0.14 * S, 0.22 * S], [0.026 * S, 0.042 * S], matFrostTrim, { parent: animGroup, embed: 0.03 * S, radialSeg: 5 });
        makeStrutBetween('ice_bridge_strut_rear', [0.02 * S, L.heroBaseY + 0.30 * S, -0.06 * S], [0.34 * S, 0.15 * S, -0.30 * S], [0.024 * S, 0.038 * S], matFrostTrim, { parent: animGroup, embed: 0.03 * S, radialSeg: 5 });
    }

    addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('vfx_emitter', animGroup, [-0.02 * S, L.heroTopY + 0.04 * S, -0.02 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider(basePlinth, { name: 'col_ice_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroCore, { name: 'col_ice_hero_spire', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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