// Asset: rts_crystal_vein | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Sculpted basalt crater plinth with tiered faceted mineral crystal spires, pulsing core_pivot, and asymmetric RTS survey beacon.

export const meta = {
    id: 'rts_crystal_vein',
    name: 'RTS Crystal Vein',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_node', 'harvestable', 'glowing_crystal', 'equippable_sockets'],
    sceneTags: ['rts', 'crystal', 'mineral', 'vein', 'resource', 'rock', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_tiberium', options: ['azure_tiberium', 'emerald_isotopes', 'amber_kyber', 'violet_aether'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        veinSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        crystalTiers: { type: 'number', group: 'structure', default: 3, min: 1, max: 3, step: 1 },
        hasHarvestBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rich Azure Vein', values: { colorway: 'azure_tiberium', accentColor: '', veinSpread: 1.0, crystalTiers: 3, hasHarvestBeacon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Depleted Deposit', values: { colorway: 'azure_tiberium', accentColor: '', veinSpread: 0.8, crystalTiers: 1, hasHarvestBeacon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Isotope Motherlode', values: { colorway: 'emerald_isotopes', accentColor: '', veinSpread: 1.25, crystalTiers: 3, hasHarvestBeacon: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Charged Night Vein', values: { colorway: 'violet_aether', accentColor: '#FF3B6B', veinSpread: 1.05, crystalTiers: 3, hasHarvestBeacon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Kyber Outcrop', values: { colorway: 'amber_kyber', accentColor: '#FF9E2C', veinSpread: 1.15, crystalTiers: 2, hasHarvestBeacon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_harvester_truck', 'rts_laser_turret', 'rts_power_generator', 'rts_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_tiberium', 'emerald_isotopes', 'amber_kyber', 'violet_aether'], 'azure_tiberium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const veinSpread = clamp(options.veinSpread, 0.8, 1.25, 1.0);
    const crystalTiers = clampInt(options.crystalTiers, 1, 3, 3);
    const hasHarvestBeacon = options.hasHarvestBeacon !== undefined ? Boolean(options.hasHarvestBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, veinSpread, crystalTiers, hasHarvestBeacon, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_tiberium: { rockDark: '#474F5B', rockLight: '#697382', crystal: '#1EA6F5', tip: '#7CE4FF', core: '#00E5FF', moss: '#4A8E54' },
        emerald_isotopes: { rockDark: '#454D4B', rockLight: '#65706C', crystal: '#24C970', tip: '#8AF7B8', core: '#2BFF88', moss: '#5C9942' },
        amber_kyber: { rockDark: '#524944', rockLight: '#75685F', crystal: '#F08C24', tip: '#FFD07A', core: '#FF9E2C', moss: '#6E8A44' },
        violet_aether: { rockDark: '#484457', rockLight: '#6B657E', crystal: '#9D46EB', tip: '#DCA3FF', core: '#C84BFF', moss: '#4C7A68' }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_tiberium;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        veinSpread,
        crystalTiers,
        rPlinth: 1.52 * veinSpread * S,
        plinthH: 0.28 * S,
        moundH: 0.44 * S,
        fissureR: 0.62 * veinSpread * S,
        heroH: 2.15 * S,
        heroR: 0.34 * S,
        beaconX: 1.02 * veinSpread * S,
        beaconZ: 0.68 * veinSpread * S,
        beaconH: 1.18 * S
    });

    const matRockDark = makeMat('mat_vein_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matRockLight = makeMat('mat_vein_rock_light', 'stone_mineral', {
        color: pal.rockLight, roughness: 0.85, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matCrystal = makeMat('mat_vein_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.16, metalness: 0.14,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12,
        emissive: pal.crystal, emissiveIntensity: nightMode ? 0.52 : 0.16,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 0.52
    });
    const matCrystalTip = makeMat('mat_vein_crystal_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.10, metalness: 0.18,
        clearcoat: 0.65, clearcoatRoughness: 0.10,
        emissive: pal.tip, emissiveIntensity: nightMode ? 0.68 : 0.22,
        dayEmissive: pal.tip, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.tip, nightEmissiveIntensity: 0.68
    });
    const matCoreGlow = makeMat('mat_vein_core_glow', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.06,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.38,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

    const matSteel = makeMat('mat_vein_steel', 'metal_hardware', {
        color: '#4F5966', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matDarkIron = makeMat('mat_vein_iron', 'metal_hardware', {
        color: '#343A44', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matBrass = makeMat('mat_vein_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.30, metalness: 0.52, hdrMetalness: 0.82
    });
    const matMoss = makeMat('mat_vein_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matGlass = makeMat('mat_vein_glass', 'glass_clear', {
        color: '#9BE4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_tiberium;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_vein_rock_dark) matByName.mat_vein_rock_dark.color.set(p.rockDark);
        if (matByName.mat_vein_rock_light) matByName.mat_vein_rock_light.color.set(p.rockLight);
        if (matByName.mat_vein_moss) matByName.mat_vein_moss.color.set(p.moss);
        if (matByName.mat_vein_crystal) {
            matByName.mat_vein_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_vein_crystal, p.crystal, 0.16);
            setNightEmissive(matByName.mat_vein_crystal, p.crystal, 0.52);
        }
        if (matByName.mat_vein_crystal_tip) {
            matByName.mat_vein_crystal_tip.color.set(p.tip);
            setDayEmissive(matByName.mat_vein_crystal_tip, p.tip, 0.22);
            setNightEmissive(matByName.mat_vein_crystal_tip, p.tip, 0.68);
        }
        if (matByName.mat_vein_core_glow) {
            matByName.mat_vein_core_glow.color.set(cHex);
            setDayEmissive(matByName.mat_vein_core_glow, cHex, 0.38);
            setNightEmissive(matByName.mat_vein_core_glow, cHex, 1.55);
        }
    });

    const bedrockGroup = makeGroup('vein_bedrock_group');
    animGroup.add(bedrockGroup);

    const plinthPts = [];
    const plinthSides = 9;
    for (let i = 0; i < plinthSides; i++) {
        const a = (i / plinthSides) * Math.PI * 2;
        const rMod = 0.88 + 0.16 * Math.sin(i * 2.1 + 0.4);
        plinthPts.push([Math.cos(a) * L.rPlinth * rMod, Math.sin(a) * L.rPlinth * rMod]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(plinthPts, L.plinthH, 0.06 * S, { axis: 'y', cornerRadius: 0.14 * S, bevelSegments: 2 })
    ), 0.12);
    const plinthMesh = markNamedPart(makeMesh('vein_bedrock_plinth', plinthGeo, matRockDark));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    bedrockGroup.add(plinthMesh);

    const upperTierPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.22;
        const rMod = 0.72 + 0.12 * Math.cos(i * 1.9);
        upperTierPts.push([Math.cos(a) * L.rPlinth * rMod, Math.sin(a) * L.rPlinth * rMod]);
    }
    const upperTierGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(upperTierPts, 0.22 * S, 0.05 * S, { axis: 'y', cornerRadius: 0.12 * S, bevelSegments: 2 })
    ), 0.14);
    const upperTierMesh = markNamedPart(makeMesh('vein_crater_terrace', upperTierGeo, matRockLight));
    upperTierMesh.position.set(-0.06 * S, L.plinthH + 0.06 * S, -0.05 * S);
    bedrockGroup.add(upperTierMesh);

    const fissurePts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const rFis = (i % 2 === 0 ? 1.0 : 0.46) * L.fissureR;
        fissurePts.push([Math.cos(a) * rFis, Math.sin(a) * rFis]);
    }
    const fissureGeo = makeBeveledExtrude(fissurePts, 0.05 * S, 0.015 * S, { axis: 'y', cornerRadius: 0.03 * S });
    const fissureMesh = markNamedPart(makeMesh('vein_fissure_seam', fissureGeo, matCoreGlow, false));
    fissureMesh.position.set(-0.04 * S, L.plinthH + 0.18 * S, -0.04 * S);
    bedrockGroup.add(fissureMesh);

    const rimBoulderSpecs = [
        { ang: -2.55, rad: 0.92, rB: 0.42, sy: 0.88, mat: matRockDark },
        { ang: -1.65, rad: 0.98, rB: 0.48, sy: 1.05, mat: matRockLight },
        { ang: -0.78, rad: 0.95, rB: 0.38, sy: 0.80, mat: matRockDark },
        { ang: 1.15, rad: 0.94, rB: 0.44, sy: 0.92, mat: matRockLight },
        { ang: 2.02, rad: 0.96, rB: 0.40, sy: 0.86, mat: matRockDark },
        { ang: 2.85, rad: 0.90, rB: 0.36, sy: 0.78, mat: matRockLight }
    ];
    for (let i = 0; i < rimBoulderSpecs.length; i++) {
        const sp = rimBoulderSpecs[i];
        const bx = Math.cos(sp.ang) * L.rPlinth * sp.rad * 0.78;
        const bz = Math.sin(sp.ang) * L.rPlinth * sp.rad * 0.78;
        const rRock = sp.rB * S;
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(
            makeImplicitBlob([
                { op: 'add', pos: [0, 0, 0], r: rRock },
                { op: 'add', pos: [rRock * 0.48, -rRock * 0.14, rRock * 0.22], r: rRock * 0.68 },
                { op: 'add', pos: [-rRock * 0.38, -rRock * 0.10, -rRock * 0.28], r: rRock * 0.62 }
            ], { resolution: 14, blend: 0.14 * S, noiseAmp: 0.035, seed: 41 + i * 13 })
        ), 0.14);
        const rockMesh = makeMesh(`vein_rim_boulder_${i + 1}`, rockGeo, sp.mat);
        rockMesh.scale.set(1.0, sp.sy, 1.0);
        rockMesh.position.set(bx, L.plinthH + rRock * 0.36 * sp.sy, bz);
        rockMesh.rotation.set((rand() - 0.5) * 0.12, sp.ang + 0.4, (rand() - 0.5) * 0.12);
        bedrockGroup.add(rockMesh);
    }

    const backLedgeSpecs = [
        { x: -0.45 * L.veinSpread * S, z: -0.96 * L.veinSpread * S, w: 0.62 * S, h: 0.34 * S, d: 0.44 * S, ry: 0.24 },
        { x: 0.42 * L.veinSpread * S, z: -0.92 * L.veinSpread * S, w: 0.54 * S, h: 0.28 * S, d: 0.40 * S, ry: -0.32 },
        { x: -0.98 * L.veinSpread * S, z: 0.18 * L.veinSpread * S, w: 0.48 * S, h: 0.30 * S, d: 0.52 * S, ry: 0.16 }
    ];
    for (let i = 0; i < backLedgeSpecs.length; i++) {
        const bl = backLedgeSpecs[i];
        const ledgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(bl.w, bl.h, bl.d, 0.06 * S, 1, 2.3, 0.86)), 0.12);
        const ledgeMesh = makeMesh(`vein_strata_ledge_${i + 1}`, ledgeGeo, i % 2 === 0 ? matRockLight : matRockDark);
        ledgeMesh.position.set(bl.x, L.plinthH + bl.h * 0.34, bl.z);
        ledgeMesh.rotation.y = bl.ry;
        bedrockGroup.add(ledgeMesh);
    }

    const makeCrystalSpireGeo = (rBot, rMid, height, sides) => {
        const pairs = [
            [0, 0],
            [rBot, 0],
            [rMid, height * 0.68],
            [rMid * 0.72, height * 0.82],
            [0, height]
        ];
        return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pairs, sides)), 0.20);
    };

    const crystalGroup = makeGroup('vein_crystal_group');
    animGroup.add(crystalGroup);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + 0.18 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 0, bobAmpMeters: 0, bobHz: 0 }
    });
    const coreCrystalGeo = makeCrystalSpireGeo(0.22 * S, 0.26 * S, 0.88 * S, 6);
    const coreCrystalMesh = markNamedPart(makeMesh('crystal_energy_core', coreCrystalGeo, matCoreGlow, false));
    coreCrystalMesh.position.set(-0.04 * S, -0.06 * S, -0.04 * S);
    corePivot.add(coreCrystalMesh);

    const heroSpireGeo = makeCrystalSpireGeo(L.heroR * 0.84, L.heroR, L.heroH, 6);
    const heroSpire = markNamedPart(makeMesh('crystal_spire_hero', heroSpireGeo, matCrystal));
    heroSpire.position.set(-0.08 * S, L.plinthH + 0.06 * S, -0.06 * S);
    heroSpire.rotation.set(0.08, 0.25, -0.14);
    crystalGroup.add(heroSpire);

    const heroCrownGeo = makeCrystalSpireGeo(L.heroR * 0.56, L.heroR * 0.62, L.heroH * 0.58, 6);
    const heroCrown = makeMesh('crystal_spire_hero_crown', heroCrownGeo, matCrystalTip);
    heroCrown.position.set(0.18 * S, L.plinthH + 0.10 * S, 0.14 * S);
    heroCrown.rotation.set(0.24, -0.45, -0.22);
    crystalGroup.add(heroCrown);

    const tier1Specs = [
        { x: -0.42, z: 0.22, rB: 0.20, rM: 0.24, h: 1.38, rx: 0.22, ry: 0.6, rz: 0.34, sides: 6, mat: matCrystal },
        { x: 0.34, z: -0.34, rB: 0.22, rM: 0.26, h: 1.54, rx: -0.24, ry: 1.2, rz: -0.26, sides: 6, mat: matCrystal },
        { x: -0.32, z: -0.40, rB: 0.18, rM: 0.21, h: 1.18, rx: -0.28, ry: 2.1, rz: 0.28, sides: 5, mat: matCrystalTip }
    ];
    for (let i = 0; i < tier1Specs.length; i++) {
        const sp = tier1Specs[i];
        const geo = makeCrystalSpireGeo(sp.rB * S, sp.rM * S, sp.h * S, sp.sides);
        const mesh = markNamedPart(makeMesh(`crystal_spire_mid_${i + 1}`, geo, sp.mat));
        mesh.position.set(sp.x * L.veinSpread * S, L.plinthH + 0.04 * S, sp.z * L.veinSpread * S);
        mesh.rotation.set(sp.rx, sp.ry, sp.rz);
        crystalGroup.add(mesh);
    }

    if (L.crystalTiers >= 2) {
        const tier2Specs = [
            { x: 0.56, z: 0.20, rB: 0.16, rM: 0.19, h: 1.05, rx: 0.20, ry: 0.3, rz: -0.42, sides: 6, mat: matCrystalTip },
            { x: -0.68, z: -0.10, rB: 0.17, rM: 0.20, h: 1.12, rx: -0.06, ry: 1.4, rz: 0.44, sides: 6, mat: matCrystal },
            { x: 0.06, z: 0.58, rB: 0.16, rM: 0.18, h: 0.96, rx: 0.42, ry: 0.8, rz: -0.08, sides: 5, mat: matCrystal },
            { x: -0.08, z: -0.68, rB: 0.18, rM: 0.21, h: 1.10, rx: -0.40, ry: 2.4, rz: 0.10, sides: 6, mat: matCrystalTip },
            { x: 0.62, z: -0.44, rB: 0.14, rM: 0.17, h: 0.86, rx: -0.32, ry: 0.9, rz: -0.36, sides: 5, mat: matCrystal }
        ];
        for (let i = 0; i < tier2Specs.length; i++) {
            const sp = tier2Specs[i];
            const geo = makeCrystalSpireGeo(sp.rB * S, sp.rM * S, sp.h * S, sp.sides);
            const mesh = makeMesh(`crystal_shard_ring_${i + 1}`, geo, sp.mat);
            mesh.position.set(sp.x * L.veinSpread * S, L.plinthH + 0.02 * S, sp.z * L.veinSpread * S);
            mesh.rotation.set(sp.rx, sp.ry, sp.rz);
            crystalGroup.add(mesh);
        }
    }

    if (L.crystalTiers >= 3) {
        const tier3Specs = [
            { x: -0.84, z: 0.46, rB: 0.13, rM: 0.15, h: 0.78, rx: 0.36, ry: 0.5, rz: 0.48, sides: 5, mat: matCrystalTip },
            { x: 0.26, z: 0.84, rB: 0.12, rM: 0.14, h: 0.68, rx: 0.52, ry: 1.1, rz: -0.18, sides: 6, mat: matCrystal },
            { x: -0.66, z: -0.74, rB: 0.14, rM: 0.16, h: 0.84, rx: -0.46, ry: 2.0, rz: 0.38, sides: 6, mat: matCrystal },
            { x: 0.84, z: -0.14, rB: 0.13, rM: 0.15, h: 0.74, rx: -0.12, ry: 0.2, rz: -0.52, sides: 5, mat: matCrystalTip }
        ];
        for (let i = 0; i < tier3Specs.length; i++) {
            const sp = tier3Specs[i];
            const geo = makeCrystalSpireGeo(sp.rB * S, sp.rM * S, sp.h * S, sp.sides);
            const mesh = makeMesh(`crystal_spire_outer_${i + 1}`, geo, sp.mat);
            mesh.position.set(sp.x * L.veinSpread * S, L.plinthH - 0.02 * S, sp.z * L.veinSpread * S);
            mesh.rotation.set(sp.rx, sp.ry, sp.rz);
            crystalGroup.add(mesh);
        }
    }

    const nuggetGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 7, hSeg: 6, amp: 0.18, scaleX: 1.3, scaleY: 0.75, scaleZ: 1.1 })), 0.16);
    const nuggetSpots = [
        [-0.58, 0.74], [0.46, 0.78], [-0.94, -0.42], [0.76, -0.72]
    ];
    for (let i = 0; i < nuggetSpots.length; i++) {
        const [nx, nz] = nuggetSpots[i];
        const nug = makeMesh(`vein_ore_nugget_${i + 1}`, nuggetGeo, i % 2 === 0 ? matCrystalTip : matCrystal);
        nug.position.set(nx * L.veinSpread * S, L.plinthH + 0.03 * S, nz * L.veinSpread * S);
        nug.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        bedrockGroup.add(nug);
    }
    nuggetGeo.dispose();

    const mossGeo = makeSmoothBlob(0.16 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15 });
    const mossSpots = [
        [-0.82, 0.62], [-0.26, 0.92], [0.14, -0.96], [-0.98, -0.18]
    ];
    for (let i = 0; i < mossSpots.length; i++) {
        const [mx, mz] = mossSpots[i];
        const moss = makeMesh(`vein_moss_tuft_${i + 1}`, mossGeo, matMoss);
        moss.position.set(mx * L.veinSpread * S, L.plinthH + 0.02 * S, mz * L.veinSpread * S);
        moss.rotation.y = rand() * Math.PI;
        bedrockGroup.add(moss);
    }
    mossGeo.dispose();

    let beaconGroup = null;
    if (hasHarvestBeacon) {
        beaconGroup = makeGroup('vein_survey_beacon_group');
        animGroup.add(beaconGroup);

        const bx = L.beaconX;
        const bz = L.beaconZ;
        const padY = L.plinthH + 0.05 * S;

        const padMesh = markNamedPart(makeMesh('beacon_base_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.5)), matDarkIron));
        padMesh.position.set(bx, padY, bz);
        padMesh.rotation.y = 0.32;
        beaconGroup.add(padMesh);

        const hazardCollar = makeMesh('beacon_hazard_collar', makeRoundedBox(0.36 * S, 0.08 * S, 0.32 * S, 0.02 * S, 2, 2.5), matBrass);
        hazardCollar.position.set(bx, padY + 0.10 * S, bz);
        hazardCollar.rotation.y = 0.32;
        beaconGroup.add(hazardCollar);

        const mastH = L.beaconH * 0.62;
        const mastMesh = markNamedPart(makeMesh('beacon_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, mastH, 0.22 * S, 0.03 * S, 2, 2.5, 0.86)), matSteel));
        mastMesh.position.set(bx, padY + 0.12 * S + mastH * 0.5, bz);
        mastMesh.rotation.y = 0.32;
        beaconGroup.add(mastMesh);

        makeStrutBetween('beacon_strut_l', [bx - 0.18 * S, padY + 0.04 * S, bz - 0.12 * S], [bx - 0.08 * S, padY + 0.52 * S, bz - 0.04 * S], 0.024 * S, matDarkIron, { parent: beaconGroup, embed: 0.025 * S });
        makeStrutBetween('beacon_strut_r', [bx + 0.16 * S, padY + 0.04 * S, bz - 0.14 * S], [bx + 0.08 * S, padY + 0.52 * S, bz - 0.04 * S], 0.024 * S, matDarkIron, { parent: beaconGroup, embed: 0.025 * S });

        const consoleY = padY + 0.14 * S + mastH * 0.56;
        const consoleMesh = markNamedPart(makeMesh('beacon_telemetry_panel', makeRecessedPanel(0.26 * S, 0.24 * S, 0.12 * S, 0.03 * S, 0.05 * S, 0.012 * S), matDarkIron));
        consoleMesh.position.set(bx + Math.sin(0.32) * 0.11 * S, consoleY, bz + Math.cos(0.32) * 0.11 * S);
        consoleMesh.rotation.y = 0.32;
        beaconGroup.add(consoleMesh);

        const hudMat = makeCanvasDecal('mat_beacon_hud', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1724';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = coreHex;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = coreHex;
            ctx2d.font = 'bold 54px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('VEIN-04', w * 0.5, 118, w - 80);
            ctx2d.fillStyle = '#E8F6FF';
            ctx2d.font = 'bold 40px monospace';
            ctx2d.fillText('PURITY 98%', w * 0.5, 182, w - 80);
            for (let b = 0; b < 6; b++) {
                const bh = 48 + ((b * 37) % 110);
                ctx2d.fillStyle = b < 4 ? coreHex : '#FF9E2C';
                ctx2d.fillRect(68 + b * 64, 370 - bh, 42, bh);
            }
            ctx2d.fillStyle = '#8FA6BA';
            ctx2d.font = 'bold 30px monospace';
            ctx2d.fillText('HARVEST READY', w * 0.5, 444, w - 80);
        }, {
            width: 512, height: 512, transparent: false, roughness: 0.22, metalness: 0.08,
            dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
            nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
        });
        mountSurfaceDecal('beacon_hud_decal', consoleMesh, hudMat, [0.19 * S, 0.17 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.0045 * S, parent: beaconGroup
        });

        const capY = padY + 0.12 * S + mastH;
        const lampBase = makeMesh('beacon_lamp_collar', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.12 * S, 0.05 * S], [0.09 * S, 0.08 * S], [0, 0.08 * S]], 12), matBrass);
        lampBase.position.set(bx, capY - 0.02 * S, bz);
        beaconGroup.add(lampBase);

        const lampCore = makeMesh('beacon_lamp_core', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.065 * S, 0.08 * S], [0, 0.14 * S]], 10), matCoreGlow, false);
        lampCore.position.set(bx, capY + 0.05 * S, bz);
        beaconGroup.add(lampCore);

        const lampDome = makeMesh('beacon_lamp_dome', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.11 * S], [0.065 * S, 0.18 * S], [0, 0.20 * S]], 14), matGlass, false);
        lampDome.position.set(bx, capY + 0.04 * S, bz);
        beaconGroup.add(lampDome);

        const conduitGeo = makeTaperedTube([
            [bx - 0.14 * S, padY + 0.04 * S, bz - 0.10 * S],
            [bx * 0.62, padY + 0.14 * S, bz * 0.56],
            [bx * 0.34, L.plinthH + 0.18 * S, bz * 0.28],
            [0.14 * S, L.plinthH + 0.12 * S, 0.12 * S]
        ], [0.032 * S, 0.028 * S, 0.026 * S, 0.024 * S], 14, 8);
        const conduitMesh = makeMesh('beacon_power_conduit', conduitGeo, matDarkIron);
        beaconGroup.add(conduitMesh);
    }

    addSocket('front_entry', animGroup, [0, 0, L.rPlinth * 1.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact'] });
    addSocket('top_stack', animGroup, [-0.08 * S, L.plinthH + L.heroH + 0.14 * S, -0.06 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(bedrockGroup, { name: 'col_vein_bedrock', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(crystalGroup, { name: 'col_vein_crystals', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (beaconGroup) {
        addAutoCollider(beaconGroup, { name: 'col_vein_beacon', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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