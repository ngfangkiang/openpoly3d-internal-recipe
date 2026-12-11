// Asset: alien_crystal_spire | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Stylized vinyl_chibi bioluminescent exoplanet crystal monolith with orbiting xeno-alloy halo.

export const meta = {
    id: 'alien_crystal_spire',
    name: 'Alien Crystal Spire',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_spire', 'energy_core', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'crystal', 'spire', 'exoplanet', 'bioluminescent', 'monolith', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xenon_cyan', options: ['xenon_cyan', 'nebula_magenta', 'viridian_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.0, max: 7.0, step: 0.5 },
        clusterDensity: { type: 'select', group: 'structure', default: 'rich', options: ['minimal', 'rich', 'overgrown'] },
        hasOrbitingHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Xenon Cyan Spire',
            values: { colorway: 'xenon_cyan', accentColor: '', spireHeight: 5.4, clusterDensity: 'rich', hasOrbitingHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Outcrop',
            values: { colorway: 'viridian_spore', accentColor: '', spireHeight: 4.0, clusterDensity: 'minimal', hasOrbitingHalo: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overgrown Nebula Monolith',
            values: { colorway: 'nebula_magenta', accentColor: '', spireHeight: 7.0, clusterDensity: 'overgrown', hasOrbitingHalo: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Surge',
            values: { colorway: 'xenon_cyan', accentColor: '#00E5FF', spireHeight: 5.5, clusterDensity: 'rich', hasOrbitingHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Crystal Cluster',
            values: { colorway: 'nebula_magenta', accentColor: '#FF9E2C', spireHeight: 6.0, clusterDensity: 'overgrown', hasOrbitingHalo: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alien_spore_tree', 'exoplanet_outpost_pod', 'alien_relic_beacon', 'xenon_hover_rover'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        inferWorldTerrainRoleProfile, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xenon_cyan', 'nebula_magenta', 'viridian_spore'], 'xenon_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 4.0, 7.0, 5.4);
    const clusterDensity = pick(options.clusterDensity, ['minimal', 'rich', 'overgrown'], 'rich');
    const hasOrbitingHalo = options.hasOrbitingHalo !== undefined ? Boolean(options.hasOrbitingHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterDensity, hasOrbitingHalo, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        xenon_cyan: {
            basalt: '#383F52',
            soil: '#4B455C',
            alloy: '#A88E68',
            crystal: '#2E8BC0',
            prism: '#7BE8FF',
            flora: '#5D4E8C',
            glow: '#00E5FF'
        },
        nebula_magenta: {
            basalt: '#3B354A',
            soil: '#543E54',
            alloy: '#B8895C',
            crystal: '#9D3488',
            prism: '#FF8AD4',
            flora: '#4A5D8F',
            glow: '#FF3B6B'
        },
        viridian_spore: {
            basalt: '#364442',
            soil: '#4B5242',
            alloy: '#9C8D62',
            crystal: '#2B8A68',
            prism: '#8FFFD0',
            flora: '#6C4A7A',
            glow: '#4DFF88'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.xenon_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shardCount = clusterDensity === 'minimal' ? 4 : (clusterDensity === 'overgrown' ? 11 : 7);
    const sporeCount = clusterDensity === 'minimal' ? 0 : (clusterDensity === 'overgrown' ? 6 : 3);

    const L = strictLayout({
        S,
        rPlinth: 2.05 * S,
        plinthH: 0.28 * S,
        rCollar: 1.72 * S,
        collarH: 0.22 * S,
        spireH: spireHeight * S,
        rSpireBase: 0.68 * S,
        rSpireMid: 0.56 * S,
        rSpireNeck: 0.30 * S,
        collarBandY: spireHeight * 0.56 * S,
        coreY: (spireHeight + 0.42) * S,
        rCore: 0.28 * S,
        haloY: spireHeight * 0.74 * S,
        rHalo: 1.24 * S,
        shardCount,
        sporeCount,
        hasOrbitingHalo
    });

    const matBasalt = makeMat('mat_spire_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSoil = makeMat('mat_spire_soil', 'primary_surface', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matAlloy = makeMat('mat_spire_alloy', 'metal_hardware', {
        color: pal.alloy, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matCrystal = makeMat('mat_spire_crystal', 'secondary_trim', {
        color: pal.crystal, roughness: 0.14, metalness: 0.16, clearcoat: 0.65, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.14 : 0.03,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.03, nightEmissive: glowHex, nightEmissiveIntensity: 0.14, nightUseAccent: true
    });
    const matPrismGlass = makeMat('mat_spire_prism_glass', 'glass_clear', {
        color: pal.prism, roughness: 0.09, metalness: 0.18,
        transparent: true, opacity: 0.66, depthWrite: false, side: THREE.FrontSide
    });
    const matFlora = makeMat('mat_spire_flora', 'organic_skin', {
        color: pal.flora, roughness: 0.44, metalness: 0.04, microKind: 'leather'
    });
    const matCore = makeMat('mat_spire_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xenon_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_basalt) matByName.mat_spire_basalt.color.set(p.basalt);
        if (matByName.mat_spire_soil) matByName.mat_spire_soil.color.set(p.soil);
        if (matByName.mat_spire_alloy) matByName.mat_spire_alloy.color.set(p.alloy);
        if (matByName.mat_spire_flora) matByName.mat_spire_flora.color.set(p.flora);
        if (matByName.mat_spire_prism_glass) matByName.mat_spire_prism_glass.color.set(p.prism);
        if (matByName.mat_spire_crystal) {
            matByName.mat_spire_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_spire_crystal, g, 0.03);
            setNightEmissive(matByName.mat_spire_crystal, g, 0.14);
        }
        if (matByName.mat_spire_core) {
            matByName.mat_spire_core.color.set(g);
            setDayEmissive(matByName.mat_spire_core, g, 0.36);
            setNightEmissive(matByName.mat_spire_core, g, 1.65);
        }
    });

    // 1. Stepped Hex-Octagonal Diorama Plinth & Porous Basalt Mound
    const plinthPts = [];
    const collarPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rVar = 1 + (i % 2 === 0 ? 0.04 : -0.03);
        plinthPts.push([Math.cos(a) * L.rPlinth * rVar, Math.sin(a) * L.rPlinth * rVar]);
        collarPts.push([Math.cos(a) * L.rCollar * rVar, Math.sin(a) * L.rCollar * rVar]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.045 * S, { axis: 'y', cornerRadius: 0.18 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('spire_plinth_base', plinthGeo, matSoil));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, L.collarH, 0.038 * S, { axis: 'y', cornerRadius: 0.16 * S, bevelSegments: 2 }));
    const collarMesh = markNamedPart(makeMesh('spire_plinth_collar', collarGeo, matBasalt));
    collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.015 * S, 0);
    animGroup.add(collarMesh);

    const terraceY = L.plinthH + L.collarH - 0.015 * S;

    const rockMoundGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.44 * S, 0], r: [0.98 * S, 0.56 * S, 0.94 * S] },
        { op: 'add', pos: [-0.62 * S, 0.34 * S, -0.34 * S], r: [0.58 * S, 0.42 * S, 0.56 * S] },
        { op: 'add', pos: [0.56 * S, 0.30 * S, -0.46 * S], r: [0.54 * S, 0.38 * S, 0.52 * S] },
        { op: 'add', pos: [-0.42 * S, 0.28 * S, 0.58 * S], r: [0.50 * S, 0.34 * S, 0.48 * S] },
        { op: 'add', pos: [0.48 * S, 0.26 * S, 0.44 * S], r: [0.46 * S, 0.32 * S, 0.44 * S] },
        { op: 'sub', pos: [0.18 * S, 0.86 * S, 0.56 * S], r: 0.32 * S },
        { op: 'sub', pos: [-0.68 * S, 0.72 * S, 0.12 * S], r: 0.28 * S }
    ], { resolution: 18, blend: 0.22 * S, noiseAmp: 0.025 * S, seed: 41 })), 0.10);
    const rockMound = markNamedPart(makeMesh('spire_basalt_mound', rockMoundGeo, matBasalt));
    rockMound.position.set(0, L.plinthH + 0.04 * S, 0);
    animGroup.add(rockMound);

    // 2. Hero Central Faceted Crystal Spire & Twin Shoulder Spire
    const buildCrystalProfile = (h, rBot, rBelly, rNeck) => [
        [0, 0],
        [rBot, 0],
        [rBelly, h * 0.24],
        [rBelly * 0.86, h * 0.58],
        [rNeck, h * 0.84],
        [0, h]
    ];

    const evalSpireRadiusAtY = (y) => {
        const u = Math.max(0, Math.min(1, y / L.spireH));
        if (u <= 0.24) return L.rSpireBase + (L.rSpireMid * 1.12 - L.rSpireBase) * (u / 0.24);
        if (u <= 0.58) return L.rSpireMid * 1.12 + (L.rSpireMid * 0.94 - L.rSpireMid * 1.12) * ((u - 0.24) / 0.34);
        if (u <= 0.84) return L.rSpireMid * 0.94 + (L.rSpireNeck - L.rSpireMid * 0.94) * ((u - 0.58) / 0.26);
        return L.rSpireNeck * (1 - (u - 0.84) / 0.16);
    };

    const mainSpireGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeLatheProfile(buildCrystalProfile(L.spireH, L.rSpireBase, L.rSpireMid * 1.12, L.rSpireNeck), 6)),
        0.16
    );
    const mainSpire = markNamedPart(makeMesh('spire_main_crystal', mainSpireGeo, matCrystal));
    mainSpire.position.set(0, L.plinthH * 0.55, 0);
    mainSpire.rotation.set(0.032, 0.22, -0.048);
    animGroup.add(mainSpire);

    const twinH = L.spireH * 0.66;
    const twinGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeLatheProfile(buildCrystalProfile(twinH, 0.44 * S, 0.38 * S, 0.19 * S), 6)),
        0.15
    );
    const twinSpire = markNamedPart(makeMesh('spire_twin_shoulder', twinGeo, matCrystal));
    twinSpire.position.set(-0.56 * S, L.plinthH * 0.65, -0.34 * S);
    twinSpire.rotation.set(-0.16, 0.85, 0.22);
    animGroup.add(twinSpire);

    // 3. Xeno-Alloy Containment Collar, Curved Prongs & Conformed Helical Ribbon
    const collarRingPts = [];
    const rBand = evalSpireRadiusAtY(L.collarBandY) + 0.08 * S;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        collarRingPts.push([Math.cos(a) * rBand, 0, Math.sin(a) * rBand]);
    }
    const alloyBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(collarRingPts, 0.095 * S, 24, 8, { profile: 'd_trim', closed: true, aspect: 1.4, normalHint: [0, 1, 0] }));
    const alloyBand = markNamedPart(makeMesh('spire_alloy_collar', alloyBandGeo, matAlloy));
    alloyBand.position.set(-L.collarBandY * 0.048, L.plinthH * 0.55 + L.collarBandY, L.collarBandY * 0.032);
    alloyBand.rotation.set(0.032, 0.22, -0.048);
    animGroup.add(alloyBand);

    for (let p = 0; p < 3; p++) {
        const ang = (p / 3) * Math.PI * 2 + 0.35;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rIn = rBand - 0.03 * S;
        const rMidOut = rBand + 0.26 * S;
        const rTipOut = rBand + 0.14 * S;
        const prongPts = [
            [c * rIn, -0.08 * S, s * rIn],
            [c * rMidOut, 0.42 * S, s * rMidOut],
            [c * rTipOut, 1.18 * S, s * rTipOut]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.085 * S, 0.068 * S, 0.034 * S], 12, 6, { profile: 'rect' }));
        const prongMesh = makeMesh(`spire_containment_prong_${p + 1}`, prongGeo, matAlloy);
        prongMesh.position.copy(alloyBand.position);
        prongMesh.rotation.copy(alloyBand.rotation);
        animGroup.add(prongMesh);

        const pipGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
        const pip = makeMesh(`spire_prong_pip_${p + 1}`, pipGeo, matCore, false);
        pip.position.set(
            alloyBand.position.x + c * rTipOut,
            alloyBand.position.y + 1.18 * S,
            alloyBand.position.z + s * rTipOut
        );
        animGroup.add(pip);
    }

    const ribbonGeo = wrapRibbonOnSurface(
        (y) => evalSpireRadiusAtY(y),
        L.spireH * 0.16,
        L.spireH * 0.78,
        { turns: 1.65, samples: 44, thickness: 0.048 * S, width: 0.11 * S, embed: 0.015 * S, startDeg: 25, profile: 'strap' }
    );
    const ribbonMesh = markNamedPart(makeMesh('spire_helical_conduit', ribbonGeo, matAlloy));
    ribbonMesh.position.copy(mainSpire.position);
    ribbonMesh.rotation.copy(mainSpire.rotation);
    animGroup.add(ribbonMesh);

    // 4. Front-Right Alien Rune Monolith & Back-Left Xeno Conduit Pylon (Hero Asymmetry)
    const steleX = 1.02 * S;
    const steleZ = 0.88 * S;
    const steleH = 1.48 * S;
    const steleW = 0.68 * S;
    const steleD = 0.34 * S;
    const steleMesh = markNamedPart(makeMesh('spire_rune_stele', bakeConvexEdgeHighlight(makeRoundedBox(steleW, steleH, steleD, 0.05 * S, 2, 2.4, 0.88)), matBasalt));
    steleMesh.position.set(steleX, terraceY + steleH * 0.45, steleZ);
    steleMesh.rotation.set(0, -0.32, 0.04);
    animGroup.add(steleMesh);

    const runePanel = markNamedPart(makeMesh('spire_rune_recess', makeRecessedPanel(0.46 * S, 0.72 * S, 0.12 * S, 0.05 * S, 0.055 * S, 0.014 * S), matAlloy));
    runePanel.position.set(0, 0.08 * S, steleD * 0.5 + 0.02 * S);
    steleMesh.add(runePanel);

    const glyphDecalMat = makeCanvasDecal('mat_spire_glyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#1B2230', primaryColor: glowHex, accentColor: pal.alloy });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('XENO-07', w * 0.5, h * 0.86, w * 0.72);
    }, {
        width: 512, height: 512, roughness: 0.26, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('spire_rune_plaque', runePanel, glyphDecalMat, [0.34 * S, 0.54 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: steleMesh
    });

    const pylonX = -1.04 * S;
    const pylonZ = -0.94 * S;
    const pylonH = 1.95 * S;
    const backPylon = markNamedPart(makeMesh('spire_back_pylon', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, pylonH, 0.42 * S, 0.05 * S, 2, 2.4, 0.78)), matAlloy));
    backPylon.position.set(pylonX, terraceY + pylonH * 0.46, pylonZ);
    backPylon.rotation.set(-0.08, 0.42, 0.10);
    animGroup.add(backPylon);

    const pylonCapGeo = makeFaceted(makeLatheProfile([[0, 0], [0.18 * S, 0.08 * S], [0.14 * S, 0.28 * S], [0, 0.42 * S]], 6));
    const pylonCap = makeMesh('spire_back_pylon_core', pylonCapGeo, matCore, false);
    pylonCap.position.set(0, pylonH * 0.48, 0);
    backPylon.add(pylonCap);

    const conduitPts = [
        [pylonX + 0.08 * S, terraceY + pylonH * 0.74, pylonZ + 0.08 * S],
        [pylonX * 0.55, terraceY + pylonH * 1.18, pylonZ * 0.55],
        [alloyBand.position.x - rBand * 0.65, alloyBand.position.y - 0.12 * S, alloyBand.position.z - rBand * 0.58]
    ];
    const conduitMesh = makeMesh('spire_back_conduit', makeTaperedTube(conduitPts, [0.055 * S, 0.044 * S, 0.052 * S], 14, 6), matAlloy);
    animGroup.add(conduitMesh);

    const rearBadgeMat = makeCanvasDecal('mat_spire_rear_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#222838', primaryColor: pal.alloy, accentColor: glowHex });
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('spire_back_pylon_badge', backPylon, rearBadgeMat, [0.24 * S, 0.36 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: backPylon
    });

    // 5. Surrounding Faceted Crystal Shards & Bioluminescent Spore Pods (Non-Overlapping Angles)
    const shardAngles = [
        0.18, 1.38, 2.12, 3.05, 4.35, 5.18, 5.78,
        0.92, 2.58, 3.88, 4.82
    ];
    for (let i = 0; i < L.shardCount; i++) {
        const ang = shardAngles[i % shardAngles.length] + (rand() - 0.5) * 0.12;
        const rad = (0.76 + (i % 3) * 0.24) * S;
        const sx = Math.cos(ang) * rad;
        const sz = Math.sin(ang) * rad;
        const sh = (1.15 + (i % 4) * 0.36 + rand() * 0.22) * S;
        const rShard = (0.19 + (i % 3) * 0.055) * S;
        const shardGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeLatheProfile(buildCrystalProfile(sh, rShard, rShard * 1.06, rShard * 0.42), 6)),
            0.14
        );
        const shard = makeMesh(`spire_shard_${i + 1}`, shardGeo, matCrystal);
        shard.position.set(sx, terraceY - 0.14 * S, sz);
        const lean = 0.18 + (i % 3) * 0.11;
        shard.rotation.set(Math.sin(ang) * lean, ang + rand() * 0.6, -Math.cos(ang) * lean);
        animGroup.add(shard);
    }

    const sporeAngles = [0.55, 1.82, 3.45, 4.65, 5.45, 2.82];
    for (let j = 0; j < L.sporeCount; j++) {
        const ang = sporeAngles[j % sporeAngles.length];
        const rad = (1.18 + (j % 2) * 0.24) * S;
        const fx = Math.cos(ang) * rad;
        const fz = Math.sin(ang) * rad;
        const stemH = (0.42 + (j % 3) * 0.14) * S;
        const stemPts = [
            [0, -0.06 * S, 0],
            [Math.cos(ang) * 0.06 * S, stemH * 0.55, Math.sin(ang) * 0.06 * S],
            [Math.cos(ang) * 0.12 * S, stemH, Math.sin(ang) * 0.12 * S]
        ];
        const stem = makeMesh(`spire_spore_stem_${j + 1}`, makeTaperedTube(stemPts, [0.068 * S, 0.052 * S, 0.042 * S], 8, 6), matFlora);
        stem.position.set(fx, terraceY - 0.02 * S, fz);
        animGroup.add(stem);

        const capGeo = makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.25, seed: 20 + j });
        const cap = makeMesh(`spire_spore_cap_${j + 1}`, capGeo, matFlora);
        cap.position.set(fx + Math.cos(ang) * 0.12 * S, terraceY + stemH, fz + Math.sin(ang) * 0.12 * S);
        animGroup.add(cap);

        const bulbGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
        const bulb = makeMesh(`spire_spore_glow_${j + 1}`, bulbGeo, matCore, false);
        bulb.position.set(cap.position.x, cap.position.y + 0.08 * S, cap.position.z);
        animGroup.add(bulb);
    }

    // Accent basalt boulders around outer plinth rim (strictly clamped inside rPlinth)
    for (const [bi, bx, bz, rRock] of [
        [1, -1.28 * S, 0.72 * S, 0.26 * S],
        [2, 1.32 * S, -0.68 * S, 0.24 * S]
    ]) {
        const rockGeo = makeFaceted(makeSmoothBlob(rRock, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.05, seed: 70 + bi }));
        const rock = makeMesh(`spire_rim_boulder_${bi}`, rockGeo, matBasalt);
        rock.position.set(bx, L.plinthH + rRock * 0.34, bz);
        animGroup.add(rock);
    }

    // 6. Articulated Energy Core (`core_pivot`) & Optional Orbiting Halo (`ring_outer_pivot`)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.8 }
    }));

    const coreGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.45],
        [L.rCore * 0.92, 0],
        [0, L.rCore * 1.45]
    ], 6));
    const coreMesh = markNamedPart(makeMesh('spire_energy_core', coreGeo, matCore, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);

    const shroudGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.78],
        [L.rCore * 1.24, 0],
        [0, L.rCore * 1.78]
    ], 6));
    const shroudMesh = makeMesh('spire_core_prism_shroud', shroudGeo, matPrismGlass, false);
    shroudMesh.userData.allowFloat = true;
    corePivot.add(shroudMesh);

    if (L.hasOrbitingHalo) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.haloY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.55 }
        }));
        const haloOffset = makeOffsetGroup(ringPivot, 'halo_tilt_offset', { rot: [0.16, 0, -0.14] });

        for (let seg = 0; seg < 3; seg++) {
            const a0 = (seg / 3) * Math.PI * 2 + 0.18;
            const a1 = a0 + (Math.PI * 2) / 3 - 0.36;
            const arcPts = [];
            for (let k = 0; k <= 8; k++) {
                const a = a0 + (k / 8) * (a1 - a0);
                arcPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
            }
            const arcGeo = bakeConvexEdgeHighlight(makeTaperedTube(arcPts, 0.068 * S, 12, 6, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] }));
            const arcMesh = makeMesh(`spire_halo_arc_${seg + 1}`, arcGeo, matAlloy);
            arcMesh.userData.allowFloat = true;
            haloOffset.add(arcMesh);

            const midA = (a0 + a1) * 0.5;
            const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.26 * S],
                [0.13 * S, 0],
                [0, 0.28 * S]
            ], 6)), 0.14);
            const stone = makeMesh(`spire_halo_crystal_${seg + 1}`, stoneGeo, matCrystal);
            stone.position.set(Math.cos(midA) * (L.rHalo + 0.14 * S), 0.04 * S, Math.sin(midA) * (L.rHalo + 0.14 * S));
            stone.rotation.set(0, -midA, 0.22);
            stone.userData.allowFloat = true;
            haloOffset.add(stone);

            const nodePip = makeMesh(`spire_halo_pip_${seg + 1}`, makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matCore, false);
            nodePip.position.set(Math.cos(a0) * L.rHalo, 0, Math.sin(a0) * L.rHalo);
            nodePip.userData.allowFloat = true;
            haloOffset.add(nodePip);
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.coreY + L.rCore * 1.9, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addCollider({
        name: 'col_spire_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.collarH) * 0.5, 0],
        halfExtents: [L.rPlinth * 0.96, (L.plinthH + L.collarH) * 0.5, L.rPlinth * 0.96],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_spire_monolith',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.plinthH + L.spireH * 0.48, 0],
        radius: L.rSpireMid * 1.15,
        height: L.spireH * 0.92,
        axis: 'y',
        layer: 'architecture'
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