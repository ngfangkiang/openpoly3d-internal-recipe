// Asset: bioluminescent_crystal_spore_observatory | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'bioluminescent_crystal_spore_observatory',
    name: 'Bioluminescent Crystal Spore Observatory',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotating_observatory_dome', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['observatory', 'bioluminescent', 'crystal', 'spore', 'mushroom', 'alien', 'exoplanet', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'mycelium_magenta', 'amber_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.3 },
        domeSpan: { type: 'number', group: 'proportion', default: 2.6, min: 2.1, max: 3.2, step: 0.25 },
        hasSporeGardenAndRelay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Cyan Observatory',
            values: { colorway: 'abyssal_cyan', accentColor: '', towerHeight: 3.4, domeSpan: 2.6, hasSporeGardenAndRelay: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Outpost Dome',
            values: { colorway: 'abyssal_cyan', accentColor: '', towerHeight: 2.6, domeSpan: 2.1, hasSporeGardenAndRelay: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Mycelium Spire',
            values: { colorway: 'mycelium_magenta', accentColor: '', towerHeight: 4.4, domeSpan: 3.2, hasSporeGardenAndRelay: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Night Watch',
            values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', towerHeight: 3.7, domeSpan: 2.85, hasSporeGardenAndRelay: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Amber Spore Dome',
            values: { colorway: 'amber_spore', accentColor: '#FF9E2C', towerHeight: 3.1, domeSpan: 3.1, hasSporeGardenAndRelay: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'alien_crystal_geyser_cluster',
        'mycelium_spore_harvester_pod',
        'exoplanet_glow_fungus_grove',
        'bioluminescent_astrolabe_beacon'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, wrapRibbonOnSurface,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'mycelium_magenta', 'amber_spore'], 'abyssal_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.6, 4.4, 3.4);
    const domeSpan = clamp(options.domeSpan, 2.1, 3.2, 2.6);
    const hasSporeGardenAndRelay = options.hasSporeGardenAndRelay !== undefined ? Boolean(options.hasSporeGardenAndRelay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, domeSpan, hasSporeGardenAndRelay, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_cyan: {
            stone: '#4E5869', soil: '#394352', plaster: '#E2DFD5',
            cap: '#2A6B78', brass: '#D4A24C', iron: '#3A414A',
            glass: '#8FD3F4', glow: '#00E5FF'
        },
        mycelium_magenta: {
            stone: '#4B4659', soil: '#3A3448', plaster: '#E8DFEB',
            cap: '#683A7A', brass: '#D69B5C', iron: '#393645',
            glass: '#C9A8F5', glow: '#FF3B6B'
        },
        amber_spore: {
            stone: '#555E56', soil: '#3F4840', plaster: '#E8DEC8',
            cap: '#366E55', brass: '#CC9746', iron: '#3C423E',
            glass: '#B8E0C8', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDomeVal = domeSpan * 0.5 * S;
    const rTowerTopVal = Math.max(1.05 * S, rDomeVal * 0.94);
    const rTowerBotVal = rTowerTopVal * 1.18;
    const rPlinthVal = rTowerBotVal + 1.05 * S;
    const plinthHVal = 0.34 * S;
    const towerHVal = towerHeight * S;
    const deckYVal = plinthHVal + towerHVal - 0.14 * S;
    const yawPivotYVal = deckYVal + 0.34 * S;

    const L = strictLayout({
        S,
        rPlinth: rPlinthVal,
        plinthH: plinthHVal,
        rSoilMound: rPlinthVal - 0.18 * S,
        soilH: 0.14 * S,
        rTowerBot: rTowerBotVal,
        rTowerTop: rTowerTopVal,
        towerH: towerHVal,
        towerBaseY: plinthHVal + 0.06 * S,
        galleryY: deckYVal,
        rGallery: rTowerTopVal + 0.42 * S,
        yawPivotY: yawPivotYVal,
        rDome: rDomeVal,
        rSlew: rDomeVal * 0.96,
        barrelLen: rDomeVal * 1.52,
        rBarrel: 0.24 * S,
        lensLen: 0.34 * S,
        rAstroRing: rDomeVal * 1.24,
        hasSporeGardenAndRelay: hasSporeGardenAndRelay ? 1 : 0
    });

    const matStone = makeMat('mat_obs_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_obs_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matPlaster = makeMat('mat_obs_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matCap = makeMat('mat_obs_cap', 'secondary_trim', {
        color: pal.cap, roughness: 0.44, metalness: 0.06, aoMode: 'cool'
    });
    const matBrass = makeMat('mat_obs_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_obs_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_obs_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matCrystal = makeMat('mat_obs_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSporeGlow = makeMat('mat_obs_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });

    registerMaterialEffect(matCrystal, { pulseHz: 0.55, pulseAmpRange: [0.84, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obs_stone) matByName.mat_obs_stone.color.set(p.stone);
        if (matByName.mat_obs_soil) matByName.mat_obs_soil.color.set(p.soil);
        if (matByName.mat_obs_plaster) matByName.mat_obs_plaster.color.set(p.plaster);
        if (matByName.mat_obs_cap) matByName.mat_obs_cap.color.set(p.cap);
        if (matByName.mat_obs_brass) matByName.mat_obs_brass.color.set(p.brass);
        if (matByName.mat_obs_glass) matByName.mat_obs_glass.color.set(p.glass);
        if (matByName.mat_obs_crystal) {
            matByName.mat_obs_crystal.color.set(g);
            setDayEmissive(matByName.mat_obs_crystal, g, 0.34);
            setNightEmissive(matByName.mat_obs_crystal, g, 1.55);
        }
        if (matByName.mat_obs_spore_glow) {
            matByName.mat_obs_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_obs_spore_glow, g, 0.24);
            setNightEmissive(matByName.mat_obs_spore_glow, g, 1.38);
        }
    });

    // 1. Stepped Miniature Diorama Plinth & Soil Mound (zero Z-fighting, bottom >= 0)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth + 0.06 * S, L.plinthH * 0.35],
        [L.rPlinth - 0.04 * S, L.plinthH * 0.88],
        [L.rPlinth - 0.14 * S, L.plinthH],
        [0, L.plinthH]
    ], 16, null, 28);
    const plinthMesh = markNamedPart(makeMesh('obs_plinth_base', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const soilGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rSoilMound, L.plinthH - 0.02 * S],
        [L.rSoilMound - 0.06 * S, L.plinthH + L.soilH * 0.72],
        [L.rSoilMound - 0.20 * S, L.plinthH + L.soilH],
        [0, L.plinthH + L.soilH]
    ], 16, null, 34);
    const soilMesh = makeMesh('obs_plinth_soil', soilGeo, matSoil);
    animGroup.add(soilMesh);

    // 2. Tapered Mycelium-Stone Tower Drum + Stone Dado + 6 Buttresses
    const evalTowerRadius = (y) => {
        const t = clamp((y - L.towerBaseY) / L.towerH, 0, 1, 0);
        return L.rTowerBot + (L.rTowerTop - L.rTowerBot) * t - Math.sin(t * Math.PI) * 0.06 * S;
    };

    const drumPts = [[0, L.towerBaseY]];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const y = L.towerBaseY + t * L.towerH;
        drumPts.push([evalTowerRadius(y), y]);
    }
    drumPts.push([0, L.towerBaseY + L.towerH]);
    const towerDrum = markNamedPart(makeMesh('obs_tower_drum', makeLatheProfile(drumPts, 20, null, 32), matPlaster));
    animGroup.add(towerDrum);

    const dadoH = 0.62 * S;
    const dadoGeo = makeLatheProfile([
        [0, L.towerBaseY - 0.02 * S],
        [L.rTowerBot + 0.10 * S, L.towerBaseY - 0.02 * S],
        [L.rTowerBot + 0.08 * S, L.towerBaseY + dadoH * 0.85],
        [L.rTowerBot - 0.02 * S, L.towerBaseY + dadoH],
        [0, L.towerBaseY + dadoH]
    ], 16, null, 28);
    animGroup.add(makeMesh('obs_tower_dado', dadoGeo, matStone));

    const buttressH = L.towerH * 0.72;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, buttressH, 0.36 * S, 0.04 * S, 2, 2.4, 0.72));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const rMid = evalTowerRadius(L.towerBaseY + buttressH * 0.48);
        const b = makeMesh(`obs_buttress_${i + 1}`, buttressGeo, matStone);
        b.position.set(Math.sin(ang) * (rMid + 0.04 * S), L.towerBaseY + buttressH * 0.5, Math.cos(ang) * (rMid + 0.04 * S));
        b.rotation.y = ang;
        animGroup.add(b);
    }
    buttressGeo.dispose();

    // Helical Bioluminescent Conduit Ribbon hugging tapered drum
    const helixGeo = wrapRibbonOnSurface(evalTowerRadius, L.towerBaseY + dadoH * 0.9, L.galleryY - 0.18 * S, {
        turns: 1.35, samples: 40, thickness: 0.065 * S, width: 0.11 * S, embed: 0.02 * S, startDeg: 38, profile: 'strap'
    });
    animGroup.add(makeMesh('obs_helical_conduit', helixGeo, matBrass));

    // 3. Recessed Front Portal Vestibule (+Z, strictly proud of tapered drum) + Filigree Lintel Decal
    const entryBaseY = L.plinthH + L.soilH - 0.02 * S;
    const entryH = 1.62 * S;
    const entryW = 1.12 * S;
    const entryD = 0.34 * S;
    const rAtEntryBot = evalTowerRadius(entryBaseY);
    const entryZ = rAtEntryBot + entryD * 0.5 - 0.08 * S;

    const entryFrame = markNamedPart(makeMesh(
        'obs_entry_vestibule',
        makeRecessedPanel(entryW, entryH, entryD, 0.14 * S, 0.22 * S, 0.03 * S),
        matStone
    ));
    entryFrame.position.set(0, entryBaseY + entryH * 0.5, entryZ);
    animGroup.add(entryFrame);

    const doorPanel = makeMesh('obs_entry_door', makeRoundedBox(entryW - 0.30 * S, entryH - 0.28 * S, 0.07 * S, 0.02 * S, 2, 2.5), matCap);
    doorPanel.position.set(0, entryBaseY + entryH * 0.48, entryZ - 0.04 * S);
    animGroup.add(doorPanel);

    const doorCore = makeMesh('obs_entry_door_glyph', makeRoundedBox(0.20 * S, 0.58 * S, 0.04 * S, 0.015 * S, 1, 2.5), matSporeGlow, false);
    doorCore.position.set(0, entryBaseY + entryH * 0.52, entryZ + 0.01 * S);
    animGroup.add(doorCore);

    const porchCanopy = makeMesh('obs_entry_canopy', makeRoundedBox(entryW + 0.34 * S, 0.14 * S, 0.62 * S, 0.04 * S, 2, 2.4), matCap);
    porchCanopy.position.set(0, entryBaseY + entryH + 0.08 * S, entryZ + 0.14 * S);
    porchCanopy.rotation.x = 0.20;
    animGroup.add(porchCanopy);

    const stepSlab = makeMesh('obs_entry_step', makeRoundedBox(entryW + 0.26 * S, 0.14 * S, 0.54 * S, 0.03 * S, 2, 2.5), matStone);
    stepSlab.position.set(0, L.plinthH + 0.07 * S, entryZ + 0.30 * S);
    animGroup.add(stepSlab);

    for (const sgn of [-1, 1]) {
        const lx = sgn * (entryW * 0.5 + 0.10 * S);
        const ly = entryBaseY + entryH * 0.72;
        makeStrutBetween(`entry_sconce_arm_${sgn > 0 ? 'l' : 'r'}`, [lx, ly, entryZ - 0.02 * S], [lx, ly, entryZ + 0.24 * S], 0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const bulb = makeMesh(`entry_sconce_bulb_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.25 }), matSporeGlow, false);
        bulb.position.set(lx, ly - 0.10 * S, entryZ + 0.24 * S);
        animGroup.add(bulb);
    }

    const filigreeMat = makeCanvasDecal('mat_obs_lintel_filigree', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.stone, primaryColor: pal.brass, accentColor: glowHex });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.26 });
    mountSurfaceDecal('obs_lintel_crest', entryFrame, filigreeMat, [0.44 * S, 0.28 * S], {
        face: '+z', offsetUV: [0, entryH * 0.5 - 0.08 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. Side & Rear Porthole Windows + Rear Conduit Manifold (back_34 detail)
    const portY = L.towerBaseY + L.towerH * 0.62;
    const rAtPort = evalTowerRadius(portY);
    const portBezelGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.30 * S, 0.08 * S], [0.24 * S, 0.14 * S], [0, 0.14 * S]
    ], 14, null, 28);
    const portGlassGeo = makeLatheProfile([
        [0, 0.10 * S], [0.21 * S, 0.10 * S], [0.19 * S, 0.16 * S], [0, 0.17 * S]
    ], 12, null, 30);

    for (const [idx, ang] of [[1, Math.PI * 0.52], [2, -Math.PI * 0.52], [3, Math.PI]]) {
        const px = Math.sin(ang) * (rAtPort - 0.02 * S);
        const pz = Math.cos(ang) * (rAtPort - 0.02 * S);
        const bezel = makeMesh(`obs_porthole_bezel_${idx}`, portBezelGeo, matBrass);
        bezel.position.set(px, portY, pz);
        bezel.rotation.set(0, ang, 0);
        bezel.rotateX(Math.PI * 0.5);
        const glass = makeMesh(`obs_porthole_glow_${idx}`, portGlassGeo, matSporeGlow, false);
        glass.position.set(px, portY, pz);
        glass.rotation.set(0, ang, 0);
        glass.rotateX(Math.PI * 0.5);
        animGroup.add(bezel, glass);
    }
    portBezelGeo.dispose();
    portGlassGeo.dispose();

    const manifoldZ = -(L.rTowerBot + 0.24 * S);
    const manifoldY = L.plinthH + L.soilH + 0.44 * S;
    const manifoldBox = markNamedPart(makeMesh('obs_rear_manifold', makeRoundedBox(0.92 * S, 0.78 * S, 0.52 * S, 0.05 * S, 2, 2.4), matIron));
    manifoldBox.position.set(0, manifoldY, manifoldZ);
    animGroup.add(manifoldBox);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.06 * S], [0.11 * S, 0.06 * S], [0.11 * S, 0.18 * S], [0, 0.18 * S]
    ], 12, null, 28);
    for (const [sgn, tag] of [[1, 'a'], [-1, 'b']]) {
        const fx = sgn * 0.26 * S;
        const flange = makeMesh(`obs_port_flange_${tag}`, flangeGeo, matBrass);
        flange.position.set(fx, manifoldY - 0.06 * S, manifoldZ - 0.22 * S);
        flange.rotation.x = -Math.PI * 0.5;
        animGroup.add(flange);
        makeStrutBetween(`obs_manifold_pipe_${tag}`, [fx, manifoldY + 0.34 * S, manifoldZ + 0.06 * S], [fx, manifoldY + 0.92 * S, -(L.rTowerBot - 0.10 * S)], 0.055 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
    }
    flangeGeo.dispose();

    // 5. Observation Gallery Deck & Bridged Balustrade (strictly below yawPivotY)
    const deckGeo = makeLatheProfile([
        [0, L.galleryY - 0.22 * S],
        [L.rTowerTop - 0.04 * S, L.galleryY - 0.22 * S],
        [L.rGallery, L.galleryY - 0.06 * S],
        [L.rGallery + 0.04 * S, L.galleryY + 0.06 * S],
        [L.rGallery - 0.04 * S, L.galleryY + 0.10 * S],
        [0, L.galleryY + 0.10 * S]
    ], 20, null, 28);
    const galleryDeck = markNamedPart(makeMesh('obs_gallery_deck', deckGeo, matStone));
    animGroup.add(galleryDeck);

    const railY = L.galleryY + 0.32 * S;
    const rRail = L.rGallery - 0.08 * S;
    const railPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        railPts.push([Math.sin(a) * rRail, railY, Math.cos(a) * rRail]);
    }
    const railMesh = makeMesh('obs_gallery_rail', makeTaperedTube(railPts, 0.036 * S, { closed: true, tubularSeg: 32, radialSeg: 8 }), matBrass);
    animGroup.add(railMesh);

    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const bx = Math.sin(a) * rRail;
        const bz = Math.cos(a) * rRail;
        makeStrutBetween(`obs_baluster_${i + 1}`, [bx, L.galleryY + 0.06 * S, bz], [bx, railY, bz], 0.028 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    }

    // 6. Hero Asymmetric Accents: Bioluminescent Spore Garden (+X) & Relay Mast (-X, strictly below yawPivotY)
    if (hasSporeGardenAndRelay) {
        const gardenBaseY = L.plinthH + L.soilH - 0.03 * S;
        const mushSpecs = [
            { id: 'hero', x: L.rTowerBot + 0.42 * S, z: 0.36 * S, stemH: 0.68 * S, rCap: 0.38 * S, tiltZ: -0.14 },
            { id: 'mid', x: L.rTowerBot + 0.56 * S, z: -0.18 * S, stemH: 0.46 * S, rCap: 0.26 * S, tiltZ: -0.22 },
            { id: 'small', x: L.rTowerBot + 0.28 * S, z: 0.72 * S, stemH: 0.32 * S, rCap: 0.19 * S, tiltZ: 0.12 }
        ];
        for (const ms of mushSpecs) {
            const clampedR = Math.hypot(ms.x, ms.z);
            const maxR = L.rSoilMound - ms.rCap * 0.75;
            const scalePos = clampedR > maxR ? maxR / clampedR : 1;
            const mx = ms.x * scalePos;
            const mz = ms.z * scalePos;

            const stemGeo = makeLatheProfile([
                [0, 0], [ms.rCap * 0.34, 0], [ms.rCap * 0.24, ms.stemH * 0.55], [ms.rCap * 0.28, ms.stemH], [0, ms.stemH]
            ], 10, null, 36);
            const stem = makeMesh(`obs_spore_stem_${ms.id}`, stemGeo, matPlaster);
            stem.position.set(mx, gardenBaseY, mz);
            stem.rotation.z = ms.tiltZ;
            animGroup.add(stem);

            const cap = makeMesh(`obs_spore_cap_${ms.id}`, makeSmoothBlob(ms.rCap, { wSeg: 12, hSeg: 9, amp: 0.10, scaleX: 1.08, scaleY: 0.58, scaleZ: 1.05, seed: ms.stemH * 100 }), matCap);
            cap.position.set(mx - Math.sin(ms.tiltZ) * ms.stemH, gardenBaseY + Math.cos(ms.tiltZ) * ms.stemH, mz);
            cap.rotation.z = ms.tiltZ;
            animGroup.add(cap);

            const gill = makeMesh(`obs_spore_gill_${ms.id}`, makeLatheProfile([[0, 0], [ms.rCap * 0.84, 0], [ms.rCap * 0.76, 0.06 * S], [0, 0.06 * S]], 10, null, 30), matSporeGlow, false);
            gill.position.set(mx - Math.sin(ms.tiltZ) * (ms.stemH - 0.04 * S), gardenBaseY + Math.cos(ms.tiltZ) * (ms.stemH - 0.04 * S), mz);
            gill.rotation.z = ms.tiltZ;
            animGroup.add(gill);
        }

        // Faceted Bioluminescent Crystal Shards seated on plinth
        const shardSpecs = [
            { id: '1', x: L.rTowerBot + 0.36 * S, z: -0.62 * S, h: 0.66 * S, r: 0.13 * S, rx: 0.18, rz: -0.22 },
            { id: '2', x: L.rTowerBot + 0.54 * S, z: -0.50 * S, h: 0.44 * S, r: 0.095 * S, rx: -0.14, rz: -0.32 },
            { id: '3', x: -(L.rTowerBot + 0.34 * S), z: 0.56 * S, h: 0.52 * S, r: 0.11 * S, rx: 0.15, rz: 0.24 }
        ];
        for (const cs of shardSpecs) {
            const rawShard = makeLatheProfile([
                [0, 0], [cs.r * 0.92, 0], [cs.r, cs.h * 0.65], [0.001, cs.h]
            ], 6, null, 60);
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(rawShard));
            const shard = makeMesh(`obs_crystal_shard_${cs.id}`, shardGeo, matCrystal);
            shard.position.set(cs.x, gardenBaseY, cs.z);
            shard.rotation.set(cs.rx, rand() * Math.PI, cs.rz);
            animGroup.add(shard);
        }

        // Asymmetric Spore-Relay Mast (-X side, strictly below yawPivotY - 0.18 * S)
        const mastX = -(L.rTowerBot + 0.42 * S);
        const mastZ = -0.15 * S;
        const mastTopY = Math.min(L.galleryY - 0.10 * S, L.yawPivotY - 0.42 * S);
        const mastPedestal = makeMesh('obs_relay_pedestal', makeRoundedBox(0.38 * S, 0.34 * S, 0.38 * S, 0.04 * S, 2, 2.5), matStone);
        mastPedestal.position.set(mastX, gardenBaseY + 0.17 * S, mastZ);
        animGroup.add(mastPedestal);

        makeStrutBetween('obs_relay_mast', [mastX, gardenBaseY + 0.28 * S, mastZ], [mastX, mastTopY, mastZ], [0.055 * S, 0.038 * S], matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('obs_relay_brace', [mastX, mastTopY - 0.45 * S, mastZ], [-(evalTowerRadius(mastTopY - 0.45 * S) - 0.06 * S), mastTopY - 0.45 * S, mastZ], 0.032 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('obs_relay_arm', [mastX, mastTopY - 0.04 * S, mastZ], [mastX - 0.34 * S, mastTopY + 0.04 * S, mastZ + 0.14 * S], 0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('obs_relay_chain', [mastX - 0.32 * S, mastTopY + 0.04 * S, mastZ + 0.14 * S], [mastX - 0.32 * S, mastTopY - 0.22 * S, mastZ + 0.14 * S], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const vial = makeMesh('obs_relay_lantern', makeLatheProfile([[0, 0], [0.09 * S, 0.04 * S], [0.10 * S, 0.16 * S], [0.05 * S, 0.24 * S], [0, 0.24 * S]], 10, null, 30), matCrystal, false);
        vial.position.set(mastX - 0.32 * S, mastTopY - 0.44 * S, mastZ + 0.14 * S);
        animGroup.add(vial);
    }

    // 7. Articulated Rotary Observatory Dome (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    // Toothed Brass Slew Gear Ring
    const cogPts = makeCogPoints(22, L.rSlew + 0.08 * S, L.rSlew - 0.04 * S, 0.48);
    const slewGear = makeMesh('obs_slew_gear', makeBeveledExtrude(cogPts, 0.18 * S, 0.02 * S, { axis: 'y', cornerRadius: 0.01 * S }), matBrass);
    slewGear.position.set(0, -0.10 * S, 0);
    turretYaw.add(slewGear);

    const domeCollar = makeMesh('obs_dome_collar', makeLatheProfile([
        [0, -0.02 * S], [L.rDome + 0.06 * S, -0.02 * S], [L.rDome + 0.08 * S, 0.14 * S], [L.rDome - 0.04 * S, 0.20 * S], [0, 0.20 * S]
    ], 20, null, 28), matIron);
    turretYaw.add(domeCollar);

    // Split Bioluminescent Dome Shells (flanking the central +Z telescope slit)
    const domeProfile = [[0, 0.14 * S]];
    for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI * 0.5;
        domeProfile.push([Math.cos(a) * L.rDome, 0.14 * S + Math.sin(a) * L.rDome * 0.94]);
    }
    const domeMain = markNamedPart(makeMesh('obs_dome_shell', makeLatheProfile(domeProfile, 20, null, 34), matCap));
    turretYaw.add(domeMain);

    // Recessed Viewing Slit Frame on front +Z of dome
    const slitFrame = makeMesh('obs_dome_slit_frame', makeRecessedPanel(0.76 * S, L.rDome * 0.96, 0.36 * S, 0.10 * S, 0.24 * S, 0.025 * S), matBrass);
    slitFrame.position.set(0, 0.14 * S + L.rDome * 0.52, L.rDome * 0.72);
    slitFrame.rotation.x = -0.42;
    turretYaw.add(slitFrame);

    // 4 Sculpted Brass Meridian Ribs over the dome
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const a = (k / 8) * Math.PI * 0.46;
            const rr = Math.cos(a) * (L.rDome + 0.035 * S);
            const ry = 0.14 * S + Math.sin(a) * L.rDome * 0.96;
            ribPts.push([Math.sin(ang) * rr, ry, Math.cos(ang) * rr]);
        }
        turretYaw.add(makeMesh(`obs_dome_rib_${i + 1}`, makeTaperedTube(ribPts, [0.055 * S, 0.036 * S], { tubularSeg: 14, radialSeg: 7, profile: 'd_trim' }), matBrass));
    }

    // Translucent Skylight Cap + Energy Core Crystal (core_pivot)
    const skylightGlass = makeMesh('obs_dome_skylight', makeLatheProfile([
        [0, 0.14 * S + L.rDome * 0.80],
        [L.rDome * 0.44, 0.14 * S + L.rDome * 0.80],
        [L.rDome * 0.36, 0.14 * S + L.rDome * 1.02],
        [0, 0.14 * S + L.rDome * 1.12]
    ], 14, null, 34), matGlass, false);
    turretYaw.add(skylightGlass);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, 0.14 * S + L.rDome * 0.84, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
    }));
    const rawCore = makeLatheProfile([[0, -0.06 * S], [0.18 * S, 0.08 * S], [0.14 * S, 0.30 * S], [0.001, 0.46 * S]], 6, null, 60);
    const coreMesh = makeMesh('obs_core_crystal', bakeConvexEdgeHighlight(makeFaceted(rawCore)), matCrystal);
    corePivot.add(coreMesh);

    // Orbiting Brass & Crystal Astrolabe Ring (ring_outer_pivot)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYaw, [0, 0.14 * S + L.rDome * 0.48, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: 6, spinAxis: 'y' }
    }));
    const ringTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_tilt_offset', { rot: [0.26, 0, 0.14] });
    const astroPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        astroPts.push([Math.sin(a) * L.rAstroRing, 0, Math.cos(a) * L.rAstroRing]);
    }
    ringTiltOffset.add(makeMesh('obs_astrolabe_ring', makeTaperedTube(astroPts, 0.042 * S, { closed: true, tubularSeg: 36, radialSeg: 8 }), matBrass));

    // Twin stanchions bridging ring back to dome collar (so astrolabe stays mechanically anchored)
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`obs_ring_strut_${sgn > 0 ? 'l' : 'r'}`, [sgn * (L.rDome * 0.86), -0.04 * S, 0], [sgn * L.rAstroRing, 0, 0], 0.026 * S, matIron, { parent: ringTiltOffset, embed: 0.03 * S });
        const nodeRaw = makeLatheProfile([[0, -0.10 * S], [0.085 * S, 0], [0.001, 0.12 * S]], 6, null, 60);
        const nodeMesh = makeMesh(`obs_ring_node_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeFaceted(nodeRaw)), matCrystal);
        nodeMesh.position.set(0, 0, sgn * L.rAstroRing);
        ringTiltOffset.add(nodeMesh);
    }

    // 8. Articulated Crystal-Lens Telescope (barrel_pitch_pivot -> recoil_pivot)
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, 0.14 * S + L.rDome * 0.46, L.rDome * 0.44], {
        role: 'barrel_pitch',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 8] }
    }));

    for (const sgn of [-1, 1]) {
        const trunnion = makeMesh(`obs_trunnion_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.34 * S, 0.28 * S, 0.02 * S, 2, 2.5), matIron);
        trunnion.position.set(sgn * (L.rBarrel + 0.07 * S), 0.14 * S + L.rDome * 0.42, L.rDome * 0.42);
        turretYaw.add(trunnion);
    }

    const barrelRestOffset = makeOffsetGroup(barrelPitch, 'barrel_rest_offset', { rot: [-0.34, 0, 0] });

    const tubeGeo = makeLatheProfile([
        [0, -0.24 * S],
        [L.rBarrel * 1.18, -0.24 * S],
        [L.rBarrel * 1.18, 0.24 * S],
        [L.rBarrel * 1.02, 0.28 * S],
        [L.rBarrel * 0.96, L.barrelLen * 0.62],
        [0, L.barrelLen * 0.62]
    ], 16, null, 28);
    const barrelTube = markNamedPart(makeMesh('obs_telescope_tube', tubeGeo, matIron));
    barrelTube.rotation.x = Math.PI * 0.5;
    barrelRestOffset.add(barrelTube);

    for (const [ci, cz] of [[1, 0.14 * S], [2, L.barrelLen * 0.48]]) {
        const clampRing = makeMesh(`obs_barrel_ring_${ci}`, makeLatheProfile([
            [0, 0], [L.rBarrel * 1.24, 0], [L.rBarrel * 1.24, 0.10 * S], [0, 0.10 * S]
        ], 16, null, 28), matBrass);
        clampRing.position.set(0, 0, cz);
        clampRing.rotation.x = Math.PI * 0.5;
        barrelRestOffset.add(clampRing);
    }

    // Side Finder Scope
    const finderY = L.rBarrel + 0.14 * S;
    const finderTube = makeMesh('obs_finder_scope', makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.078 * S, 0.52 * S], [0, 0.52 * S]
    ], 10, null, 30), matBrass);
    finderTube.position.set(0.14 * S, finderY, 0.10 * S);
    finderTube.rotation.x = Math.PI * 0.5;
    barrelRestOffset.add(finderTube);
    makeStrutBetween('obs_finder_mount_f', [0.10 * S, L.rBarrel * 0.85, 0.44 * S], [0.14 * S, finderY, 0.44 * S], 0.02 * S, matIron, { parent: barrelRestOffset, embed: 0.02 * S });
    makeStrutBetween('obs_finder_mount_b', [0.10 * S, L.rBarrel * 0.85, 0.18 * S], [0.14 * S, finderY, 0.18 * S], 0.02 * S, matIron, { parent: barrelRestOffset, embed: 0.02 * S });

    // Focusing Crystal Emitter (recoil_pivot — prismatic slide along -Z)
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelRestOffset, [0, 0, L.barrelLen * 0.60], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-0.20 * S, 0] }
    }));

    const emitterHousing = makeMesh('obs_emitter_collar', makeLatheProfile([
        [0, -0.06 * S], [L.rBarrel * 1.12, -0.06 * S], [L.rBarrel * 1.28, L.lensLen * 0.68], [L.rBarrel * 1.05, L.lensLen], [0, L.lensLen]
    ], 16, null, 28), matBrass);
    emitterHousing.rotation.x = Math.PI * 0.5;
    recoilPivot.add(emitterHousing);

    const rawLens = makeLatheProfile([[0, L.lensLen * 0.62], [L.rBarrel * 0.92, L.lensLen * 0.68], [L.rBarrel * 0.62, L.lensLen * 1.08], [0.001, L.lensLen * 1.24]], 8, null, 60);
    const lensCrystal = markNamedPart(makeMesh('obs_lens_crystal', bakeConvexEdgeHighlight(makeFaceted(rawLens)), matCrystal));
    lensCrystal.rotation.x = Math.PI * 0.5;
    recoilPivot.add(lensCrystal);

    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const px = Math.sin(a) * (L.rBarrel * 1.14);
        const py = Math.cos(a) * (L.rBarrel * 1.14);
        const petal = makeMesh(`obs_focus_petal_${i + 1}`, makeRoundedBox(0.08 * S, 0.06 * S, 0.30 * S, 0.015 * S, 1, 2.5), matBrass);
        petal.position.set(px, py, L.lensLen * 0.85);
        petal.rotation.z = -a;
        recoilPivot.add(petal);
    }

    // 9. Strongly-Bound Standard Sockets (Building + Rotary Mechanism)
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.14 * S, entryZ + 0.44 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', turretYaw, [0, 0.14 * S + L.rDome * 1.16, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.lensLen * 1.26], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [0.26 * S, manifoldY - 0.06 * S, manifoldZ - 0.40 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-0.26 * S, manifoldY - 0.06 * S, manifoldZ - 0.40 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    // 10. Analytical Physics Colliders (3 primitives)
    addAutoCollider([plinthMesh, soilMesh], { name: 'col_obs_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([towerDrum, galleryDeck], { name: 'col_obs_tower', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([domeMain, slewGear], { name: 'col_obs_dome', type: 'sphere', parentNode: turretYaw, layer: 'mechanism' });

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