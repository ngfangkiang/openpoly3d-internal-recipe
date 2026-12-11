// Asset: prism_crystal_obelisk | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted elven prism crystal obelisk with rotating energy core, astrolabe rings & rune dais.
export const meta = {
    id: 'prism_crystal_obelisk',
    name: 'Prism Crystal Obelisk',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_core', 'emissive_beacon', 'equippable_sockets'],
    sceneTags: ['obelisk', 'crystal', 'prism', 'monument', 'elven', 'arcane', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_cyan', options: ['aether_cyan', 'solar_amber', 'amethyst_void'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        obeliskHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.6, step: 0.3 },
        hasOrbitingRings: { type: 'boolean', group: 'structure', default: true },
        hasSideShards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aether Prism Obelisk',
            values: { colorway: 'aether_cyan', accentColor: '', obeliskHeight: 4.6, hasOrbitingRings: true, hasSideShards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Waystone Spire',
            values: { colorway: 'aether_cyan', accentColor: '', obeliskHeight: 3.8, hasOrbitingRings: false, hasSideShards: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Astral Monolith',
            values: { colorway: 'solar_amber', accentColor: '', obeliskHeight: 5.6, hasOrbitingRings: true, hasSideShards: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Resonance',
            values: { colorway: 'amethyst_void', accentColor: '#FF3B6B', obeliskHeight: 4.6, hasOrbitingRings: true, hasSideShards: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunstone Crown Spire',
            values: { colorway: 'solar_amber', accentColor: '#FF9E2C', obeliskHeight: 5.0, hasOrbitingRings: false, hasSideShards: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['elven_moon_fountain', 'arcane_rune_altar', 'crystal_leyline_lantern', 'ancient_forest_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_cyan', 'solar_amber', 'amethyst_void'], 'aether_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const obeliskHeight = clamp(options.obeliskHeight, 3.8, 5.6, 4.6);
    const hasOrbitingRings = options.hasOrbitingRings !== undefined ? Boolean(options.hasOrbitingRings) : true;
    const hasSideShards = options.hasSideShards !== undefined ? Boolean(options.hasSideShards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, obeliskHeight, hasOrbitingRings, hasSideShards, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aether_cyan: {
            stone: '#D6DCE4', darkStone: '#4B5566', brass: '#D4A24C',
            crystal: '#36B8E8', crystalGlass: '#8FE8FF', glow: '#00E5FF', moss: '#4C9452'
        },
        solar_amber: {
            stone: '#E6DEC8', darkStone: '#5B5044', brass: '#E0AE4E',
            crystal: '#E88B2E', crystalGlass: '#FFD27A', glow: '#FF9E2C', moss: '#649844'
        },
        amethyst_void: {
            stone: '#646A7D', darkStone: '#323648', brass: '#B8C4D4',
            crystal: '#8E48D8', crystalGlass: '#D49EFF', glow: '#FF3B6B', moss: '#3E7A64'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalH = obeliskHeight * S;
    const plinthH1 = 0.24 * S;
    const plinthH2 = 0.22 * S;
    const pedBaseY = plinthH1 + plinthH2 - 0.03 * S;
    const pedH = 0.78 * S;
    const lowerBaseY = pedBaseY + pedH - 0.04 * S;
    const lowerH = totalH * 0.24;
    const chamberH = totalH * 0.20;
    const coreY = lowerBaseY + lowerH + chamberH * 0.5;
    const upperBaseY = lowerBaseY + lowerH + chamberH;
    const upperH = Math.max(1.15 * S, totalH - upperBaseY - 0.34 * S);
    const apexBaseY = upperBaseY + upperH - 0.02 * S;
    const apexH = 0.36 * S;

    const L = strictLayout({
        S, totalH,
        rPlinth1: 1.48 * S, plinthH1,
        rPlinth2: 1.14 * S, plinthH2,
        pedBaseY, pedW: 1.18 * S, pedH,
        lowerBaseY, lowerH, rLowerBot: 0.48 * S, rLowerTop: 0.36 * S,
        chamberH, coreY, rCore: 0.24 * S, coreH: chamberH * 0.74,
        upperBaseY, upperH, rUpperBot: 0.35 * S, rUpperTop: 0.16 * S,
        apexBaseY, apexH,
        rRingOuter: 0.92 * S, rRingInner: 0.64 * S,
        hasOrbitingRings, hasSideShards
    });

    const matStone = makeMat('mat_obelisk_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_obelisk_dark_stone', 'secondary_trim', {
        color: pal.darkStone, roughness: 0.80, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_obelisk_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCrystalSolid = makeMat('mat_obelisk_crystal_solid', 'primary_surface', {
        color: pal.crystal, roughness: 0.16, metalness: 0.22,
        clearcoat: 0.75, clearcoatRoughness: 0.10, surfaceFinish: 'glossy'
    });
    const matCrystalGlass = makeMat('mat_obelisk_crystal_glass', 'glass_clear', {
        color: pal.crystalGlass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide,
        renderOrder: 2, transparentLayer: 'outer', clearcoat: 0.9, clearcoatRoughness: 0.08
    });
    const matCoreGlow = makeMat('mat_obelisk_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

    const matMoss = makeMat('mat_obelisk_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });

    const runeDecalMat = makeCanvasDecal('mat_obelisk_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.darkStone, primaryColor: pal.brass, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.32, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_stone) matByName.mat_obelisk_stone.color.set(p.stone);
        if (matByName.mat_obelisk_dark_stone) matByName.mat_obelisk_dark_stone.color.set(p.darkStone);
        if (matByName.mat_obelisk_brass) matByName.mat_obelisk_brass.color.set(p.brass);
        if (matByName.mat_obelisk_crystal_solid) matByName.mat_obelisk_crystal_solid.color.set(p.crystal);
        if (matByName.mat_obelisk_crystal_glass) matByName.mat_obelisk_crystal_glass.color.set(p.crystalGlass);
        if (matByName.mat_obelisk_moss) matByName.mat_obelisk_moss.color.set(p.moss);
        if (matByName.mat_obelisk_core_glow) {
            matByName.mat_obelisk_core_glow.color.set(g);
            setDayEmissive(matByName.mat_obelisk_core_glow, g, 0.38);
            setNightEmissive(matByName.mat_obelisk_core_glow, g, 1.55);
        }
        if (matByName.mat_obelisk_rune_decal) {
            setDayEmissive(matByName.mat_obelisk_rune_decal, g, 0.14);
            setNightEmissive(matByName.mat_obelisk_rune_decal, g, 0.85);
        }
    });

    const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinth1, 0], [L.rPlinth1 * 0.98, L.plinthH1 * 0.82],
        [L.rPlinth1 * 0.93, L.plinthH1], [0, L.plinthH1]
    ], 8)));
    const plinthBase = markNamedPart(makeMesh('obelisk_plinth_base', plinthBaseGeo, matStone));
    plinthBase.rotation.y = Math.PI / 8;
    animGroup.add(plinthBase);

    const plinthStepGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinth2, 0], [L.rPlinth2 * 0.97, L.plinthH2 * 0.84],
        [L.rPlinth2 * 0.92, L.plinthH2], [0, L.plinthH2]
    ], 8)));
    const plinthStep = markNamedPart(makeMesh('obelisk_plinth_step', plinthStepGeo, matDarkStone));
    plinthStep.position.y = L.plinthH1 - 0.02 * S;
    plinthStep.rotation.y = Math.PI / 8;
    animGroup.add(plinthStep);

    const daisRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        daisRingPts.push([Math.cos(a) * (L.rPlinth2 * 0.95), L.plinthH1 + L.plinthH2 - 0.03 * S, Math.sin(a) * (L.rPlinth2 * 0.95)]);
    }
    const daisBrassRing = markNamedPart(makeMesh('obelisk_dais_brass_ring', makeTaperedTube(daisRingPts, 0.038 * S, 24, 6, { closed: true, profile: 'd_trim' }), matBrass));
    animGroup.add(daisBrassRing);

    const pedestal = markNamedPart(makeMesh('obelisk_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.06 * S, 2, 2.4, 0.88)), matStone));
    pedestal.position.set(0, L.pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const pedCollar = makeMesh('obelisk_pedestal_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.94, 0.11 * S, L.pedW * 0.94, 0.03 * S, 2, 2.5)), matBrass);
    pedCollar.position.set(0, L.pedBaseY + L.pedH - 0.04 * S, 0);
    animGroup.add(pedCollar);

    const alcoveGeo = makeRecessedPanel(0.56 * S, 0.52 * S, 0.14 * S, 0.07 * S, 0.07 * S, 0.015 * S);
    const pedMidY = L.pedBaseY + L.pedH * 0.48;
    const pedWallZ = L.pedW * 0.5 * (1 - 0.12 * 0.48);
    for (const [sideTag, sgn, ry] of [['front', 1, 0], ['back', -1, Math.PI]]) {
        const alcove = markNamedPart(makeMesh(`obelisk_rune_alcove_${sideTag}`, alcoveGeo, matDarkStone));
        alcove.position.set(0, pedMidY, sgn * (pedWallZ + 0.055 * S));
        alcove.rotation.y = ry;
        animGroup.add(alcove);
        mountSurfaceDecal(`obelisk_rune_plaque_${sideTag}`, alcove, runeDecalMat, [0.38 * S, 0.36 * S], {
            face: sgn > 0 ? '+z' : '-z', insideRecess: true, recessDepth: 0.068 * S, surfaceOffset: 0.005 * S, parent: animGroup
        });
    }
    alcoveGeo.dispose();

    const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, L.pedH * 0.72, 0.06 * S, 0.014 * S, 1, 2.5));
    for (const [cx, cz, tag] of [
        [0.42 * S, pedWallZ + 0.01 * S, 'fl'], [-0.42 * S, pedWallZ + 0.01 * S, 'fr'],
        [0.42 * S, -(pedWallZ + 0.01 * S), 'bl'], [-0.42 * S, -(pedWallZ + 0.01 * S), 'br']
    ]) {
        const strip = makeMesh(`pedestal_conduit_${tag}`, conduitGeo, matBrass);
        strip.position.set(cx, pedMidY, cz);
        animGroup.add(strip);
    }
    conduitGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.58 * S, 0.44 * S, 0.04 * S, 2, 2.45, 0.80));
    const buttressCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.08 * S, 0.36 * S, 0.02 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.028 * S, 6, 5);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const rBut = 0.74 * S;
        const bx = Math.cos(ang) * rBut;
        const bz = Math.sin(ang) * rBut;
        const but = makeMesh(`obelisk_buttress_${i + 1}`, buttressGeo, matStone);
        but.position.set(bx, L.pedBaseY + 0.26 * S, bz);
        but.rotation.y = -ang + Math.PI * 0.5;
        const cap = makeMesh(`obelisk_buttress_cap_${i + 1}`, buttressCapGeo, matBrass);
        cap.position.set(bx, L.pedBaseY + 0.56 * S, bz);
        cap.rotation.y = -ang + Math.PI * 0.5;
        const riv = makeMesh(`obelisk_buttress_rivet_${i + 1}`, rivetGeo, matCoreGlow);
        riv.position.set(Math.cos(ang) * (rBut + 0.14 * S), L.pedBaseY + 0.44 * S, Math.sin(ang) * (rBut + 0.14 * S));
        animGroup.add(but, cap, riv);
    }
    buttressGeo.dispose(); buttressCapGeo.dispose(); rivetGeo.dispose();

    const lowerShaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rLowerBot, 0], [L.rLowerBot * 0.96, L.lowerH * 0.14],
        [L.rLowerTop, L.lowerH], [0, L.lowerH]
    ], 6)));
    const lowerShaft = markNamedPart(makeMesh('obelisk_lower_shaft', lowerShaftGeo, matCrystalSolid));
    lowerShaft.position.y = L.lowerBaseY;
    animGroup.add(lowerShaft);

    const lowerCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rLowerTop + 0.08 * S, 0], [L.rLowerTop + 0.11 * S, 0.09 * S],
        [L.rLowerTop + 0.05 * S, 0.16 * S], [0, 0.16 * S]
    ], 6)));
    const lowerCollar = markNamedPart(makeMesh('obelisk_lower_collar', lowerCollarGeo, matBrass));
    lowerCollar.position.y = L.lowerBaseY + L.lowerH - 0.10 * S;
    animGroup.add(lowerCollar);

    const upperCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rUpperBot + 0.05 * S, 0], [L.rUpperBot + 0.11 * S, 0.08 * S],
        [L.rUpperBot + 0.08 * S, 0.16 * S], [0, 0.16 * S]
    ], 6)));
    const upperCollar = markNamedPart(makeMesh('obelisk_upper_collar', upperCollarGeo, matBrass));
    upperCollar.position.y = L.upperBaseY - 0.06 * S;
    animGroup.add(upperCollar);

    const rRibMid = L.rLowerTop + 0.20 * S;
    const ribY0 = L.lowerBaseY + L.lowerH - 0.04 * S;
    const ribY1 = L.upperBaseY + 0.02 * S;
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const pBot = [ca * (L.rLowerTop + 0.04 * S), ribY0, sa * (L.rLowerTop + 0.04 * S)];
        const pMid = [ca * rRibMid, L.coreY, sa * rRibMid];
        const pTop = [ca * (L.rUpperBot + 0.04 * S), ribY1, sa * (L.rUpperBot + 0.04 * S)];
        const ribGeo = makeTaperedTube([pBot, pMid, pTop], [0.052 * S, 0.042 * S, 0.048 * S], 10, 6, { profile: 'd_trim' });
        const rib = markNamedPart(makeMesh(`obelisk_cage_rib_${i + 1}`, ribGeo, matBrass));
        animGroup.add(rib);

        const nodeGem = makeMesh(`cage_rib_gem_${i + 1}`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0))), matCoreGlow);
        nodeGem.position.set(pMid[0] + ca * 0.03 * S, pMid[1], pMid[2] + sa * 0.03 * S);
        animGroup.add(nodeGem);
    }

    const upperSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rUpperBot, 0], [L.rUpperBot * 0.92, L.upperH * 0.12],
        [L.rUpperTop, L.upperH], [0, L.upperH]
    ], 6)));
    const upperSpire = markNamedPart(makeMesh('obelisk_upper_spire', upperSpireGeo, matCrystalSolid));
    upperSpire.position.y = L.upperBaseY;
    animGroup.add(upperSpire);

    const upperBandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rUpperBot * 0.72, 0], [L.rUpperBot * 0.76, 0.07 * S],
        [L.rUpperBot * 0.68, 0.13 * S], [0, 0.13 * S]
    ], 6)));
    const upperBand = makeMesh('obelisk_spire_band', upperBandGeo, matBrass);
    upperBand.position.y = L.upperBaseY + L.upperH * 0.56;
    animGroup.add(upperBand);

    const apexCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rUpperTop + 0.05 * S, 0], [L.rUpperTop + 0.07 * S, 0.06 * S],
        [0.015 * S, L.apexH * 0.75], [0, L.apexH * 0.75]
    ], 6)));
    const apexCap = markNamedPart(makeMesh('obelisk_apex_cap', apexCapGeo, matBrass));
    apexCap.position.y = L.apexBaseY;
    animGroup.add(apexCap);

    const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.095 * S, 0.08 * S], [0.06 * S, 0.22 * S], [0, L.apexH]
    ], 6)));
    const apexGem = markNamedPart(makeMesh('obelisk_apex_gem', apexGemGeo, matCoreGlow));
    apexGem.position.y = L.apexBaseY + 0.06 * S;
    animGroup.add(apexGem);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.65 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.coreH * 0.5], [L.rCore * 0.78, -L.coreH * 0.18],
        [L.rCore, 0], [L.rCore * 0.78, L.coreH * 0.18], [0, L.coreH * 0.5]
    ], 6)));
    const coreCrystal = markNamedPart(makeMesh('prism_energy_core', coreGeo, matCoreGlow));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const shellGeo = makeFaceted(makeLatheProfile([
        [0, -L.coreH * 0.56], [L.rCore * 1.18, -L.coreH * 0.14],
        [L.rCore * 1.28, 0], [L.rCore * 1.18, L.coreH * 0.14], [0, L.coreH * 0.56]
    ], 6));
    const coreShell = markNamedPart(makeMesh('prism_crystal_shell', shellGeo, matCrystalGlass, false));
    coreShell.userData.allowFloat = true;
    corePivot.add(coreShell);

    const coreBandPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        coreBandPts.push([Math.cos(a) * (L.rCore * 1.38), 0, Math.sin(a) * (L.rCore * 1.38)]);
    }
    const coreBandGeo = makeTaperedTube(coreBandPts, 0.022 * S, 18, 6, { closed: true, profile: 'd_trim' });
    for (const [bi, rx, rz] of [[1, 0.45, 0.22], [2, -0.45, -0.22]]) {
        const band = makeMesh(`core_resonance_band_${bi}`, coreBandGeo, matBrass);
        band.rotation.set(rx, 0, rz);
        band.userData.allowFloat = true;
        corePivot.add(band);
    }
    coreBandGeo.dispose();

    if (hasOrbitingRings) {
        const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y' }
        }));
        const ringOuterOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.26, 0, -0.18] });
        const outerPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            outerPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
        }
        const outerRingMesh = markNamedPart(makeMesh('astrolabe_ring_outer', makeTaperedTube(outerPts, 0.036 * S, 32, 6, { closed: true, profile: 'd_trim' }), matBrass));
        outerRingMesh.userData.allowFloat = true;
        ringOuterOffset.add(outerRingMesh);

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const node = makeMesh(`ring_outer_prism_${i + 1}`, nodeGeo, matCoreGlow);
            node.position.set(Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter);
            node.userData.allowFloat = true;
            ringOuterOffset.add(node);
        }
        nodeGeo.dispose();

        const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -20, spinAxis: 'y' }
        }));
        const ringInnerOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_offset', { rot: [-0.32, 0, 0.24] });
        const innerPts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            innerPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
        }
        const innerRingMesh = markNamedPart(makeMesh('astrolabe_ring_inner', makeTaperedTube(innerPts, 0.026 * S, 24, 6, { closed: true, profile: 'd_trim' }), matCrystalSolid));
        innerRingMesh.userData.allowFloat = true;
        ringInnerOffset.add(innerRingMesh);

        const satGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.14 * S], [0.065 * S, 0], [0, 0.14 * S]
        ], 6)));
        for (const [si, sgn] of [[1, 1], [2, -1]]) {
            const sat = makeMesh(`orbit_shard_${si}`, satGeo, matCoreGlow);
            sat.position.set(sgn * L.rRingInner, 0, 0);
            sat.userData.allowFloat = true;
            ringInnerOffset.add(sat);
        }
        satGeo.dispose();
    }

    if (hasSideShards) {
        const shardConfigs = [
            { name: 'side_crystal_tall', x: 0.92 * S, z: 0.44 * S, r: 0.16 * S, h: 0.92 * S, rx: 0.14, rz: -0.22 },
            { name: 'side_crystal_mid', x: 1.06 * S, z: 0.18 * S, r: 0.12 * S, h: 0.62 * S, rx: -0.12, rz: -0.32 },
            { name: 'side_crystal_small', x: 0.74 * S, z: 0.62 * S, r: 0.10 * S, h: 0.48 * S, rx: 0.24, rz: -0.10 }
        ];
        for (const sc of shardConfigs) {
            const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [sc.r, 0], [sc.r * 0.88, sc.h * 0.68], [0, sc.h]
            ], 6)));
            const shard = markNamedPart(makeMesh(sc.name, sGeo, matCrystalSolid));
            shard.position.set(sc.x, L.plinthH1 - 0.03 * S, sc.z);
            shard.rotation.set(sc.rx + (rand() - 0.5) * 0.04, rand() * Math.PI, sc.rz + (rand() - 0.5) * 0.04);
            animGroup.add(shard);
        }

        const brazX = -0.88 * S, brazZ = -0.46 * S;
        const brazBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S], [0.12 * S, 0.42 * S],
            [0.24 * S, 0.54 * S], [0.18 * S, 0.58 * S], [0, 0.52 * S]
        ], 8)));
        const brazierBase = markNamedPart(makeMesh('elven_brazier_pedestal', brazBaseGeo, matStone));
        brazierBase.position.set(brazX, L.plinthH1 - 0.02 * S, brazZ);
        const brazierRim = makeMesh('elven_brazier_rim', makeRoundedBox(0.42 * S, 0.06 * S, 0.42 * S, 0.02 * S, 1, 2.5), matBrass);
        brazierRim.position.set(brazX, L.plinthH1 + 0.52 * S, brazZ);
        const brazierGem = makeMesh('elven_brazier_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.12 * S, 0))), matCoreGlow);
        brazierGem.position.set(brazX, L.plinthH1 + 0.66 * S, brazZ);
        makeStrutBetween('brazier_mount_stem', [brazX, L.plinthH1 + 0.50 * S, brazZ], [brazX, L.plinthH1 + 0.60 * S, brazZ], 0.035 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        animGroup.add(brazierBase, brazierRim, brazierGem);

        const mossGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15 });
        for (const [mi, mx, mz] of [[1, 0.86 * S, 0.54 * S], [2, -0.86 * S, 0.52 * S]]) {
            const moss = makeMesh(`plinth_moss_tuft_${mi}`, mossGeo, matMoss);
            moss.position.set(mx, L.plinthH1 + 0.05 * S, mz);
            animGroup.add(moss);
        }
        mossGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH1, L.rPlinth1 - 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.apexBaseY + L.apexH, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('turret_muzzle', corePivot, [0, 0, L.rCore * 1.45], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinthBase, plinthStep], { name: 'col_obelisk_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pedestal, lowerShaft, upperSpire, apexCap], { name: 'col_obelisk_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}