// Asset: rock_candy_cluster | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama | Vinyl Chibi Diorama
// Hero faceted rock-candy crystal cluster on frosted wafer plinth with asymmetric candy skewer & sugar boulders

export const meta = {
    id: 'rock_candy_cluster',
    name: 'Rock Candy Cluster',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'bioluminescent_core', 'equippable_sockets'],
    sceneTags: ['candy', 'crystal', 'rock_candy', 'fairytale', 'cluster', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'berry_quartz', options: ['berry_quartz', 'mint_glacier', 'amber_caramel', 'cotton_prism'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.85, step: 0.15 },
        clusterDensity: { type: 'number', group: 'structure', default: 7, min: 4, max: 10, step: 1 },
        hasCandySkewerAndSprinkles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Berry Quartz Cluster', values: { colorway: 'berry_quartz', accentColor: '', spireHeight: 1.35, clusterDensity: 7, hasCandySkewerAndSprinkles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mint Sugar Sprout', values: { colorway: 'mint_glacier', accentColor: '', spireHeight: 0.95, clusterDensity: 4, hasCandySkewerAndSprinkles: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Prism Geode', values: { colorway: 'cotton_prism', accentColor: '', spireHeight: 1.85, clusterDensity: 10, hasCandySkewerAndSprinkles: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Berry Crystal', values: { colorway: 'berry_quartz', accentColor: '#FF3B6B', spireHeight: 1.5, clusterDensity: 8, hasCandySkewerAndSprinkles: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Amber Caramel Outcrop', values: { colorway: 'amber_caramel', accentColor: '#FF9E2C', spireHeight: 1.2, clusterDensity: 6, hasCandySkewerAndSprinkles: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['gingerbread_cottage', 'lollipop_grove_tree', 'gumdrop_stepping_stones', 'caramel_fountain_plaza'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['berry_quartz', 'mint_glacier', 'amber_caramel', 'cotton_prism'], 'berry_quartz');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 0.95, 1.85, 1.35);
    const clusterDensity = clampInt(options.clusterDensity, 4, 10, 7);
    const hasCandySkewerAndSprinkles = options.hasCandySkewerAndSprinkles !== undefined ? Boolean(options.hasCandySkewerAndSprinkles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({
        colorway, accentColor, spireHeight, clusterDensity,
        hasCandySkewerAndSprinkles, nightMode, scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        berry_quartz: {
            crystalPrimary: '#E84A7F',
            crystalSecondary: '#9B5DE5',
            frosting: '#FFF3E8',
            wafer: '#C8925A',
            sugarRock: '#EAD9C8',
            ribbon: '#4CC9F0',
            sprinkle: '#FFBE0B',
            glow: '#FF3B6B'
        },
        mint_glacier: {
            crystalPrimary: '#38C9B0',
            crystalSecondary: '#4EA8DE',
            frosting: '#F4FBF9',
            wafer: '#B8895C',
            sugarRock: '#DCEBE8',
            ribbon: '#FF70A6',
            sprinkle: '#FFD166',
            glow: '#00E5FF'
        },
        amber_caramel: {
            crystalPrimary: '#E88D2A',
            crystalSecondary: '#D64933',
            frosting: '#FFF5E1',
            wafer: '#9C6B3F',
            sugarRock: '#E6D2B5',
            ribbon: '#3B8C5A',
            sprinkle: '#F4D35E',
            glow: '#FF9E2C'
        },
        cotton_prism: {
            crystalPrimary: '#FF6FA5',
            crystalSecondary: '#56CFE1',
            frosting: '#FFF7FA',
            wafer: '#C99B6B',
            sugarRock: '#EFE4EE',
            ribbon: '#9B5DE5',
            sprinkle: '#72EFDD',
            glow: '#FF5CA8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.berry_quartz;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireH: spireHeight * S,
        clusterDensity,
        rPlinth: 0.68 * S,
        plinthH: 0.14 * S,
        moundH: 0.24 * S,
        rHeroBase: 0.20 * S,
        rHeroMid: 0.22 * S,
        rStick: 0.032 * S,
        plaqueW: 0.28 * S,
        plaqueH: 0.28 * S,
        plaqueD: 0.075 * S
    });

    const matWafer = makeMat('mat_candy_wafer_plinth', 'stone_mineral', {
        color: pal.wafer, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matFrosting = makeMat('mat_candy_frosting', 'primary_surface', {
        color: pal.frosting, roughness: 0.46, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.78, aoTop: 1.0
    });
    const matSugarRock = makeMat('mat_candy_sugar_rock', 'stone_mineral', {
        color: pal.sugarRock, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', aoMode: 'warm'
    });
    const matCrystalPrimary = makeMat('mat_candy_crystal_primary', 'primary_surface', {
        color: pal.crystalPrimary, roughness: 0.14, metalness: 0.16,
        hdrMetalness: 0.28, clearcoat: 0.85, clearcoatRoughness: 0.10,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matCrystalSecondary = makeMat('mat_candy_crystal_secondary', 'secondary_trim', {
        color: pal.crystalSecondary, roughness: 0.16, metalness: 0.14,
        hdrMetalness: 0.24, clearcoat: 0.80, clearcoatRoughness: 0.12,
        aoMode: 'warm', aoBottom: 0.74, aoTop: 1.03
    });
    const matCoreGlow = makeMat('mat_candy_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.42 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.42,
        nightUseAccent: true
    });
    const matWoodStick = makeMat('mat_candy_wood_stick', 'wood_natural', {
        color: '#D7AE7E', roughness: 0.74, metalness: 0.02,
        microKind: 'wood', aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_candy_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.62, metalness: 0.04,
        microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matSprinkle = makeMat('mat_candy_sprinkle', 'secondary_trim', {
        color: pal.sprinkle, roughness: 0.24, metalness: 0.06,
        clearcoat: 0.65, clearcoatRoughness: 0.16
    });

    registerMaterialEffect(matCoreGlow, {
        pulseHz: 0.45,
        pulseAmpRange: [0.85, 1.15]
    });

    const plaqueDecalMat = makeCanvasDecal('mat_candy_plaque_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;

        const grad = ctx2d.createRadialGradient(cx, cy * 0.85, w * 0.06, cx, cy, rOuter);
        grad.addColorStop(0, '#FFF8EE');
        grad.addColorStop(1, '#F5DEC4');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.lineWidth = w * 0.036;
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.stroke();

        ctx2d.save();
        ctx2d.translate(cx, cy - h * 0.04);
        ctx2d.fillStyle = pal.crystalPrimary;
        ctx2d.beginPath();
        ctx2d.moveTo(0, -h * 0.24);
        ctx2d.lineTo(w * 0.14, -h * 0.06);
        ctx2d.lineTo(w * 0.10, h * 0.18);
        ctx2d.lineTo(-w * 0.10, h * 0.18);
        ctx2d.lineTo(-w * 0.14, -h * 0.06);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = pal.crystalSecondary;
        ctx2d.beginPath();
        ctx2d.moveTo(0, -h * 0.24);
        ctx2d.lineTo(w * 0.14, -h * 0.06);
        ctx2d.lineTo(0, h * 0.18);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = 'rgba(255,255,255,0.55)';
        ctx2d.beginPath();
        ctx2d.moveTo(-w * 0.04, -h * 0.18);
        ctx2d.lineTo(-w * 0.10, -h * 0.06);
        ctx2d.lineTo(-w * 0.03, h * 0.08);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.restore();

        ctx2d.fillStyle = '#6E4726';
        ctx2d.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SUGAR', cx, cy + h * 0.28, w * 0.62);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.berry_quartz;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_candy_crystal_primary) matByName.mat_candy_crystal_primary.color.set(p.crystalPrimary);
        if (matByName.mat_candy_crystal_secondary) matByName.mat_candy_crystal_secondary.color.set(p.crystalSecondary);
        if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
        if (matByName.mat_candy_wafer_plinth) matByName.mat_candy_wafer_plinth.color.set(p.wafer);
        if (matByName.mat_candy_sugar_rock) matByName.mat_candy_sugar_rock.color.set(p.sugarRock);
        if (matByName.mat_candy_ribbon) matByName.mat_candy_ribbon.color.set(p.ribbon);
        if (matByName.mat_candy_sprinkle) matByName.mat_candy_sprinkle.color.set(p.sprinkle);
        if (matByName.mat_candy_core_glow) {
            matByName.mat_candy_core_glow.color.set(g);
            setDayEmissive(matByName.mat_candy_core_glow, g, 0.18);
            setNightEmissive(matByName.mat_candy_core_glow, g, 1.42);
        }
    });

    const buildCrystalSpireGeo = (rBot, rMid, height, sides, shoulderFrac) => {
        const h1 = height * 0.18;
        const h2 = height * shoulderFrac;
        const h3 = height * Math.min(0.92, shoulderFrac + 0.14);
        const pts = [
            [0, 0],
            [rBot * 0.92, 0],
            [rBot, h1],
            [rMid, h2],
            [rMid * 0.64, h3],
            [0, height]
        ];
        const raw = makeLatheProfile(pts, sides, null, 28);
        const faceted = makeFaceted(raw, true);
        return bakeConvexEdgeHighlight(faceted, 0.18, 0.22);
    };

    const baseGroup = [];
    const spireGroup = [];

    // 1. Stepped Wafer Plinth Base (bottom strictly at y = 0)
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.78],
        [L.rPlinth * 0.89, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('wafer_plinth_base', makeLatheProfile(plinthPts, 16), matWafer));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);
    baseGroup.push(plinthMesh);

    const plinthCollarPts = [
        [0, 0],
        [L.rPlinth * 0.86, 0],
        [L.rPlinth * 0.88, 0.042 * S],
        [L.rPlinth * 0.81, 0.068 * S],
        [0, 0.068 * S]
    ];
    const plinthCollar = makeMesh('wafer_plinth_collar', makeLatheProfile(plinthCollarPts, 16), matFrosting);
    plinthCollar.position.set(0, L.plinthH - 0.012 * S, 0);
    animGroup.add(plinthCollar);
    baseGroup.push(plinthCollar);

    // 2. Sculpted Frosting Mound via makeImplicitBlob (kept strictly inside plinth footprint)
    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.08 * S, 0], rx: L.rPlinth * 0.68, ry: L.moundH * 0.68, rz: L.rPlinth * 0.65 },
        { op: 'add', pos: [0.22 * S, 0.06 * S, 0.14 * S], rx: 0.26 * S, ry: 0.12 * S, rz: 0.24 * S },
        { op: 'add', pos: [-0.24 * S, 0.06 * S, -0.10 * S], rx: 0.25 * S, ry: 0.13 * S, rz: 0.26 * S },
        { op: 'add', pos: [0.06 * S, 0.06 * S, -0.24 * S], rx: 0.24 * S, ry: 0.12 * S, rz: 0.22 * S }
    ], { resolution: 22, blend: 0.12 * S, noiseAmp: 0.015 * S, noiseFreq: 3.2, creaseAO: 0.18 });
    const frostingMound = markNamedPart(makeMesh('frosting_mound_main', moundGeo, matFrosting));
    frostingMound.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(frostingMound);
    baseGroup.push(frostingMound);

    // 3. Chiseled Porous Sugar-Crust Base Boulders (back, left, right, front-right)
    const boulderSpecs = [
        { name: 'sugar_boulder_1', x: 0.36 * S, z: 0.22 * S, r: 0.15 * S, ry: 0.4 },
        { name: 'sugar_boulder_2', x: -0.38 * S, z: -0.18 * S, r: 0.16 * S, ry: 1.9 },
        { name: 'sugar_boulder_3', x: 0.18 * S, z: -0.36 * S, r: 0.14 * S, ry: 3.1 },
        { name: 'sugar_boulder_4', x: -0.22 * S, z: -0.34 * S, r: 0.12 * S, ry: 4.5 }
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const bs = boulderSpecs[i];
        const rawBoulder = makeImplicitBlob([
            { op: 'add', pos: [0, 0, 0], rx: bs.r * 1.15, ry: bs.r * 0.85, rz: bs.r * 1.02 },
            { op: 'add', pos: [bs.r * 0.42, bs.r * 0.12, -bs.r * 0.2], r: bs.r * 0.62 },
            { op: 'sub', pos: [-bs.r * 0.35, bs.r * 0.45, bs.r * 0.35], r: bs.r * 0.38 }
        ], { resolution: 14, blend: 0.04 * S, noiseAmp: 0.02 * S, seed: 11 + i * 7 });
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(rawBoulder, true), 0.14, 0.25);
        const bMesh = makeMesh(bs.name, bGeo, matSugarRock);
        bMesh.position.set(bs.x, L.plinthH + 0.08 * S, bs.z);
        bMesh.rotation.set((rand() - 0.5) * 0.12, bs.ry, (rand() - 0.5) * 0.12);
        animGroup.add(bMesh);
        baseGroup.push(bMesh);
    }

    // 4. Hero Central Rock Candy Spire
    const heroSpireGeo = buildCrystalSpireGeo(L.rHeroBase, L.rHeroMid, L.spireH, 6, 0.72);
    const heroSpire = markNamedPart(makeMesh('candy_spire_hero', heroSpireGeo, matCrystalPrimary));
    heroSpire.position.set(-0.02 * S, L.plinthH * 0.68, -0.02 * S);
    heroSpire.rotation.set(0.04, 0.28, -0.05);
    animGroup.add(heroSpire);
    spireGroup.push(heroSpire);

    // 5. Flanking Crystal Spires (driven by clusterDensity 4..10, explicit non-overlapping footprints)
    const spireCatalog = [
        { ang: 0.55, dist: 0.22, hFrac: 0.78, rFrac: 0.72, tilt: 0.24, sides: 6, mat: matCrystalSecondary, shoulder: 0.70 },
        { ang: 2.15, dist: 0.24, hFrac: 0.72, rFrac: 0.68, tilt: 0.28, sides: 5, mat: matCrystalPrimary, shoulder: 0.68 },
        { ang: 3.75, dist: 0.23, hFrac: 0.66, rFrac: 0.64, tilt: 0.26, sides: 6, mat: matCrystalSecondary, shoulder: 0.74 },
        { ang: 5.20, dist: 0.25, hFrac: 0.58, rFrac: 0.58, tilt: 0.34, sides: 7, mat: matCrystalPrimary, shoulder: 0.66 },
        { ang: 1.32, dist: 0.34, hFrac: 0.52, rFrac: 0.52, tilt: 0.40, sides: 6, mat: matCrystalPrimary, shoulder: 0.70 },
        { ang: 2.95, dist: 0.35, hFrac: 0.48, rFrac: 0.50, tilt: 0.42, sides: 5, mat: matCrystalSecondary, shoulder: 0.68 },
        { ang: 4.48, dist: 0.36, hFrac: 0.44, rFrac: 0.48, tilt: 0.38, sides: 6, mat: matCrystalPrimary, shoulder: 0.72 },
        { ang: 5.92, dist: 0.33, hFrac: 0.40, rFrac: 0.44, tilt: 0.44, sides: 5, mat: matCrystalSecondary, shoulder: 0.65 },
        { ang: 0.12, dist: 0.38, hFrac: 0.36, rFrac: 0.42, tilt: 0.46, sides: 6, mat: matCrystalPrimary, shoulder: 0.70 }
    ];
    const outerCount = Math.min(spireCatalog.length, Math.max(3, clusterDensity - 1));
    for (let i = 0; i < outerCount; i++) {
        const sp = spireCatalog[i];
        const sx = Math.cos(sp.ang) * sp.dist * S;
        const sz = Math.sin(sp.ang) * sp.dist * S;
        const sH = L.spireH * sp.hFrac;
        const sRB = L.rHeroBase * sp.rFrac;
        const sRM = L.rHeroMid * sp.rFrac * 1.05;
        const sGeo = buildCrystalSpireGeo(sRB, sRM, sH, sp.sides, sp.shoulder);
        const sMesh = makeMesh(`candy_spire_flank_${i + 1}`, sGeo, sp.mat);
        sMesh.position.set(sx, L.plinthH * 0.72, sz);
        // Lean radially outward from center
        const outDirX = Math.cos(sp.ang);
        const outDirZ = Math.sin(sp.ang);
        sMesh.rotation.set(outDirZ * sp.tilt, sp.ang * 0.7, -outDirX * sp.tilt);
        animGroup.add(sMesh);
        spireGroup.push(sMesh);
    }

    // 6. Localized Glowing Sugar-Heart Core Buds (<= 10% surface area, seated in central crevices)
    const coreSpecs = [
        { ang: 0.95, dist: 0.17, h: 0.34 * S, r: 0.068 * S, tilt: 0.32 },
        { ang: 3.10, dist: 0.18, h: 0.30 * S, r: 0.062 * S, tilt: 0.35 },
        { ang: 4.95, dist: 0.16, h: 0.28 * S, r: 0.058 * S, tilt: 0.30 }
    ];
    for (let i = 0; i < coreSpecs.length; i++) {
        const cs = coreSpecs[i];
        const cGeo = buildCrystalSpireGeo(cs.r, cs.r * 1.08, cs.h, 5, 0.64);
        const cMesh = markNamedPart(makeMesh(`candy_heart_core_${i + 1}`, cGeo, matCoreGlow));
        cMesh.position.set(Math.cos(cs.ang) * cs.dist * S, L.plinthH + 0.05 * S, Math.sin(cs.ang) * cs.dist * S);
        cMesh.rotation.set(Math.sin(cs.ang) * cs.tilt, cs.ang, -Math.cos(cs.ang) * cs.tilt);
        animGroup.add(cMesh);
        spireGroup.push(cMesh);
    }

    // 7. Front Wafer Medallion Plaque + 512px Circular Candy Emblem Decal
    const plaqueX = -0.26 * L.rPlinth;
    const plaqueZ = L.rPlinth * 0.66;
    const plaqueY = L.plinthH + L.plaqueH * 0.44;
    const plaqueMesh = markNamedPart(makeMesh(
        'candy_plaque_tablet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.025 * S, 2, 2.45)),
        matWafer
    ));
    plaqueMesh.position.set(plaqueX, plaqueY, plaqueZ);
    animGroup.add(plaqueMesh);
    baseGroup.push(plaqueMesh);

    mountSurfaceDecal('candy_plaque_crest', plaqueMesh, plaqueDecalMat, [L.plaqueW * 0.80, L.plaqueH * 0.80], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const rivetGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.008 * S, 0.020 * S], [0, 0.020 * S]], 8);
    for (const sx of [-1, 1]) {
        const riv = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        riv.position.set(plaqueX + sx * L.plaqueW * 0.36, plaqueY + L.plaqueH * 0.34, plaqueZ + L.plaqueD * 0.5 - 0.004 * S);
        riv.rotation.x = Math.PI * 0.5;
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 8. Hero Asymmetry: Tilted Birch Rock-Candy Skewer, Satin Ribbon Bow & Sugar Cube/Gumdrop Scatter
    if (hasCandySkewerAndSprinkles) {
        const stickLen = L.spireH * 0.92;
        const stickPts = [
            [0, 0],
            [L.rStick, 0],
            [L.rStick * 0.96, stickLen * 0.92],
            [L.rStick * 0.72, stickLen * 0.98],
            [0, stickLen]
        ];
        const skewerStick = markNamedPart(makeMesh('candy_skewer_stick', makeLatheProfile(stickPts, 10), matWoodStick));
        const stickAnchorX = 0.08 * S;
        const stickAnchorY = L.plinthH + L.spireH * 0.36;
        const stickAnchorZ = -0.05 * S;
        const stickTiltZ = -0.44;
        const stickTiltX = -0.14;
        skewerStick.position.set(stickAnchorX, stickAnchorY, stickAnchorZ);
        skewerStick.rotation.set(stickTiltX, 0, stickTiltZ);
        animGroup.add(skewerStick);
        spireGroup.push(skewerStick);

        // Compute world point along skewer at 62% height for foil collar & satin ribbon bow
        const bowT = stickLen * 0.62;
        const dirVec = new THREE.Vector3(0, 1, 0).applyEuler(new THREE.Euler(stickTiltX, 0, stickTiltZ, 'XYZ'));
        const bowX = stickAnchorX + dirVec.x * bowT;
        const bowY = stickAnchorY + dirVec.y * bowT;
        const bowZ = stickAnchorZ + dirVec.z * bowT;

        const collarPts = [
            [0, 0],
            [L.rStick * 1.48, 0],
            [L.rStick * 1.56, 0.025 * S],
            [L.rStick * 1.48, 0.052 * S],
            [0, 0.052 * S]
        ];
        const foilCollar = makeMesh('skewer_foil_collar', makeLatheProfile(collarPts, 12), matBrass);
        foilCollar.position.set(bowX - dirVec.x * 0.026 * S, bowY - dirVec.y * 0.026 * S, bowZ - dirVec.z * 0.026 * S);
        foilCollar.rotation.set(stickTiltX, 0, stickTiltZ);
        animGroup.add(foilCollar);

        const bowKnot = markNamedPart(makeMesh('skewer_bow_knot', makeRoundedBox(0.075 * S, 0.068 * S, 0.075 * S, 0.02 * S, 2, 2.3), matRibbon));
        bowKnot.position.set(bowX + 0.025 * S, bowY, bowZ + 0.032 * S);
        animGroup.add(bowKnot);

        for (const sgn of [-1, 1]) {
            const loopGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.09 * S, 0.055 * S, 0.02 * S],
                [sgn * 0.13 * S, 0.005 * S, 0.01 * S],
                [sgn * 0.08 * S, -0.045 * S, 0.015 * S],
                [0, -0.01 * S, 0]
            ], [0.022 * S, 0.036 * S, 0.040 * S, 0.032 * S, 0.020 * S], 12, 8, { profile: 'ribbon', aspect: 0.45 });
            const loopMesh = makeMesh(`skewer_bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matRibbon);
            loopMesh.position.set(bowX + 0.025 * S, bowY, bowZ + 0.032 * S);
            animGroup.add(loopMesh);

            const tailGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * 0.045 * S, -0.075 * S, 0.025 * S],
                [sgn * 0.075 * S, -0.16 * S, 0.012 * S]
            ], [0.022 * S, 0.028 * S, 0.018 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 });
            const tailMesh = makeMesh(`skewer_bow_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matRibbon);
            tailMesh.position.set(bowX + 0.025 * S, bowY - 0.015 * S, bowZ + 0.032 * S);
            animGroup.add(tailMesh);
        }

        // Chunky Rock-Sugar Cubes & Glossy Gumdrops around back and sides
        const cubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.018 * S, 1, 2.5));
        const cubeSpots = [
            [0.42 * S, -0.14 * S, 0.25, 0.55, 0.18],
            [-0.44 * S, 0.16 * S, -0.20, 1.10, 0.28],
            [0.02 * S, -0.44 * S, 0.15, 0.40, -0.22]
        ];
        for (let i = 0; i < cubeSpots.length; i++) {
            const [cx, cz, rx, ry, rz] = cubeSpots[i];
            const cube = makeMesh(`sugar_cube_${i + 1}`, cubeGeo, matCrystalSecondary);
            cube.position.set(cx, L.plinthH + 0.065 * S, cz);
            cube.rotation.set(rx, ry, rz);
            animGroup.add(cube);
        }
        cubeGeo.dispose();

        const gumdropPts = [
            [0, 0],
            [0.065 * S, 0],
            [0.068 * S, 0.035 * S],
            [0.052 * S, 0.088 * S],
            [0.024 * S, 0.112 * S],
            [0, 0.118 * S]
        ];
        const gumdropGeo = makeLatheProfile(gumdropPts, 10);
        const gumdropSpots = [
            [0.24 * S, 0.42 * S],
            [-0.46 * S, -0.02 * S],
            [0.34 * S, -0.34 * S],
            [-0.14 * S, -0.46 * S]
        ];
        for (let i = 0; i < gumdropSpots.length; i++) {
            const [gx, gz] = gumdropSpots[i];
            const gd = makeMesh(`candy_gumdrop_${i + 1}`, gumdropGeo, matSprinkle);
            gd.position.set(gx, L.plinthH + 0.018 * S, gz);
            gd.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
            animGroup.add(gd);
        }
        gumdropGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.plinthH * 0.68 + L.spireH, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_candy_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(spireGroup, { name: 'col_candy_spires', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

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