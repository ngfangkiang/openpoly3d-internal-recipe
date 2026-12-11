// Asset: tall_crystal_spire | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Blueprint: Faceted hexagonal elven crystal monolith on stepped stone plinth & basalt cradle,
// with 512px filigree rune stele, basal brass clasps, localized glowing veins, and optional orbiting crown.

export const meta = {
    id: 'tall_crystal_spire',
    name: 'Tall Crystal Spire',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['crystal_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['crystal', 'spire', 'monolith', 'fantasy', 'elven', 'arcane', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_cyan', options: ['aether_cyan', 'amethyst_dusk', 'solar_citrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 5.8, min: 4.2, max: 7.4, step: 0.4 },
        clusterDensity: { type: 'select', group: 'structure', default: 'balanced', options: ['minimal', 'balanced', 'abundant'] },
        hasOrbitingCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aether Crystal Spire',
            values: { colorway: 'aether_cyan', accentColor: '', spireHeight: 5.8, clusterDensity: 'balanced', hasOrbitingCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Shaded Shard',
            values: { colorway: 'aether_cyan', accentColor: '', spireHeight: 4.2, clusterDensity: 'minimal', hasOrbitingCrown: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Amethyst Monolith',
            values: { colorway: 'amethyst_dusk', accentColor: '', spireHeight: 7.4, clusterDensity: 'abundant', hasOrbitingCrown: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Arcane Beacon',
            values: { colorway: 'amethyst_dusk', accentColor: '#00E5FF', spireHeight: 6.2, clusterDensity: 'balanced', hasOrbitingCrown: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Citrine Cluster Outcrop',
            values: { colorway: 'solar_citrine', accentColor: '#FF9E2C', spireHeight: 5.0, clusterDensity: 'abundant', hasOrbitingCrown: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_mana_fountain', 'crystal_cave_archway', 'arcane_rune_pedestal', 'floating_crystal_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_cyan', 'amethyst_dusk', 'solar_citrine'], 'aether_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 4.2, 7.4, 5.8);
    const clusterDensity = pick(options.clusterDensity, ['minimal', 'balanced', 'abundant'], 'balanced');
    const hasOrbitingCrown = options.hasOrbitingCrown !== undefined ? Boolean(options.hasOrbitingCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterDensity, hasOrbitingCrown, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aether_cyan: {
            crystalMain: '#38B6E8', crystalFacet: '#1E7CB8', glow: '#00E5FF',
            plinth: '#CFD5DE', rock: '#4F5766', moss: '#4C9A5E', brass: '#D8A84E'
        },
        amethyst_dusk: {
            crystalMain: '#9452D6', crystalFacet: '#5C2C96', glow: '#FF4FD8',
            plinth: '#C8C5D4', rock: '#484558', moss: '#468868', brass: '#D4A24C'
        },
        solar_citrine: {
            crystalMain: '#E8A838', crystalFacet: '#B86A1E', glow: '#FFB830',
            plinth: '#D9D1C3', rock: '#5A534C', moss: '#5E9644', brass: '#CFA044'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shardCounts = { minimal: 3, balanced: 6, abundant: 10 };
    const shardCount = shardCounts[clusterDensity] || 6;

    const L = strictLayout({
        S,
        plinthH1: 0.30 * S,
        plinthH2: 0.24 * S,
        rPlinth1: 1.92 * S,
        rPlinth2: 1.56 * S,
        cradleBaseY: 0.44 * S,
        spireBaseY: 0.50 * S,
        spireH: spireHeight * S,
        rSpireBase: 0.54 * S,
        rSpireShoulder: 0.62 * S,
        rSpireNeck: 0.42 * S,
        rHalo: 0.92 * S,
        rBeacon: 0.24 * S,
        shardCount
    });

    const matPlinth = makeMat('mat_spire_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_spire_basalt', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.03,
        microKind: 'stone', aoMode: 'cool'
    });
    const matMoss = makeMat('mat_spire_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.80, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_spire_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystalMain = makeMat('mat_spire_crystal_main', 'primary_surface', {
        color: pal.crystalMain, roughness: 0.14, metalness: 0.22,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08,
        aoAxis: 'y', aoBottom: 0.68, aoTop: 1.04
    });
    const matCrystalFacet = makeMat('mat_spire_crystal_facet', 'secondary_trim', {
        color: pal.crystalFacet, roughness: 0.16, metalness: 0.26,
        hdrClearcoat: 0.78, hdrClearcoatRoughness: 0.10,
        aoAxis: 'y', aoBottom: 0.64, aoTop: 1.02
    });
    const matCrystalCore = makeMat('mat_spire_emissive_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCrystalCore, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    const matRuneDecal = makeCanvasDecal('mat_spire_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#2B3140', primaryColor: pal.brass, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_plinth) matByName.mat_spire_plinth.color.set(p.plinth);
        if (matByName.mat_spire_basalt) matByName.mat_spire_basalt.color.set(p.rock);
        if (matByName.mat_spire_moss) matByName.mat_spire_moss.color.set(p.moss);
        if (matByName.mat_spire_brass) matByName.mat_spire_brass.color.set(p.brass);
        if (matByName.mat_spire_crystal_main) matByName.mat_spire_crystal_main.color.set(p.crystalMain);
        if (matByName.mat_spire_crystal_facet) matByName.mat_spire_crystal_facet.color.set(p.crystalFacet);
        if (matByName.mat_spire_emissive_core) {
            matByName.mat_spire_emissive_core.color.set(g);
            setDayEmissive(matByName.mat_spire_emissive_core, g, 0.28);
            setNightEmissive(matByName.mat_spire_emissive_core, g, 1.55);
        }
        if (matByName.mat_spire_rune_decal) {
            setDayEmissive(matByName.mat_spire_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_spire_rune_decal, g, 0.85);
        }
    });

    // 1. Stepped Octagonal Elven Stone Plinth
    const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth1, 0],
        [L.rPlinth1, L.plinthH1 * 0.72],
        [L.rPlinth1 - 0.08 * S, L.plinthH1],
        [0, L.plinthH1]
    ], 8)));
    const plinthBase = markNamedPart(makeMesh('spire_plinth_base', plinth1Geo, matPlinth));
    plinthBase.rotation.y = Math.PI / 8;
    animGroup.add(plinthBase);

    const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth2, 0],
        [L.rPlinth2, L.plinthH2 * 0.68],
        [L.rPlinth2 - 0.07 * S, L.plinthH2],
        [0, L.plinthH2]
    ], 8)));
    const plinthUpper = markNamedPart(makeMesh('spire_plinth_upper', plinth2Geo, matPlinth));
    plinthUpper.position.set(0, L.plinthH1 - 0.015 * S, 0);
    plinthUpper.rotation.y = Math.PI / 8;
    animGroup.add(plinthUpper);

    const plinthTopY = L.plinthH1 + L.plinthH2 - 0.015 * S;

    // 4 Corner Bollards + Chunky Brass Caps (strictly clamped inside plinthBase radius)
    const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.44 * S, 0.24 * S, 0.04 * S, 2, 2.5, 0.86));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.09 * S, 0.28 * S, 0.03 * S, 2, 2.4));
    const bollardOrbit = L.rPlinth1 - 0.34 * S;
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const bx = Math.cos(ang) * bollardOrbit;
        const bz = Math.sin(ang) * bollardOrbit;
        const bol = makeMesh(`plinth_bollard_${i}`, bollardGeo, matPlinth);
        bol.position.set(bx, L.plinthH1 + 0.19 * S, bz);
        bol.rotation.y = -ang;
        const cap = makeMesh(`plinth_bollard_cap_${i}`, capGeo, matBrass);
        cap.position.set(bx, L.plinthH1 + 0.42 * S, bz);
        cap.rotation.y = -ang;
        animGroup.add(bol, cap);
    }
    bollardGeo.dispose();
    capGeo.dispose();

    // 2. Sculpted Organic Basalt Cradle (makeImplicitBlob + faceted chisel)
    const basaltGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.46 * S, 0], r: 0.92 * S },
        { op: 'add', pos: [0.58 * S, 0.36 * S, 0.26 * S], r: 0.56 * S },
        { op: 'add', pos: [-0.60 * S, 0.40 * S, 0.18 * S], r: 0.58 * S },
        { op: 'add', pos: [0.36 * S, 0.44 * S, -0.58 * S], r: 0.56 * S },
        { op: 'add', pos: [-0.44 * S, 0.34 * S, -0.52 * S], r: 0.52 * S },
        { op: 'add', pos: [0.06 * S, 0.82 * S, -0.14 * S], r: 0.54 * S }
    ], { resolution: 20, blend: 0.26 * S, noiseAmp: 0.035 * S, noiseFreq: 2.3, seed: 19 })));
    const basaltCradle = markNamedPart(makeMesh('spire_basalt_cradle', basaltGeo, matRock));
    basaltCradle.position.set(0, L.cradleBaseY, 0);
    animGroup.add(basaltCradle);

    // Asymmetric Vinyl Moss Cushions nestled on the basalt & plinth seam
    const mossSpecs = [
        { pos: [-0.88 * S, plinthTopY + 0.06 * S, 0.48 * S], rad: 0.28 * S, sx: 1.35, sy: 0.62, sz: 1.05 },
        { pos: [0.92 * S, plinthTopY + 0.05 * S, -0.34 * S], rad: 0.26 * S, sx: 1.25, sy: 0.58, sz: 1.15 },
        { pos: [-0.36 * S, plinthTopY + 0.07 * S, -0.94 * S], rad: 0.24 * S, sx: 1.20, sy: 0.60, sz: 1.00 }
    ];
    for (let mi = 0; mi < mossSpecs.length; mi++) {
        const ms = mossSpecs[mi];
        const mGeo = makeSmoothBlob(ms.rad, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 31 + mi });
        const mossMesh = makeMesh(`spire_moss_${mi}`, mGeo, matMoss);
        mossMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        animGroup.add(mossMesh);
    }

    // 3. Front Recessed Rune Stele + 512px Elven Filigree Decal
    const steleW = 0.74 * S, steleH = 0.82 * S, steleD = 0.22 * S;
    const steleGeo = makeRecessedPanel(steleW, steleH, steleD, 0.08 * S, 0.07 * S, 0.02 * S);
    const runeStele = markNamedPart(makeMesh('spire_rune_stele', steleGeo, matPlinth));
    runeStele.position.set(0, L.plinthH1 + steleH * 0.5 + 0.02 * S, L.rPlinth2 - 0.04 * S);
    animGroup.add(runeStele);

    mountSurfaceDecal('spire_rune_decal', runeStele, matRuneDecal, [steleW * 0.72, steleH * 0.72], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Hero Central Hexagonal Crystal Spire (inside shared tilt group for exact ribbon alignment)
    const spireTiltGroup = makeGroup('spire_hero_tilt');
    spireTiltGroup.position.set(0, L.spireBaseY, 0);
    spireTiltGroup.rotation.set(-0.028, 0.14, 0.032);
    animGroup.add(spireTiltGroup);

    const yShoulder = L.spireH * 0.72;
    const yNeck = L.spireH * 0.86;
    const evalSpireRadiusAtY = (y) => {
        if (y <= 0.02 * S) return L.rSpireBase;
        if (y <= yShoulder) {
            const t = (y - 0.02 * S) / (yShoulder - 0.02 * S);
            return L.rSpireBase + (L.rSpireShoulder - L.rSpireBase) * t;
        }
        if (y <= yNeck) {
            const t = (y - yShoulder) / (yNeck - yShoulder);
            return L.rSpireShoulder + (L.rSpireNeck - L.rSpireShoulder) * t;
        }
        const t = Math.min(1, Math.max(0, (y - yNeck) / (L.spireH - yNeck)));
        return L.rSpireNeck * (1 - t);
    };

    const heroSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpireBase, 0.02 * S],
        [L.rSpireShoulder, yShoulder],
        [L.rSpireNeck, yNeck],
        [0, L.spireH]
    ], 6)));
    const heroSpire = markNamedPart(makeMesh('spire_crystal_hero', heroSpireGeo, matCrystalMain));
    spireTiltGroup.add(heroSpire);

    // 3 Localized Glowing Energy Vein Inlays along alternating prism ridges (<= 10% emissive rule)
    for (let vi = 0; vi < 3; vi++) {
        const vAng = vi * (Math.PI * 2 / 3);
        const yV0 = L.spireH * 0.16;
        const yV1 = L.spireH * 0.76;
        const r0 = evalSpireRadiusAtY(yV0) + 0.014 * S;
        const r1 = evalSpireRadiusAtY(yV1) + 0.016 * S;
        const pMidY = (yV0 + yV1) * 0.5;
        const rMid = evalSpireRadiusAtY(pMidY) + 0.022 * S;
        const veinGeo = makeTaperedTube([
            [Math.cos(vAng) * r0, yV0, Math.sin(vAng) * r0],
            [Math.cos(vAng) * rMid, pMidY, Math.sin(vAng) * rMid],
            [Math.cos(vAng) * r1, yV1, Math.sin(vAng) * r1]
        ], [0.018 * S, 0.042 * S, 0.014 * S], 10, 6, { profile: 'd_trim', capEnds: true });
        const veinMesh = makeMesh(`spire_energy_vein_${vi}`, veinGeo, matCrystalCore, false);
        spireTiltGroup.add(veinMesh);
    }

    // 3 Sculpted Brass Basal Clasp Struts gripping the spire base from the upper plinth
    const claspFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.24 * S, 0.03 * S, 2, 2.5));
    for (let ci = 0; ci < 3; ci++) {
        const cAng = Math.PI * 0.33 + ci * (Math.PI * 2 / 3);
        const rFoot = L.rPlinth2 - 0.30 * S;
        const rGrip = L.rSpireBase * 0.96;
        const pFoot = [Math.cos(cAng) * rFoot, plinthTopY + 0.06 * S, Math.sin(cAng) * rFoot];
        const pGrip = [Math.cos(cAng) * rGrip, L.spireBaseY + L.spireH * 0.24, Math.sin(cAng) * rGrip];
        makeStrutBetween(`spire_brass_clasp_${ci}`, pFoot, pGrip, [0.072 * S, 0.052 * S], matBrass, {
            parent: animGroup, embed: 0.04 * S, radialSeg: 8
        });
        const footAnchor = makeMesh(`spire_clasp_anchor_${ci}`, claspFootGeo, matBrass);
        footAnchor.position.set(pFoot[0], plinthTopY + 0.06 * S, pFoot[2]);
        footAnchor.rotation.y = -cAng;
        animGroup.add(footAnchor);
    }
    claspFootGeo.dispose();

    // 5. Secondary Flank Crystal Spires (3 asymmetric hero-supporting prisms)
    const flankSpecs = [
        { name: 'crystal_flank_l', ang: 0.95, dist: 0.56 * S, h: L.spireH * 0.54, rBase: 0.28 * S, rMid: 0.34 * S, tiltOut: 0.24, mat: matCrystalFacet },
        { name: 'crystal_flank_r', ang: -1.12, dist: 0.58 * S, h: L.spireH * 0.46, rBase: 0.26 * S, rMid: 0.31 * S, tiltOut: 0.28, mat: matCrystalMain },
        { name: 'crystal_flank_rear', ang: 3.05, dist: 0.54 * S, h: L.spireH * 0.60, rBase: 0.30 * S, rMid: 0.36 * S, tiltOut: 0.20, mat: matCrystalFacet }
    ];
    for (const fs of flankSpecs) {
        const fGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [fs.rBase, 0.02 * S],
            [fs.rMid, fs.h * 0.72],
            [fs.rMid * 0.65, fs.h * 0.87],
            [0, fs.h]
        ], 6)));
        const flank = markNamedPart(makeMesh(fs.name, fGeo, fs.mat));
        flank.position.set(Math.cos(fs.ang) * fs.dist, L.cradleBaseY + 0.14 * S, Math.sin(fs.ang) * fs.dist);
        flank.rotation.y = -fs.ang;
        flank.rotateZ(-fs.tiltOut);
        animGroup.add(flank);
    }

    // 6. Tertiary Satellite Crystal Cluster (structure knob: clusterDensity)
    const satAngles = [0.42, -0.45, 2.25, -2.18, 1.55, -1.65, 2.68, -2.72, 0.72, -0.78];
    for (let si = 0; si < L.shardCount; si++) {
        const baseAng = satAngles[si % satAngles.length];
        const ang = baseAng + (rand() - 0.5) * 0.10;
        const dist = (0.76 + (si % 3) * 0.14) * S;
        const shH = (0.95 + (si % 4) * 0.36 + rand() * 0.22) * S;
        const rSBase = (0.12 + (si % 3) * 0.032) * S;
        const rSMid = rSBase * 1.18;
        const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [rSBase, 0.02 * S],
            [rSMid, shH * 0.70],
            [0, shH]
        ], 6)));
        const shardMat = si % 2 === 0 ? matCrystalFacet : matCrystalMain;
        const shard = makeMesh(`crystal_cluster_shard_${si}`, shGeo, shardMat);
        shard.position.set(Math.cos(ang) * dist, plinthTopY - 0.04 * S, Math.sin(ang) * dist);
        shard.rotation.y = -ang + (rand() - 0.5) * 0.35;
        shard.rotateZ(-(0.28 + (si % 3) * 0.10));
        animGroup.add(shard);
    }

    // 7. Optional Helical Brass Filigree Ribbon + Orbiting Levitating Crown (structure knob: hasOrbitingCrown)
    const apexWorldY = L.spireBaseY + L.spireH;
    let emitterParent = animGroup;
    let emitterPos = [0, apexWorldY + 0.08 * S, 0];

    if (hasOrbitingCrown) {
        const ribbonGeo = wrapRibbonOnSurface(evalSpireRadiusAtY, L.spireH * 0.20, L.spireH * 0.76, {
            turns: 1.35, samples: 40, thickness: 0.045 * S, width: 0.10 * S, embed: 0.008 * S, startDeg: 25, profile: 'strap'
        });
        const ribbonMesh = markNamedPart(makeMesh('spire_helical_ribbon', ribbonGeo, matBrass));
        spireTiltGroup.add(ribbonMesh);

        const crownY = apexWorldY + 0.44 * S;
        const beaconPivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [0, crownY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.65 }
        });

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -L.rBeacon * 1.45],
            [L.rBeacon, 0],
            [0, L.rBeacon * 1.65]
        ], 6)));
        const crownGem = markNamedPart(makeMesh('crown_beacon_gem', gemGeo, matCrystalCore, false));
        crownGem.userData.allowFloat = true;
        beaconPivot.add(crownGem);

        const haloPts = [];
        for (let k = 0; k < 20; k++) {
            const ha = (k / 20) * Math.PI * 2;
            haloPts.push([Math.cos(ha) * L.rHalo, Math.sin(ha * 2) * 0.04 * S, Math.sin(ha) * L.rHalo]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.036 * S, 24, 8, { closed: true, profile: 'd_trim' });
        const haloMesh = markNamedPart(makeMesh('crown_halo_ring', haloGeo, matBrass));
        haloMesh.rotation.z = 0.18;
        haloMesh.userData.allowFloat = true;
        beaconPivot.add(haloMesh);

        const orbitShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.26 * S],
            [0.095 * S, 0],
            [0, 0.34 * S]
        ], 6)));
        for (let oi = 0; oi < 3; oi++) {
            const oAng = oi * (Math.PI * 2 / 3);
            const oShard = makeMesh(`crown_orbit_shard_${oi}`, orbitShardGeo, matCrystalFacet);
            oShard.position.set(Math.cos(oAng) * (L.rHalo + 0.16 * S), -0.32 * S + (oi % 2) * 0.18 * S, Math.sin(oAng) * (L.rHalo + 0.16 * S));
            oShard.rotation.set(0.22, -oAng, 0.16);
            oShard.userData.allowFloat = true;
            beaconPivot.add(oShard);
        }
        orbitShardGeo.dispose();

        emitterParent = beaconPivot;
        emitterPos = [0, 0, 0];
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH1, L.rPlinth1 + 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, hasOrbitingCrown ? apexWorldY + 0.92 * S : apexWorldY + 0.08 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('vfx_emitter', emitterParent, emitterPos, [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact']
    });

    addAutoCollider([plinthBase, plinthUpper, basaltCradle], {
        name: 'col_spire_plinth', type: 'box', parentNode: animGroup, layer: 'terrain'
    });
    addAutoCollider(heroSpire, {
        name: 'col_spire_shaft', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'architecture'
    });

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