// Asset: rts_resource_node | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi RTS mineral crystal resource node with optional tactical harvester rig,
// chiseled basalt outcrops, localized emissive energy fissures, and 512px telemetry decals.

export const meta = {
    id: 'rts_resource_node',
    name: 'RTS Crystal Resource Node',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_harvestable', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'resource', 'crystal', 'mineral', 'mining', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tiberium_cyan', options: ['tiberium_cyan', 'aurum_amber', 'void_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 2.3, min: 1.7, max: 3.0, step: 0.2 },
        hasHarvesterRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cyan Mineral Node', values: { colorway: 'tiberium_cyan', accentColor: '', spireHeight: 2.3, hasHarvesterRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Raw Vein Cluster', values: { colorway: 'tiberium_cyan', accentColor: '', spireHeight: 1.7, hasHarvesterRig: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Rich Aurum Deposit', values: { colorway: 'aurum_amber', accentColor: '', spireHeight: 3.0, hasHarvesterRig: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Void Night Beacon', values: { colorway: 'void_magenta', accentColor: '#FF3B6B', spireHeight: 2.5, hasHarvesterRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Aurum Spires', values: { colorway: 'aurum_amber', accentColor: '#FF9E2C', spireHeight: 2.7, hasHarvesterRig: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_harvester_drone', 'rts_command_bunker', 'rts_plasma_turret', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeImplicitBlob, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountOnBounds, drawCivilizationMotif, mountPivotAtLocal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tiberium_cyan', 'aurum_amber', 'void_magenta'], 'tiberium_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.7, 3.0, 2.3);
    const hasHarvesterRig = options.hasHarvesterRig !== undefined ? Boolean(options.hasHarvesterRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, hasHarvesterRig, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tiberium_cyan: {
            crystal: '#18C4E0', crystalDark: '#0D7896', glow: '#00E5FF',
            basalt: '#5B636E', slag: '#3D434D', armor: '#D6DDE6', armorTrim: '#2E629E'
        },
        aurum_amber: {
            crystal: '#F2A92C', crystalDark: '#A86414', glow: '#FFB833',
            basalt: '#665E57', slag: '#463F3A', armor: '#DED6C8', armorTrim: '#B84A2C'
        },
        void_magenta: {
            crystal: '#D6388C', crystalDark: '#7C1A52', glow: '#FF3B6B',
            basalt: '#4E4A5C', slag: '#322E3D', armor: '#CFD4E0', armorTrim: '#6E329E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tiberium_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.82 * S,
        plinthH: 0.34 * S,
        rCrust: 1.32 * S,
        crustH: 0.14 * S,
        spireH: spireHeight * S,
        rHeroSpire: 0.36 * S,
        padW: 0.96 * S,
        padH: 0.24 * S,
        padD: 0.86 * S,
        padX: 1.02 * S,
        padZ: 0.78 * S,
        pylonH: 1.38 * S,
        hasRigFlag: hasHarvesterRig ? 1 : 0
    });

    const matBasalt = makeMat('mat_node_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSlag = makeMat('mat_node_slag', 'stone_mineral', {
        color: pal.slag, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_node_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.14,
        microKind: 'panel_lines'
    });
    const matArmorTrim = makeMat('mat_node_armor_trim', 'secondary_trim', {
        color: pal.armorTrim, roughness: 0.42, metalness: 0.18
    });
    const matSteel = makeMat('mat_node_steel', 'metal_hardware', {
        color: '#464E59', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_node_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCable = makeMat('mat_node_cable', 'secondary_trim', {
        color: '#2B3038', roughness: 0.68, metalness: 0.04, microKind: 'rubber'
    });
    const matCrystal = makeMat('mat_node_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.24 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.24, nightUseAccent: true
    });
    const matCrystalDark = makeMat('mat_node_crystal_dark', 'glass_clear', {
        color: pal.crystalDark, roughness: 0.18, metalness: 0.20,
        hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.18 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.18, nightUseAccent: true
    });
    const matCoreGlow = makeMat('mat_node_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tiberium_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_node_basalt) matByName.mat_node_basalt.color.set(p.basalt);
        if (matByName.mat_node_slag) matByName.mat_node_slag.color.set(p.slag);
        if (matByName.mat_node_armor) matByName.mat_node_armor.color.set(p.armor);
        if (matByName.mat_node_armor_trim) matByName.mat_node_armor_trim.color.set(p.armorTrim);
        if (matByName.mat_node_crystal) {
            matByName.mat_node_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_node_crystal, g, 0.06);
            setNightEmissive(matByName.mat_node_crystal, g, 0.24);
        }
        if (matByName.mat_node_crystal_dark) {
            matByName.mat_node_crystal_dark.color.set(p.crystalDark);
            setDayEmissive(matByName.mat_node_crystal_dark, g, 0.04);
            setNightEmissive(matByName.mat_node_crystal_dark, g, 0.18);
        }
        if (matByName.mat_node_core_glow) {
            matByName.mat_node_core_glow.color.set(g);
            setDayEmissive(matByName.mat_node_core_glow, g, 0.45);
            setNightEmissive(matByName.mat_node_core_glow, g, 1.55);
        }
    });

    const makeCrystalSpireGeo = (rBase, height, sides = 6) => {
        const prof = [
            [0, 0],
            [rBase * 0.94, 0],
            [rBase * 1.06, height * 0.16],
            [rBase * 0.96, height * 0.68],
            [rBase * 0.72, height * 0.80],
            [0, height]
        ];
        return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(prof, sides)));
    };

    const bedrockGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.48],
        [L.rPlinth * 0.84, L.plinthH * 0.88],
        [L.rPlinth * 0.74, L.plinthH],
        [0, L.plinthH]
    ], 10)));
    const bedrockMesh = markNamedPart(makeMesh('node_bedrock_plinth', bedrockGeo, matBasalt));
    animGroup.add(bedrockMesh);

    const crustY = L.plinthH - 0.03 * S;
    const crustGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCrust, 0],
        [L.rCrust * 0.92, L.crustH * 0.65],
        [L.rCrust * 0.78, L.crustH],
        [0, L.crustH]
    ], 8)));
    const crustMesh = markNamedPart(makeMesh('node_slag_crust', crustGeo, matSlag));
    crustMesh.position.set(-0.08 * S, crustY, -0.06 * S);
    animGroup.add(crustMesh);

    const crustTopY = crustY + L.crustH;

    const veinSpecs = [
        { x: 0.24 * S, z: 0.42 * S, len: 0.52 * S, rotY: 0.45 },
        { x: -0.44 * S, z: 0.26 * S, len: 0.46 * S, rotY: -0.92 },
        { x: -0.32 * S, z: -0.46 * S, len: 0.48 * S, rotY: 2.35 },
        { x: 0.36 * S, z: -0.34 * S, len: 0.42 * S, rotY: 1.15 }
    ];
    for (const [vi, v] of veinSpecs.entries()) {
        const vGeo = makeRoundedBox(0.065 * S, 0.044 * S, v.len, 0.012 * S, 1, 2.4);
        const vein = makeMesh(`mineral_fissure_${vi + 1}`, vGeo, matCoreGlow, false);
        vein.position.set(v.x, crustTopY - 0.008 * S, v.z);
        vein.rotation.y = v.rotY;
        animGroup.add(vein);
    }

    const crystalMeshes = [];
    const heroSpireGeo = makeCrystalSpireGeo(L.rHeroSpire, L.spireH, 6);
    const heroSpire = markNamedPart(makeMesh('crystal_spire_hero', heroSpireGeo, matCrystal));
    heroSpire.position.set(-0.14 * S, crustTopY - 0.16 * S, -0.10 * S);
    heroSpire.rotation.set(0.08, 0.22, -0.10);
    animGroup.add(heroSpire);
    crystalMeshes.push(heroSpire);

    const spireSpecs = [
        { name: 'crystal_spire_nw', x: -0.56, z: -0.38, r: 0.27, h: 0.78, rx: -0.24, rz: 0.28, ry: 0.65, dark: false },
        { name: 'crystal_spire_ne', x: 0.34, z: -0.52, r: 0.25, h: 0.72, rx: -0.30, rz: -0.22, ry: 1.42, dark: true },
        { name: 'crystal_spire_w', x: -0.78, z: 0.14, r: 0.24, h: 0.62, rx: 0.14, rz: 0.38, ry: 2.10, dark: true },
        { name: 'crystal_spire_sw', x: -0.44, z: 0.56, r: 0.22, h: 0.56, rx: 0.34, rz: 0.20, ry: 0.95, dark: false },
        { name: 'crystal_spire_e', x: 0.52, z: -0.06, r: 0.22, h: 0.58, rx: -0.06, rz: -0.36, ry: 2.75, dark: false },
        { name: 'crystal_spire_n', x: -0.06, z: -0.76, r: 0.23, h: 0.66, rx: -0.36, rz: 0.06, ry: 0.35, dark: true },
        { name: 'crystal_spire_front', x: 0.12, z: 0.48, r: 0.20, h: 0.48, rx: 0.38, rz: -0.14, ry: 1.85, dark: false }
    ];
    for (const sp of spireSpecs) {
        const sGeo = makeCrystalSpireGeo(sp.r * S, L.spireH * sp.h, 6);
        const m = markNamedPart(makeMesh(sp.name, sGeo, sp.dark ? matCrystalDark : matCrystal));
        m.position.set(sp.x * S, crustTopY - 0.14 * S, sp.z * S);
        m.rotation.set(sp.rx + (rand() - 0.5) * 0.05, sp.ry, sp.rz + (rand() - 0.5) * 0.05);
        animGroup.add(m);
        crystalMeshes.push(m);
    }

    const budSpecs = [
        { x: -0.28, z: 0.26, r: 0.11, h: 0.46, rx: 0.28, rz: 0.22 },
        { x: 0.16, z: -0.26, r: 0.12, h: 0.52, rx: -0.24, rz: -0.28 },
        { x: -0.52, z: -0.08, r: 0.10, h: 0.42, rx: 0.08, rz: 0.40 }
    ];
    for (const [bi, bd] of budSpecs.entries()) {
        const bGeo = makeCrystalSpireGeo(bd.r * S, bd.h * S, 5);
        const bud = makeMesh(`crystal_bud_${bi + 1}`, bGeo, matCrystal);
        bud.position.set(bd.x * S, crustTopY - 0.08 * S, bd.z * S);
        bud.rotation.set(bd.rx, bi * 1.3, bd.rz);
        animGroup.add(bud);
        crystalMeshes.push(bud);
    }

    const heroBoulderGeoA = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.26 * S, 0], r: [0.42 * S, 0.30 * S, 0.38 * S] },
        { op: 'add', pos: [0.22 * S, 0.18 * S, 0.14 * S], r: [0.26 * S, 0.22 * S, 0.24 * S] },
        { op: 'sub', pos: [-0.26 * S, 0.36 * S, 0.24 * S], r: 0.16 * S }
    ], { resolution: 16, noiseAmp: 0.025, seed: 19 })));
    const boulderMainL = markNamedPart(makeMesh('basalt_outcrop_w', heroBoulderGeoA, matBasalt));
    boulderMainL.position.set(-1.18 * S, 0.04 * S, 0.38 * S);
    boulderMainL.rotation.y = 0.52;
    animGroup.add(boulderMainL);

    const heroBoulderGeoB = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.28 * S, 0], r: [0.46 * S, 0.34 * S, 0.36 * S] },
        { op: 'add', pos: [-0.24 * S, 0.18 * S, -0.14 * S], r: [0.28 * S, 0.24 * S, 0.26 * S] },
        { op: 'sub', pos: [0.28 * S, 0.42 * S, -0.18 * S], r: 0.18 * S }
    ], { resolution: 16, noiseAmp: 0.028, seed: 47 })));
    const boulderMainN = markNamedPart(makeMesh('basalt_outcrop_n', heroBoulderGeoB, matBasalt));
    boulderMainN.position.set(-0.32 * S, 0.04 * S, -1.18 * S);
    boulderMainN.rotation.y = -0.35;
    animGroup.add(boulderMainN);

    const smallRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.32 * S, {
        wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 73
    })));
    const smallRockSpecs = [
        { name: 'basalt_rock_ne', x: 0.96, z: -0.94, sy: 0.92, ry: 0.85 },
        { name: 'basalt_rock_sw', x: -0.84, z: 1.06, sy: 0.78, ry: 2.15 },
        { name: 'basalt_rock_e', x: 1.28, z: -0.22, sy: 0.84, ry: -1.10 }
    ];
    for (const rk of smallRockSpecs) {
        const rock = makeMesh(rk.name, smallRockGeo, matBasalt);
        rock.position.set(rk.x * S, 0.22 * S * rk.sy, rk.z * S);
        rock.rotation.set(0.06, rk.ry, -0.05);
        animGroup.add(rock);
    }
    smallRockGeo.dispose();

    const nuggetGeo = makeCrystalSpireGeo(0.11 * S, 0.28 * S, 5);
    const nuggetSpecs = [
        { x: -0.22, z: 1.26, rx: 1.15, ry: 0.40, rz: 0.25 },
        { x: 0.14, z: 1.38, rx: 1.25, ry: 1.85, rz: -0.30 },
        { x: -0.54, z: 1.18, rx: 1.05, ry: 2.60, rz: 0.42 },
        { x: 0.42, z: 1.22, rx: 1.18, ry: -0.75, rz: -0.20 }
    ];
    for (const [ni, ng] of nuggetSpecs.entries()) {
        const nug = makeMesh(`ore_nugget_${ni + 1}`, nuggetGeo, ni % 2 === 0 ? matCrystal : matCrystalDark);
        nug.position.set(ng.x * S, L.plinthH * 0.44, ng.z * S);
        nug.rotation.set(ng.rx, ng.ry, ng.rz);
        animGroup.add(nug);
    }
    nuggetGeo.dispose();

    const rigColliders = [];
    if (hasHarvesterRig) {
        const padY = L.plinthH * 0.72;
        const padBase = markNamedPart(makeMesh('harvester_dock_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.045 * S, 2, 2.45, 0.92)), matSteel));
        padBase.position.set(L.padX, padY + L.padH * 0.5, L.padZ);
        padBase.rotation.y = 0.42;
        animGroup.add(padBase);
        rigColliders.push(padBase);

        const padTopY = padY + L.padH;
        const dockCollar = makeMesh('harvester_armor_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.padW * 0.84, 0.12 * S, L.padD * 0.82, 0.03 * S, 2, 2.5)), matArmor);
        dockCollar.position.set(L.padX, padTopY + 0.04 * S, L.padZ);
        dockCollar.rotation.y = 0.42;
        animGroup.add(dockCollar);

        const hazardDecalMat = makeCanvasDecal('mat_harvester_hazard', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2A3038';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#E8A828';
            for (let x = -h; x < w + h; x += 64) {
                ctx2d.beginPath();
                ctx2d.moveTo(x, h);
                ctx2d.lineTo(x + 32, h);
                ctx2d.lineTo(x + 32 + h * 0.7, 0);
                ctx2d.lineTo(x + h * 0.7, 0);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#1E232A';
            ctx2d.fillRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('HARVEST-01', w * 0.5, h * 0.52, w * 0.46);
        }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });
        mountSurfaceDecal('harvester_bumper_stripe', padBase, hazardDecalMat, [L.padW * 0.78, L.padH * 0.62], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        const pylonX = L.padX - 0.06 * S;
        const pylonZ = L.padZ - 0.10 * S;
        const pylonMast = markNamedPart(makeMesh('extraction_pylon_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, L.pylonH, 0.32 * S, 0.04 * S, 2, 2.5, 0.86)), matArmor));
        pylonMast.position.set(pylonX, padTopY + L.pylonH * 0.5 - 0.02 * S, pylonZ);
        pylonMast.rotation.y = 0.42;
        animGroup.add(pylonMast);
        rigColliders.push(pylonMast);

        const pylonCap = makeMesh('extraction_pylon_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.14 * S, 0.40 * S, 0.03 * S, 2, 2.5)), matArmorTrim);
        pylonCap.position.set(pylonX, padTopY + L.pylonH + 0.03 * S, pylonZ);
        pylonCap.rotation.y = 0.42;
        animGroup.add(pylonCap);

        const panelGeo = makeRecessedPanel(0.24 * S, 0.34 * S, 0.08 * S, 0.03 * S, 0.045 * S, 0.008 * S);
        const telemetryHousing = markNamedPart(makeMesh('pylon_telemetry_panel', panelGeo, matSteel));
        mountOnBounds(telemetryHousing, pylonMast, '+z', 0.012 * S, [0, 0.10 * S, 0], animGroup);

        const telemetryMat = makeCanvasDecal('mat_pylon_telemetry', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
                bgColor: '#121C28', primaryColor: pal.armorTrim, accentColor: glowHex
            });
            ctx2d.fillStyle = 'rgba(10, 18, 28, 0.78)';
            ctx2d.fillRect(w * 0.10, h * 0.14, w * 0.80, h * 0.72);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(w * 0.10, h * 0.14, w * 0.80, h * 0.72);
            ctx2d.fillStyle = '#E8F7FF';
            ctx2d.font = 'bold 62px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('98% PURE', w * 0.5, h * 0.36, w * 0.72);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(w * 0.18, h * 0.50, w * 0.58, h * 0.11);
            ctx2d.fillStyle = '#A8C8DE';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('NODE ACTIVE', w * 0.5, h * 0.76, w * 0.72);
        }, {
            width: 512, height: 512, roughness: 0.18, metalness: 0.06, transparent: false,
            emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.32,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
        });
        mountSurfaceDecal('pylon_telemetry_screen', telemetryHousing, telemetryMat, [0.17 * S, 0.26 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
        });

        const beaconY = padTopY + L.pylonH + 0.34 * S;
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [pylonX, beaconY, pylonZ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.75 }
        });
        const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.15 * S], [0.11 * S, 0], [0, 0.15 * S]
        ], 6)));
        const beaconCore = markNamedPart(makeMesh('beacon_core', beaconCoreGeo, matCoreGlow, false));
        beaconCore.userData.allowFloat = true;
        corePivot.add(beaconCore);

        for (let bi = 0; bi < 3; bi++) {
            const ang = bi * (Math.PI * 2 / 3) + 0.42;
            const bx = pylonX + Math.cos(ang) * 0.16 * S;
            const bz = pylonZ + Math.sin(ang) * 0.16 * S;
            makeStrutBetween(`beacon_prong_${bi + 1}`, [bx, padTopY + L.pylonH + 0.06 * S, bz], [pylonX + Math.cos(ang) * 0.19 * S, beaconY + 0.04 * S, pylonZ + Math.sin(ang) * 0.19 * S], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        }

        const boltGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.065 * S, 0.015 * S, 1, 2.5);
        for (const [ri, rx, rz] of [
            [1, 0.34, 0.30], [2, -0.34, 0.30], [3, 0.34, -0.30], [4, -0.34, -0.30]
        ]) {
            const cosA = Math.cos(0.42), sinA = Math.sin(0.42);
            const wx = L.padX + (rx * cosA + rz * sinA) * S;
            const wz = L.padZ + (-rx * sinA + rz * cosA) * S;
            const bolt = makeMesh(`pad_anchor_bolt_${ri}`, boltGeo, matBrass);
            bolt.position.set(wx, padTopY + 0.02 * S, wz);
            bolt.rotation.y = 0.42;
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        const conduitGeo = makeTaperedTube([
            [pylonX - 0.12 * S, padTopY + 0.24 * S, pylonZ - 0.10 * S],
            [pylonX - 0.42 * S, crustTopY + 0.16 * S, pylonZ - 0.32 * S],
            [0.36 * S, crustTopY + 0.04 * S, 0.24 * S],
            [0.14 * S, crustTopY - 0.08 * S, 0.10 * S]
        ], [0.052 * S, 0.048 * S, 0.046 * S, 0.050 * S], 14, 8);
        const conduit = markNamedPart(makeMesh('extraction_conduit_cable', conduitGeo, matCable));
        animGroup.add(conduit);

        makeStrutBetween('pylon_brace_rear', [pylonX - 0.06 * S, padTopY + 0.72 * S, pylonZ - 0.14 * S], [L.padX - 0.28 * S, padTopY + 0.02 * S, L.padZ - 0.34 * S], 0.030 * S, matSteel, { parent: animGroup, embed: 0.03 * S });

        const crateX = -0.96 * S;
        const crateZ = -0.78 * S;
        const crateY = L.plinthH * 0.76;
        const oreCrate = markNamedPart(makeMesh('ore_sample_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.40 * S, 0.035 * S, 2, 2.5)), matArmor));
        oreCrate.position.set(crateX, crateY + 0.17 * S, crateZ);
        oreCrate.rotation.y = -0.64;
        animGroup.add(oreCrate);
        const crateBand = makeMesh('ore_crate_strap', makeRoundedBox(0.59 * S, 0.08 * S, 0.43 * S, 0.02 * S, 1, 2.5), matBrass);
        crateBand.position.set(crateX, crateY + 0.18 * S, crateZ);
        crateBand.rotation.y = -0.64;
        animGroup.add(crateBand);

        for (const [si, sx, sz] of [[1, -1.16 * S, -0.34 * S], [2, 0.88 * S, -0.96 * S]]) {
            const stake = makeMesh(`seismic_stake_${si}`, makeLatheProfile([
                [0, 0], [0.045 * S, 0], [0.048 * S, 0.52 * S], [0.072 * S, 0.56 * S], [0.062 * S, 0.66 * S], [0, 0.66 * S]
            ], 8), matSteel);
            stake.position.set(sx, L.plinthH * 0.55, sz);
            const led = makeMesh(`seismic_stake_led_${si}`, makeRoundedBox(0.06 * S, 0.05 * S, 0.06 * S, 0.015 * S, 1, 2.5), matCoreGlow, false);
            led.position.set(sx, L.plinthH * 0.55 + 0.68 * S, sz);
            animGroup.add(stake, led);
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.rPlinth + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-0.14 * S, crustTopY + L.spireH + 0.04 * S, -0.10 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('harvest_port_1', animGroup, [hasHarvesterRig ? L.padX : 0.45 * S, hasHarvesterRig ? L.plinthH * 0.72 + L.padH : crustTopY, hasHarvesterRig ? L.padZ + 0.36 * S : 0.62 * S], [0, 0, 0], { accepts: ['pipe_port', 'vfx_impact'] });

    addAutoCollider([bedrockMesh, crustMesh], { name: 'col_node_bedrock', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(crystalMeshes, { name: 'col_node_crystals', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (rigColliders.length > 0) {
        addAutoCollider(rigColliders, { name: 'col_harvester_rig', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}