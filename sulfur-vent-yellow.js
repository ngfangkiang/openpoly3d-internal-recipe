// Asset: sulfur_vent_yellow | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'sulfur_vent_yellow',
    name: 'Yellow Sulfur Vent',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['geothermal_vent', 'night_glow', 'vfx_emitter', 'equippable_sockets'],
    sceneTags: ['volcanic', 'sulfur', 'vent', 'fumarole', 'geothermal', 'lava', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bright_sulfur', options: ['bright_sulfur', 'amber_brimstone', 'acid_lime'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ventHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.25, max: 2.55, step: 0.15 },
        hasCrystalSpire: { type: 'boolean', group: 'structure', default: true },
        hasSteamPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bright Sulfur Vent', values: { colorway: 'bright_sulfur', accentColor: '', ventHeight: 1.85, hasCrystalSpire: true, hasSteamPlume: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Dormant Fumarole', values: { colorway: 'bright_sulfur', accentColor: '', ventHeight: 1.25, hasCrystalSpire: false, hasSteamPlume: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Towering Brimstone Stack', values: { colorway: 'amber_brimstone', accentColor: '', ventHeight: 2.55, hasCrystalSpire: true, hasSteamPlume: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Night Glowing Vent', values: { colorway: 'acid_lime', accentColor: '#FF8C1A', ventHeight: 2.0, hasCrystalSpire: true, hasSteamPlume: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crystalline Calm Cone', values: { colorway: 'amber_brimstone', accentColor: '#FFD52E', ventHeight: 1.55, hasCrystalSpire: true, hasSteamPlume: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['obsidian_magma_pillar', 'basalt_lava_pool', 'charred_ash_tree', 'volcanic_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bright_sulfur', 'amber_brimstone', 'acid_lime'], 'bright_sulfur');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ventHeight = clamp(options.ventHeight, 1.25, 2.55, 1.85);
    const hasCrystalSpire = options.hasCrystalSpire !== undefined ? Boolean(options.hasCrystalSpire) : true;
    const hasSteamPlume = options.hasSteamPlume !== undefined ? Boolean(options.hasSteamPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, ventHeight, hasCrystalSpire, hasSteamPlume, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bright_sulfur: {
            basalt: '#3B3F48', tuff: '#54524C', crust: '#E8C92A', vein: '#C78A1C',
            crystal: '#F7E348', pool: '#D9B424', steam: '#F6F0C2', glow: '#FF9E2C'
        },
        amber_brimstone: {
            basalt: '#35343B', tuff: '#524943', crust: '#DCA622', vein: '#B56318',
            crystal: '#F4C63D', pool: '#C98A1A', steam: '#F5E4B8', glow: '#FF6B1A'
        },
        acid_lime: {
            basalt: '#363E42', tuff: '#4C524A', crust: '#D4DB2C', vein: '#9EA81E',
            crystal: '#E9F553', pool: '#B8C924', steam: '#EFF5BE', glow: '#FFB82E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bright_sulfur;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const mainH = ventHeight * S;
    const sideH = mainH * 0.56;
    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 1.38 * S,
        mainH,
        chimneyBaseY: plinthH - 0.04 * S,
        chimneyTopY: plinthH - 0.04 * S + mainH,
        rChimneyBase: 0.72 * S,
        rChimneyTop: 0.30 * S,
        sideH,
        sideX: 0.64 * S,
        sideZ: 0.34 * S,
        sideTopY: plinthH - 0.03 * S + sideH,
        rSideBase: 0.42 * S,
        rSideTop: 0.17 * S,
        poolX: -0.58 * S,
        poolZ: 0.52 * S,
        rPool: 0.38 * S,
        rCrystal: 0.11 * S
    });

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03, microKind: 'stone'
    });
    const matTuff = makeMat('mat_vent_tuff', 'stone_mineral', {
        color: pal.tuff, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matCrust = makeMat('mat_sulfur_crust', 'primary_surface', {
        color: pal.crust, roughness: 0.78, metalness: 0.02, microKind: 'stone'
    });
    const matVein = makeMat('mat_sulfur_vein', 'secondary_trim', {
        color: pal.vein, roughness: 0.66, metalness: 0.05, microKind: 'stone'
    });
    const matCrystal = makeMat('mat_sulfur_crystal', 'secondary_trim', {
        color: pal.crystal, roughness: 0.22, metalness: 0.12, hdrClearcoat: 0.45
    });
    const matPool = makeMat('mat_sulfur_pool', 'glass_clear', {
        color: pal.pool, roughness: 0.12, metalness: 0.14
    });
    const matSteam = makeMat('mat_steam_plume', 'primary_surface', {
        color: pal.steam, roughness: 0.84, metalness: 0.0
    });
    const matCore = makeMat('mat_vent_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bright_sulfur;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_tuff) matByName.mat_vent_tuff.color.set(p.tuff);
        if (matByName.mat_sulfur_crust) matByName.mat_sulfur_crust.color.set(p.crust);
        if (matByName.mat_sulfur_vein) matByName.mat_sulfur_vein.color.set(p.vein);
        if (matByName.mat_sulfur_crystal) matByName.mat_sulfur_crystal.color.set(p.crystal);
        if (matByName.mat_sulfur_pool) matByName.mat_sulfur_pool.color.set(p.pool);
        if (matByName.mat_steam_plume) matByName.mat_steam_plume.color.set(p.steam);
        if (matByName.mat_vent_core) {
            matByName.mat_vent_core.color.set(g);
            setDayEmissive(matByName.mat_vent_core, g, 0.45);
            setNightEmissive(matByName.mat_vent_core, g, 1.65);
        }
    });

    const segMain = lodSeg(18, 12);
    const segSub = lodSeg(14, 10);

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.34],
        [L.rPlinth * 0.94, L.plinthH * 0.78],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ], segMain, [1.06, 1.0, 0.96]);
    const plinthMesh = markNamedPart(makeMesh('vent_basalt_plinth', plinthGeo, matBasalt));
    animGroup.add(plinthMesh);

    const upperTerraceGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.78, 0],
        [L.rPlinth * 0.74, 0.14 * S],
        [L.rPlinth * 0.64, 0.18 * S],
        [0, 0.18 * S]
    ], segMain, [0.98, 1.0, 1.04]);
    const upperTerrace = makeMesh('vent_tuff_terrace', upperTerraceGeo, matTuff);
    upperTerrace.position.set(-0.04 * S, L.plinthH - 0.03 * S, -0.06 * S);
    animGroup.add(upperTerrace);

    const mainThroatBot = L.mainH * 0.68;
    const mainChimneyGeo = makeLatheProfile([
        [0, 0],
        [L.rChimneyBase * 1.12, 0],
        [L.rChimneyBase * 1.04, L.mainH * 0.18],
        [L.rChimneyBase * 0.84, L.mainH * 0.36],
        [L.rChimneyBase * 0.88, L.mainH * 0.46],
        [L.rChimneyBase * 0.68, L.mainH * 0.68],
        [L.rChimneyBase * 0.54, L.mainH * 0.88],
        [L.rChimneyTop * 1.18, L.mainH * 0.96],
        [L.rChimneyTop * 1.02, L.mainH],
        [L.rChimneyTop * 0.66, L.mainH * 0.96],
        [L.rChimneyTop * 0.56, mainThroatBot],
        [0, mainThroatBot]
    ], segMain, [1.04, 1.0, 0.96]);
    const mainChimney = markNamedPart(makeMesh('vent_main_chimney', mainChimneyGeo, matCrust));
    mainChimney.position.set(0, L.chimneyBaseY, 0);
    animGroup.add(mainChimney);

    const mainRimCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rChimneyTop * 1.26, 0],
        [L.rChimneyTop * 1.32, 0.10 * S],
        [L.rChimneyTop * 1.14, 0.18 * S],
        [L.rChimneyTop * 0.72, 0.16 * S],
        [L.rChimneyTop * 0.64, 0.02 * S],
        [0, 0.02 * S]
    ], segMain, [1.05, 1.0, 0.95]);
    const mainRimCollar = markNamedPart(makeMesh('vent_main_rim_collar', mainRimCollarGeo, matVein));
    mainRimCollar.position.set(0, L.chimneyTopY - 0.13 * S, 0);
    animGroup.add(mainRimCollar);

    const mainCoreGeo = makeSmoothBlob(L.rChimneyTop * 0.60, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0 });
    const mainCore = markNamedPart(makeMesh('vent_throat_core', mainCoreGeo, matCore, false));
    mainCore.position.set(0, L.chimneyBaseY + mainThroatBot + 0.06 * S, 0);
    animGroup.add(mainCore);

    const sideThroatBot = L.sideH * 0.64;
    const sideChimneyGeo = makeLatheProfile([
        [0, 0],
        [L.rSideBase * 1.10, 0],
        [L.rSideBase * 0.92, L.sideH * 0.30],
        [L.rSideBase * 0.76, L.sideH * 0.65],
        [L.rSideTop * 1.16, L.sideH * 0.95],
        [L.rSideTop * 0.98, L.sideH],
        [L.rSideTop * 0.62, L.sideH * 0.94],
        [L.rSideTop * 0.54, sideThroatBot],
        [0, sideThroatBot]
    ], segSub, [0.96, 1.0, 1.05]);
    const sideChimney = markNamedPart(makeMesh('vent_side_chimney', sideChimneyGeo, matCrust));
    sideChimney.position.set(L.sideX, L.plinthH - 0.03 * S, L.sideZ);
    sideChimney.rotation.set(0.05, 0.4, -0.07);
    animGroup.add(sideChimney);

    const sideCoreGeo = makeSmoothBlob(L.rSideTop * 0.58, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.5, scaleZ: 1.0 });
    const sideCore = makeMesh('vent_side_throat_core', sideCoreGeo, matCore, false);
    sideCore.position.set(L.sideX + 0.03 * S, L.plinthH - 0.03 * S + sideThroatBot + 0.04 * S, L.sideZ + 0.02 * S);
    animGroup.add(sideCore);

    const crustApronConfigs = [
        [0.44 * S, L.chimneyBaseY + L.mainH * 0.24, -0.34 * S, 0.34 * S, 1.35, 0.55, 1.10, 0.14, -0.22],
        [-0.46 * S, L.chimneyBaseY + L.mainH * 0.32, 0.26 * S, 0.30 * S, 1.15, 0.60, 1.28, -0.18, 0.20],
        [0.06 * S, L.chimneyBaseY + L.mainH * 0.54, 0.44 * S, 0.24 * S, 1.30, 0.48, 0.92, 0.24, 0.08]
    ];
    for (let i = 0; i < crustApronConfigs.length; i++) {
        const [cx, cy, cz, rad, sx, sy, sz, rx, rz] = crustApronConfigs[i];
        const geo = makeSmoothBlob(rad, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 101 + i * 17 });
        const m = makeMesh(`sulfur_crust_apron_${i + 1}`, geo, i % 2 === 0 ? matVein : matCrust);
        m.position.set(cx, cy, cz);
        m.rotation.set(rx, rand() * Math.PI, rz);
        animGroup.add(m);
    }

    const hexPts = [];
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a), Math.sin(a)]);
    }
    const pillarConfigs = [
        [-0.82 * S, -0.52 * S, 0.22 * S, 0.78 * S, 0.06, -0.08],
        [-0.54 * S, -0.86 * S, 0.20 * S, 0.96 * S, -0.05, 0.06],
        [-0.18 * S, -0.92 * S, 0.19 * S, 0.62 * S, 0.04, 0.05],
        [0.42 * S, -0.82 * S, 0.21 * S, 0.84 * S, -0.06, -0.04],
        [0.92 * S, -0.34 * S, 0.18 * S, 0.56 * S, 0.05, -0.07],
        [-0.96 * S, 0.10 * S, 0.17 * S, 0.50 * S, -0.04, 0.08]
    ];
    for (let i = 0; i < pillarConfigs.length; i++) {
        const [px, pz, rHex, pH, rx, rz] = pillarConfigs[i];
        const scaledPts = hexPts.map(([hx, hz]) => [hx * rHex, hz * rHex]);
        const rawGeo = makeBeveledExtrude(scaledPts, pH, 0.022 * S, { axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2 });
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(rawGeo));
        const pillar = makeMesh(`basalt_pillar_${i + 1}`, pGeo, i % 2 === 0 ? matBasalt : matTuff);
        pillar.position.set(px, L.plinthH * 0.45 + pH * 0.5, pz);
        pillar.rotation.set(rx, i * 0.52, rz);
        animGroup.add(pillar);
    }

    const boulderConfigs = [
        [0.98 * S, 0.52 * S, 0.22 * S, 1.25, 0.72, 1.05],
        [0.24 * S, 1.02 * S, 0.20 * S, 1.30, 0.65, 0.95],
        [-0.98 * S, 0.64 * S, 0.19 * S, 1.15, 0.70, 1.18],
        [-0.86 * S, -0.78 * S, 0.24 * S, 1.20, 0.76, 1.10],
        [0.78 * S, -0.72 * S, 0.21 * S, 1.18, 0.68, 1.15]
    ];
    for (let i = 0; i < boulderConfigs.length; i++) {
        const [bx, bz, rad, sx, sy, sz] = boulderConfigs[i];
        const bGeo = makeSmoothBlob(rad, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 211 + i * 29 });
        const bMesh = makeMesh(`basalt_boulder_${i + 1}`, bGeo, matBasalt);
        bMesh.position.set(bx, Math.max(rad * sy * 0.85, L.plinthH * 0.58), bz);
        bMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(bMesh);
    }

    const poolRimGeo = makeLatheProfile([
        [0, 0],
        [L.rPool * 1.22, 0],
        [L.rPool * 1.26, 0.12 * S],
        [L.rPool * 1.12, 0.18 * S],
        [L.rPool * 0.94, 0.16 * S],
        [L.rPool * 0.90, 0.06 * S],
        [0, 0.06 * S]
    ], segSub, [1.08, 1.0, 0.92]);
    const poolRim = markNamedPart(makeMesh('sulfur_pool_basin', poolRimGeo, matCrust));
    poolRim.position.set(L.poolX, L.plinthH - 0.04 * S, L.poolZ);
    animGroup.add(poolRim);

    const poolSurfGeo = makeLatheProfile([
        [0, 0],
        [L.rPool * 0.93, 0],
        [L.rPool * 0.93, 0.03 * S],
        [0, 0.03 * S]
    ], segSub, [1.08, 1.0, 0.92]);
    const poolSurf = markNamedPart(makeMesh('sulfur_pool_surface', poolSurfGeo, matPool, false));
    poolSurf.position.set(L.poolX, L.plinthH + 0.08 * S, L.poolZ);
    animGroup.add(poolSurf);

    const bubbleOffsets = [
        [-0.08 * S, 0.06 * S, 0.075 * S],
        [0.11 * S, -0.05 * S, 0.058 * S],
        [0.02 * S, 0.13 * S, 0.046 * S]
    ];
    for (let i = 0; i < bubbleOffsets.length; i++) {
        const [dx, dz, rBub] = bubbleOffsets[i];
        const bubGeo = makeSmoothBlob(rBub, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.0 });
        const bub = makeMesh(`sulfur_bubble_${i + 1}`, bubGeo, matCrystal);
        bub.position.set(L.poolX + dx, L.plinthH + 0.11 * S, L.poolZ + dz);
        animGroup.add(bub);
    }

    const slabPts = hexPts.map(([hx, hz]) => [hx * 0.30 * S, hz * 0.30 * S]);
    const slabGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(slabPts, 0.12 * S, 0.018 * S, { axis: 'y', cornerRadius: 0.02 * S })));
    const mineralSlab = markNamedPart(makeMesh('vent_mineral_slab', slabGeo, matTuff));
    mineralSlab.position.set(0.18 * S, L.plinthH + 0.02 * S, 0.76 * S);
    animGroup.add(mineralSlab);

    const crustDecalMat = makeCanvasDecal('mat_sulfur_rosette_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
        grad.addColorStop(0, '#FFF275');
        grad.addColorStop(0.45, pal.crust);
        grad.addColorStop(0.82, pal.vein);
        grad.addColorStop(1, 'rgba(199,138,28,0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF8A6';
        ctx2d.lineWidth = w * 0.024;
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.14, cy + Math.sin(a) * rad * 0.14);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
            ctx2d.stroke();
        }
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.08 });
    mountSurfaceDecal('vent_sulfur_rosette', mineralSlab, crustDecalMat, [0.46 * S, 0.46 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    if (hasCrystalSpire) {
        const crystalSpecs = [
            [0.44 * S, L.chimneyBaseY + L.mainH * 0.18, 0.12 * S, 0.54 * S, L.rCrystal * 1.10, 0.22, 0.35, -0.34],
            [0.54 * S, L.chimneyBaseY + L.mainH * 0.12, 0.02 * S, 0.38 * S, L.rCrystal * 0.85, 0.12, 0.90, -0.48],
            [0.36 * S, L.chimneyBaseY + L.mainH * 0.22, -0.18 * S, 0.46 * S, L.rCrystal * 0.92, -0.26, 0.60, -0.28],
            [-0.48 * S, L.chimneyBaseY + L.mainH * 0.28, -0.24 * S, 0.52 * S, L.rCrystal * 1.02, -0.22, -0.40, 0.36],
            [-0.58 * S, L.chimneyBaseY + L.mainH * 0.16, -0.10 * S, 0.34 * S, L.rCrystal * 0.78, -0.10, -1.10, 0.46],
            [-0.14 * S, L.chimneyBaseY + L.mainH * 0.42, -0.44 * S, 0.48 * S, L.rCrystal * 0.90, -0.40, 0.20, 0.12],
            [L.sideX + 0.22 * S, L.plinthH + L.sideH * 0.28, L.sideZ + 0.12 * S, 0.34 * S, L.rCrystal * 0.76, 0.24, 0.45, -0.36],
            [L.sideX - 0.14 * S, L.plinthH + L.sideH * 0.36, L.sideZ + 0.22 * S, 0.28 * S, L.rCrystal * 0.66, 0.34, -0.25, 0.18],
            [0.18 * S, L.chimneyBaseY + L.mainH * 0.62, -0.32 * S, 0.36 * S, L.rCrystal * 0.74, -0.32, 0.50, -0.22]
        ];
        for (let i = 0; i < crystalSpecs.length; i++) {
            const [cx, cy, cz, cLen, rCrys, rx, ry, rz] = crystalSpecs[i];
            const rawCrys = makeLatheProfile([
                [0, 0],
                [rCrys * 0.88, 0],
                [rCrys, cLen * 0.66],
                [rCrys * 0.45, cLen * 0.88],
                [0, cLen]
            ], 6);
            const crysGeo = bakeConvexEdgeHighlight(makeFaceted(rawCrys));
            const crys = makeMesh(`sulfur_crystal_spire_${i + 1}`, crysGeo, matCrystal);
            crys.position.set(cx, cy, cz);
            crys.rotation.set(rx, ry, rz);
            if (i === 0) markNamedPart(crys);
            animGroup.add(crys);
        }

        const bridgeGeo = makeTaperedTube([
            [0.24 * S, L.chimneyBaseY + L.mainH * 0.38, 0.14 * S],
            [0.44 * S, L.chimneyBaseY + L.mainH * 0.30, 0.24 * S],
            [L.sideX - 0.04 * S, L.plinthH + L.sideH * 0.52, L.sideZ - 0.02 * S]
        ], [0.13 * S, 0.10 * S, 0.11 * S], 10, 8);
        const crustBridge = makeMesh('vent_sulfur_bridge', bridgeGeo, matVein);
        animGroup.add(crustBridge);
    }

    if (hasSteamPlume) {
        const mainPuffs = [
            [0, L.chimneyTopY + 0.08 * S, 0, 0.20 * S, 1.10, 0.90, 1.05, false],
            [0.08 * S, L.chimneyTopY + 0.34 * S, -0.04 * S, 0.27 * S, 1.18, 0.92, 1.12, false],
            [0.20 * S, L.chimneyTopY + 0.66 * S, -0.08 * S, 0.34 * S, 1.24, 0.88, 1.16, true],
            [0.34 * S, L.chimneyTopY + 0.98 * S, -0.14 * S, 0.25 * S, 1.22, 0.84, 1.10, true]
        ];
        for (let i = 0; i < mainPuffs.length; i++) {
            const [px, py, pz, rPuff, sx, sy, sz, isFloat] = mainPuffs[i];
            const puffGeo = makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 401 + i * 23 });
            const puff = makeMesh(`vent_steam_puff_${i + 1}`, puffGeo, matSteam, false);
            puff.position.set(px, py, pz);
            if (isFloat) puff.userData.allowFloat = true;
            if (i === 1) markNamedPart(puff);
            animGroup.add(puff);
        }

        const sidePuffs = [
            [L.sideX + 0.02 * S, L.sideTopY + 0.06 * S, L.sideZ + 0.02 * S, 0.13 * S, false],
            [L.sideX + 0.12 * S, L.sideTopY + 0.26 * S, L.sideZ - 0.03 * S, 0.18 * S, true]
        ];
        for (let i = 0; i < sidePuffs.length; i++) {
            const [px, py, pz, rPuff, isFloat] = sidePuffs[i];
            const puffGeo = makeSmoothBlob(rPuff, { wSeg: 9, hSeg: 7, amp: 0.11, scaleX: 1.15, scaleY: 0.90, scaleZ: 1.08, seed: 509 + i * 19 });
            const puff = makeMesh(`vent_side_steam_${i + 1}`, puffGeo, matSteam, false);
            puff.position.set(px, py, pz);
            if (isFloat) puff.userData.allowFloat = true;
            animGroup.add(puff);
        }
    }

    addSocket('vfx_exhaust', animGroup, [0, L.chimneyTopY + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.rPlinth + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.sideX, L.sideTopY + 0.03 * S, L.sideZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthMesh, { name: 'col_vent_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainChimney, { name: 'col_vent_chimney', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}