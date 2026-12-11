// Asset: arena_spawn_shrine | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Style: vinyl_chibi
// Stepped octagonal arena respawn shrine with rotating rune rings, levitating crystal core, sanctuary arch, and faction banner.

export const meta = {
    id: 'arena_spawn_shrine',
    name: 'Arena Spawn Shrine',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_mechanism', 'energy_core', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['shrine', 'arena', 'spawn', 'fountain', 'rts', 'moba', 'monument', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'celestial_azure', options: ['celestial_azure', 'crimson_valor', 'emerald_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shrineRadius: { type: 'number', group: 'proportion', default: 2.3, min: 1.9, max: 2.7, step: 0.2 },
        pillarCount: { type: 'select', group: 'structure', default: 'quad', options: ['twin', 'quad'] },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celestial Sanctuary', values: { colorway: 'celestial_azure', accentColor: '', shrineRadius: 2.3, pillarCount: 'quad', hasBraziersAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Wayshrine', values: { colorway: 'celestial_azure', accentColor: '', shrineRadius: 1.9, pillarCount: 'twin', hasBraziersAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Nexus', values: { colorway: 'crimson_valor', accentColor: '', shrineRadius: 2.7, pillarCount: 'quad', hasBraziersAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Respawn', values: { colorway: 'emerald_sanctum', accentColor: '#00E5FF', shrineRadius: 2.3, pillarCount: 'quad', hasBraziersAndBanner: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Twin-Pillar Arena Gate', values: { colorway: 'crimson_valor', accentColor: '#FF9E2C', shrineRadius: 2.5, pillarCount: 'twin', hasBraziersAndBanner: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arena_defense_turret', 'arena_healing_crystal', 'arena_victory_banner', 'arena_lane_obelisk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['celestial_azure', 'crimson_valor', 'emerald_sanctum'], 'celestial_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shrineRadius = clamp(options.shrineRadius, 1.9, 2.7, 2.3);
    const pillarCount = pick(options.pillarCount, ['twin', 'quad'], 'quad');
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shrineRadius, pillarCount, hasBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        celestial_azure: { stone: '#8B95A3', slate: '#4B5564', brass: '#D4A24C', cloth: '#2F6FD6', glow: '#00E5FF', ember: '#FF9E2C' },
        crimson_valor: { stone: '#8E8884', slate: '#4E4648', brass: '#D9A84E', cloth: '#C93B4B', glow: '#FF5E3A', ember: '#FFAE38' },
        emerald_sanctum: { stone: '#84948C', slate: '#465450', brass: '#CFA052', cloth: '#3B8C5A', glow: '#38F29C', ember: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.celestial_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: shrineRadius * S,
        plinthH1: 0.24 * S,
        rDais: (shrineRadius - 0.36) * S,
        plinthH2: 0.22 * S,
        daisTopY: 0.46 * S,
        rBasin: Math.min(1.12, shrineRadius * 0.48) * S,
        basinRimH: 0.16 * S,
        pillarH: 2.85 * S,
        pillarW: 0.46 * S,
        archSpanX: (shrineRadius - 0.72) * S,
        archZ: -(shrineRadius - 0.82) * S,
        archTopY: (0.46 + 2.85 + 0.56) * S,
        coreY: 1.98 * S,
        rOuterRing: 0.86 * S,
        rInnerRing: 0.58 * S,
        rCrystal: 0.28 * S,
        crystalH: 1.02 * S,
        hasQuad: pillarCount === 'quad' ? 1 : 0,
        hasExtras: hasBraziersAndBanner ? 1 : 0
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matSlate = makeMat('mat_shrine_slate', 'secondary_trim', {
        color: pal.slate, roughness: 0.82, metalness: 0.04, microKind: 'stone'
    });
    const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matMoss = makeMat('mat_shrine_moss', 'primary_surface', {
        color: '#56A846', roughness: 0.86, metalness: 0.02
    });
    const matCrystal = makeMat('mat_shrine_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matHalo = makeMat('mat_shrine_halo', 'glass_clear', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const matRuneGlow = makeMat('mat_shrine_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matEmber = makeMat('mat_shrine_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.18, metalness: 0.04,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.55
    });

    registerMaterialEffect(matCrystal, { pulseHz: 0.75, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.celestial_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_slate) matByName.mat_shrine_slate.color.set(p.slate);
        if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
        if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
        if (matByName.mat_shrine_crystal) {
            matByName.mat_shrine_crystal.color.set(g);
            setDayEmissive(matByName.mat_shrine_crystal, g, 0.38);
            setNightEmissive(matByName.mat_shrine_crystal, g, 1.65);
        }
        if (matByName.mat_shrine_halo) {
            matByName.mat_shrine_halo.color.set(g);
            setDayEmissive(matByName.mat_shrine_halo, g, 0.25);
            setNightEmissive(matByName.mat_shrine_halo, g, 0.95);
        }
        if (matByName.mat_shrine_rune_glow) {
            matByName.mat_shrine_rune_glow.color.set(g);
            setDayEmissive(matByName.mat_shrine_rune_glow, g, 0.28);
            setNightEmissive(matByName.mat_shrine_rune_glow, g, 1.45);
        }
        if (matByName.mat_shrine_ember) {
            matByName.mat_shrine_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_shrine_ember, p.ember, 0.35);
            setNightEmissive(matByName.mat_shrine_ember, p.ember, 1.55);
        }
    });

    const makeOctagonPts = (radius) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH1, 0.03 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('shrine_plinth_base', plinthGeo, matSlate));
    plinthMesh.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthMesh);

    const daisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDais), L.plinthH2 + 0.02 * S, 0.028 * S, { axis: 'y', cornerRadius: 0.07 * S, bevelSegments: 2 }));
    const daisMesh = markNamedPart(makeMesh('shrine_dais_tier', daisGeo, matStone));
    daisMesh.position.set(0, L.plinthH1 - 0.01 * S + (L.plinthH2 + 0.02 * S) * 0.5, 0);
    animGroup.add(daisMesh);

    const stepDefs = [
        [1.56 * S, 0.14 * S, 0.36 * S, 0.07 * S, L.rDais * 0.92 + 0.22 * S],
        [1.36 * S, 0.16 * S, 0.34 * S, 0.22 * S, L.rDais * 0.92 + 0.02 * S],
        [1.18 * S, 0.14 * S, 0.30 * S, 0.37 * S, L.rDais * 0.92 - 0.16 * S]
    ];
    for (const [si, [sw, sh, sd, sy, sz]] of stepDefs.entries()) {
        const stepMesh = makeMesh(`shrine_front_step_${si + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(sw, sh, sd, 0.025 * S, 2, 2.5)), matStone);
        stepMesh.position.set(0, sy, Math.min(sz, L.rPlinth * 0.88 - sd * 0.5));
        animGroup.add(stepMesh);
    }

    const basinRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBasin, 0],
        [L.rBasin + 0.04 * S, L.basinRimH * 0.55],
        [L.rBasin - 0.04 * S, L.basinRimH],
        [L.rBasin * 0.80, L.basinRimH],
        [L.rBasin * 0.78, L.basinRimH * 0.36],
        [0, L.basinRimH * 0.36]
    ], 16));
    const basinRim = markNamedPart(makeMesh('shrine_fountain_rim', basinRimGeo, matSlate));
    basinRim.position.set(0, L.daisTopY - 0.02 * S, 0);
    animGroup.add(basinRim);

    const basinPadGeo = makeLatheProfile([
        [0, 0],
        [L.rBasin * 0.80, 0],
        [L.rBasin * 0.79, 0.055 * S],
        [0, 0.055 * S]
    ], 16);
    const basinPad = markNamedPart(makeMesh('shrine_sigil_pad', basinPadGeo, matSlate));
    basinPad.position.set(0, L.daisTopY + 0.02 * S, 0);
    animGroup.add(basinPad);

    const sigilMat = makeCanvasDecal('mat_shrine_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
        ctx2d.fillStyle = '#1E2733';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.024;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.90, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.016;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.70, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.strokeStyle = i % 2 === 0 ? glowHex : pal.brass;
            ctx2d.lineWidth = w * 0.014;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rMax * 0.28, cy + Math.sin(a) * rMax * 0.28);
            ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.88, cy + Math.sin(a) * rMax * 0.88);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const sigilDiam = L.rBasin * 1.40;
    mountSurfaceDecal('shrine_floor_sigil', basinPad, sigilMat, [sigilDiam, sigilDiam], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const inlayLen = Math.max(0.32 * S, (L.rDais - L.rBasin - 0.16 * S));
    const inlayGeo = makeRoundedBox(0.11 * S, 0.028 * S, inlayLen, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const rMid = L.rBasin + 0.06 * S + inlayLen * 0.5;
        const bar = makeMesh(`shrine_floor_inlay_${i + 1}`, inlayGeo, matBrass);
        bar.position.set(Math.sin(ang) * rMid, L.daisTopY + 0.012 * S, Math.cos(ang) * rMid);
        bar.rotation.y = ang;
        animGroup.add(bar);
    }
    inlayGeo.dispose();

    const pillarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 1.34, 0.28 * S, L.pillarW * 1.34, 0.04 * S, 2, 2.5));
    const pillarShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarW, 0.05 * S, 2, 2.45, 0.86));
    const pillarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 1.24, 0.24 * S, L.pillarW * 1.24, 0.04 * S, 2, 2.5));
    const pillarCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 1.06, 0.11 * S, L.pillarW * 1.06, 0.02 * S, 1, 2.5));
    const pillarRuneGeo = makeRoundedBox(0.08 * S, L.pillarH * 0.56, 0.05 * S, 0.012 * S, 1, 2.5);

    const buildPillar = (tag, px, pz, heightScale, faceAngleY) => {
        const h = L.pillarH * heightScale;
        const base = makeMesh(`shrine_pillar_base_${tag}`, pillarBaseGeo, matSlate);
        base.position.set(px, L.daisTopY + 0.12 * S, pz);
        base.rotation.y = faceAngleY;
        const shaft = markNamedPart(makeMesh(`shrine_pillar_${tag}`, heightScale === 1 ? pillarShaftGeo : bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 0.88, h, L.pillarW * 0.88, 0.045 * S, 2, 2.45, 0.86)), matStone));
        shaft.position.set(px, L.daisTopY + 0.10 * S + h * 0.5, pz);
        shaft.rotation.y = faceAngleY;
        const collar = makeMesh(`shrine_pillar_collar_${tag}`, pillarCollarGeo, matBrass);
        collar.position.set(px, L.daisTopY + 0.10 * S + h * 0.78, pz);
        collar.rotation.y = faceAngleY;
        const cap = makeMesh(`shrine_pillar_cap_${tag}`, pillarCapGeo, matSlate);
        cap.position.set(px, L.daisTopY + 0.10 * S + h + 0.06 * S, pz);
        cap.rotation.y = faceAngleY;
        const rune = makeMesh(`shrine_pillar_rune_${tag}`, pillarRuneGeo, matRuneGlow, false);
        const rOff = L.pillarW * (heightScale === 1 ? 0.46 : 0.41);
        rune.position.set(px + Math.sin(faceAngleY) * rOff, L.daisTopY + 0.10 * S + h * 0.46, pz + Math.cos(faceAngleY) * rOff);
        rune.rotation.y = faceAngleY;
        if (heightScale !== 1) rune.scale.set(0.85, heightScale * 0.88, 1);
        animGroup.add(base, shaft, collar, cap, rune);
    };

    for (const [sgn, tag] of [[1, 'rear_l'], [-1, 'rear_r']]) {
        buildPillar(tag, sgn * L.archSpanX * 0.62, L.archZ, 1.0, 0);
    }

    if (L.hasQuad) {
        const sideX = L.rDais * 0.78;
        const sideZ = 0.08 * S;
        for (const [sgn, tag] of [[1, 'side_l'], [-1, 'side_r']]) {
            buildPillar(tag, sgn * sideX, sideZ, 0.74, -sgn * Math.PI * 0.5);
            const fin = makeMesh(`shrine_side_finial_${tag}`, bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.16 * S, 0], [0.18 * S, 0.12 * S], [0.07 * S, 0.34 * S], [0, 0.42 * S]
            ], 8)), matBrass);
            fin.position.set(sgn * sideX, L.daisTopY + 0.10 * S + L.pillarH * 0.74 + 0.16 * S, sideZ);
            animGroup.add(fin);
        }
    }
    pillarBaseGeo.dispose(); pillarShaftGeo.dispose(); pillarCapGeo.dispose(); pillarCollarGeo.dispose(); pillarRuneGeo.dispose();

    const archW = L.archSpanX * 1.24 + L.pillarW * 1.1;
    const archY = L.daisTopY + 0.10 * S + L.pillarH + 0.24 * S;
    const archPts = [
        [-archW * 0.5, 0],
        [-archW * 0.48, 0.36 * S],
        [-archW * 0.22, 0.56 * S],
        [0, 0.64 * S],
        [archW * 0.22, 0.56 * S],
        [archW * 0.48, 0.36 * S],
        [archW * 0.5, 0],
        [archW * 0.30, 0],
        [archW * 0.18, 0.18 * S],
        [0, 0.24 * S],
        [-archW * 0.18, 0.18 * S],
        [-archW * 0.30, 0]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.52 * S, 0.035 * S, { axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2 }));
    const archBeam = markNamedPart(makeMesh('shrine_sanctuary_arch', archGeo, matStone));
    archBeam.position.set(0, archY - 0.04 * S, L.archZ);
    animGroup.add(archBeam);

    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
        const bracket = makeMesh(`shrine_arch_bracket_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, 0.58 * S, 0.025 * S, 1, 2.5)), matBrass);
        bracket.position.set(sgn * L.archSpanX * 0.62, archY + 0.12 * S, L.archZ);
        animGroup.add(bracket);
    }

    const keystone = markNamedPart(makeMesh('shrine_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.62 * S, 0.62 * S, 0.04 * S, 2, 2.45, 0.88)), matSlate));
    keystone.position.set(0, archY + 0.38 * S, L.archZ);
    animGroup.add(keystone);

    const crestMat = makeCanvasDecal('mat_shrine_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.slate, primaryColor: pal.brass, accentColor: glowHex });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.32, metalness: 0.24 });
    mountSurfaceDecal('shrine_keystone_crest', keystone, crestMat, [0.40 * S, 0.40 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    const spireFinial = makeMesh('shrine_arch_spire', bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.24 * S, 0.14 * S], [0.12 * S, 0.32 * S], [0.05 * S, 0.62 * S], [0, 0.74 * S]
    ], 10)), matBrass);
    spireFinial.position.set(0, archY + 0.66 * S, L.archZ);
    animGroup.add(spireFinial);

    const altarPedestal = markNamedPart(makeMesh('shrine_rear_altar', bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.82 * S, 0.64 * S, 0.045 * S, 2, 2.45, 0.90)), matStone));
    altarPedestal.position.set(0, L.daisTopY + 0.39 * S, L.archZ);
    animGroup.add(altarPedestal);

    const rearHousing = markNamedPart(makeMesh('shrine_rear_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.62 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matSlate));
    rearHousing.position.set(0, L.daisTopY + 0.34 * S, L.archZ - 0.36 * S);
    animGroup.add(rearHousing);

    const rearHatch = makeMesh('shrine_rear_hatch', makeRecessedPanel(0.48 * S, 0.40 * S, 0.12 * S, 0.06 * S, 0.06 * S, 0.015 * S, { upAxis: '-z' }), matBrass);
    rearHatch.position.set(0, L.daisTopY + 0.34 * S, L.archZ - 0.54 * S);
    animGroup.add(rearHatch);

    const hatchMat = makeCanvasDecal('mat_shrine_rear_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B323D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NEXUS-01', w * 0.5, h * 0.38, w * 0.78);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('RESPAWN CORE', w * 0.5, h * 0.66, w * 0.78);
    }, { width: 512, height: 256, transparent: false, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('shrine_rear_plate_decal', rearHatch, hatchMat, [0.34 * S, 0.24 * S], {
        face: '-z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
    });

    for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
        const pipePts = [
            [sgn * 0.28 * S, L.daisTopY + 0.44 * S, L.archZ - 0.38 * S],
            [sgn * 0.58 * S, L.daisTopY + 0.52 * S, L.archZ - 0.42 * S],
            [sgn * L.archSpanX * 0.62, L.daisTopY + 0.88 * S, L.archZ - 0.16 * S]
        ];
        const pipe = makeMesh(`shrine_rear_conduit_${tag}`, makeTaperedTube(pipePts, 0.042 * S, 12, 8), matBrass);
        animGroup.add(pipe);
    }

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));
    const outerRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        outerRingPts.push([Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing]);
    }
    const outerRingMesh = markNamedPart(makeMesh('shrine_outer_ring', makeTaperedTube(outerRingPts, 0.042 * S, 32, 8, { closed: true }), matBrass));
    outerRingMesh.userData.allowFloat = true;
    ringOuterPivot.add(outerRingMesh);

    const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.025 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const rNode = makeMesh(`shrine_outer_node_${i + 1}`, nodeGeo, matRuneGlow, false);
        rNode.position.set(Math.cos(a) * L.rOuterRing, 0, Math.sin(a) * L.rOuterRing);
        rNode.rotation.y = -a;
        rNode.userData.allowFloat = true;
        ringOuterPivot.add(rNode);
    }
    nodeGeo.dispose();

    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -22, spinAxis: 'y' }
    }));
    const ringInnerTilt = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0.38, 0, -0.26] });
    const innerRingPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        innerRingPts.push([Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing]);
    }
    const innerRingMesh = markNamedPart(makeMesh('shrine_inner_ring', makeTaperedTube(innerRingPts, 0.028 * S, 28, 8, { closed: true }), matBrass));
    innerRingMesh.userData.allowFloat = true;
    ringInnerTilt.add(innerRingMesh);

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * S], [0.055 * S, 0], [0, 0.14 * S]
    ], 5)));
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const sh = makeMesh(`shrine_orbit_shard_${i + 1}`, shardGeo, matCrystal, false);
        sh.position.set(Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing);
        sh.userData.allowFloat = true;
        ringInnerTilt.add(sh);
    }
    shardGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.85 }
    }));
    const crystalProfile = [
        [0, -L.crystalH * 0.5],
        [L.rCrystal * 0.78, -L.crystalH * 0.18],
        [L.rCrystal, L.crystalH * 0.06],
        [L.rCrystal * 0.72, L.crystalH * 0.28],
        [0, L.crystalH * 0.5]
    ];
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6)));
    const crystalMesh = markNamedPart(makeMesh('shrine_spawn_crystal', crystalGeo, matCrystal, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);

    const haloGeo = makeLatheProfile(crystalProfile.map(([r, y]) => [r * 1.18, y * 1.08]), 10);
    const haloMesh = makeMesh('shrine_crystal_halo', haloGeo, matHalo, false);
    haloMesh.userData.allowFloat = true;
    corePivot.add(haloMesh);

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.16 * S, 0.03 * S], [0.14 * S, 0.11 * S], [0.06 * S, 0.16 * S], [0, 0.16 * S]
    ], 6));
    for (const [sgn, tag] of [[1, 'top'], [-1, 'bot']]) {
        const cap = makeMesh(`shrine_crystal_cap_${tag}`, capGeo, matBrass);
        cap.position.set(0, sgn * (L.crystalH * 0.42), 0);
        if (sgn < 0) cap.rotation.x = Math.PI;
        cap.userData.allowFloat = true;
        corePivot.add(cap);
    }
    capGeo.dispose();

    if (L.hasExtras) {
        const brazierX = Math.min(L.rDais * 0.62, L.rPlinth * 0.72 - 0.34 * S);
        const brazierZ = Math.min(L.rDais * 0.64, L.rPlinth * 0.74 - 0.34 * S);
        const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.14 * S], [0.14 * S, 0.56 * S], [0.22 * S, 0.68 * S], [0, 0.68 * S]
        ], 8));
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.28 * S, 0.16 * S], [0.30 * S, 0.24 * S], [0.24 * S, 0.24 * S], [0.18 * S, 0.10 * S], [0, 0.10 * S]
        ], 10));
        const flameGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85 });

        for (const [sgn, tag] of [[1, 'l'], [-1, 'r']]) {
            const ped = markNamedPart(makeMesh(`shrine_brazier_ped_${tag}`, pedGeo, matSlate));
            ped.position.set(sgn * brazierX, L.daisTopY - 0.02 * S, brazierZ);
            const bowl = makeMesh(`shrine_brazier_bowl_${tag}`, bowlGeo, matIron);
            bowl.position.set(sgn * brazierX, L.daisTopY + 0.62 * S, brazierZ);
            const flame = makeMesh(`shrine_brazier_flame_${tag}`, flameGeo, matEmber, false);
            flame.position.set(sgn * brazierX, L.daisTopY + 0.84 * S, brazierZ);
            animGroup.add(ped, bowl, flame);
        }
        pedGeo.dispose(); bowlGeo.dispose(); flameGeo.dispose();

        const banX = Math.min(L.rDais * 0.72, L.rPlinth * 0.82 - 0.32 * S);
        const banZ = -L.rDais * 0.42;
        const banFoot = makeMesh('shrine_banner_foot', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.20 * S, 0], [0.16 * S, 0.16 * S], [0.06 * S, 0.22 * S], [0, 0.22 * S]
        ], 8)), matSlate);
        banFoot.position.set(banX, L.daisTopY - 0.02 * S, banZ);
        animGroup.add(banFoot);

        makeStrutBetween('shrine_banner_pole', [banX, L.daisTopY + 0.14 * S, banZ], [banX, L.daisTopY + 2.68 * S, banZ], 0.036 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('shrine_banner_crossbar', [banX - 0.38 * S, L.daisTopY + 2.52 * S, banZ], [banX + 0.38 * S, L.daisTopY + 2.52 * S, banZ], 0.026 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const bannerFinial = makeMesh('shrine_banner_finial', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.09 * S, 0.06 * S], [0.05 * S, 0.22 * S], [0, 0.30 * S]
        ], 8)), matBrass);
        bannerFinial.position.set(banX, L.daisTopY + 2.66 * S, banZ);
        animGroup.add(bannerFinial);

        const bannerClothGeo = makeSubdividedSheet(0.64 * S, 1.38 * S, 0.02 * S, {
            segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.76,
            curveZ: 0.08 * S, pleatAmp: 0.024 * S, pleatCount: 3, centered: false
        });
        const bannerCloth = markNamedPart(makeMesh('shrine_faction_banner', bannerClothGeo, matCloth));
        bannerCloth.position.set(banX, L.daisTopY + 2.52 * S, banZ + 0.02 * S);
        bannerCloth.receiveShadow = false;
        animGroup.add(bannerCloth);

        const wayX = -(L.rDais * 0.76);
        const wayZ = -L.rDais * 0.38;
        const waystone = markNamedPart(makeMesh('shrine_rune_waystone', bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.32 * S, {
            wSeg: 8, hSeg: 7, amp: 0.14, scaleX: 0.86, scaleY: 1.45, scaleZ: 0.76
        }))), matStone));
        waystone.position.set(wayX, L.daisTopY + 0.36 * S, wayZ);
        waystone.rotation.set(0.05, 0.32, -0.06);
        animGroup.add(waystone);

        const mossGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.30, scaleY: 0.65, scaleZ: 1.15 });
        for (const [mi, mx, mz, ms] of [
            [1, wayX + 0.20 * S, wayZ + 0.18 * S, 1.0],
            [2, wayX - 0.16 * S, wayZ + 0.22 * S, 0.78]
        ]) {
            const moss = makeMesh(`shrine_moss_tuft_${mi}`, mossGeo, matMoss);
            moss.position.set(mx, L.daisTopY + 0.08 * S, mz);
            moss.scale.setScalar(ms);
            animGroup.add(moss);
        }
        mossGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.daisTopY + 0.08 * S, L.rBasin * 0.45], [0, 0, 0], { accepts: ['character_rider', 'pickup', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, archY + 1.42 * S, L.archZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('port_a', animGroup, [0, L.daisTopY + 0.34 * S, L.archZ - 0.60 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addCollider({
        name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.daisTopY * 0.5, 0], halfExtents: [L.rPlinth * 0.96, L.daisTopY * 0.52, L.rPlinth * 0.96]
    });
    addCollider({
        name: 'col_shrine_arch', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.daisTopY + (L.pillarH + 0.68 * S) * 0.5, L.archZ],
        halfExtents: [archW * 0.52, (L.pillarH + 0.68 * S) * 0.5, 0.36 * S]
    });
    addCollider({
        name: 'col_shrine_core', type: 'sphere', parentNode: corePivot, layer: 'mechanism',
        center: [0, 0, 0], radius: L.rOuterRing * 1.05
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}