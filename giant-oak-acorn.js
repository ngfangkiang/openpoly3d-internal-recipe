// Asset: giant_oak_acorn | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi giant oak acorn forest diorama with textured cupule cap, twisted stem, lobed oak leaves, and bioluminescent moss plinth.

export const meta = {
    id: 'giant_oak_acorn',
    name: 'Giant Oak Acorn',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_diorama', 'nature_prop', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['acorn', 'oak', 'nature', 'forest', 'giant', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'autumn_oak', options: ['autumn_oak', 'emerald_grove', 'frost_ancient'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        acornWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        capTiltDeg: { type: 'number', group: 'proportion', default: 12, min: 0, max: 20, step: 4 },
        hasOakLeavesAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Autumn Oak Acorn',
            values: { season: 'autumn_oak', accentColor: '', acornWidth: 1.0, capTiltDeg: 12, hasOakLeavesAndMushrooms: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sprout Acorn',
            values: { season: 'emerald_grove', accentColor: '', acornWidth: 0.85, capTiltDeg: 4, hasOakLeavesAndMushrooms: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Elder Giant Acorn',
            values: { season: 'autumn_oak', accentColor: '', acornWidth: 1.18, capTiltDeg: 16, hasOakLeavesAndMushrooms: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Grove Acorn',
            values: { season: 'frost_ancient', accentColor: '#00E5FF', acornWidth: 1.05, capTiltDeg: 12, hasOakLeavesAndMushrooms: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tilted Bare Acorn',
            values: { season: 'emerald_grove', accentColor: '#FF9E2C', acornWidth: 1.15, capTiltDeg: 20, hasOakLeavesAndMushrooms: false, nightMode: false, scale: 1.1 }
        }
    },
    relatedAssets: ['mossy_oak_stump', 'giant_forest_mushroom', 'woodland_fairy_lantern', 'ancient_oak_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeTaperedTube,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['autumn_oak', 'emerald_grove', 'frost_ancient'], 'autumn_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const acornWidth = clamp(options.acornWidth, 0.85, 1.18, 1.0);
    const capTiltDeg = clamp(options.capTiltDeg, 0, 20, 12);
    const hasOakLeavesAndMushrooms = options.hasOakLeavesAndMushrooms !== undefined ? Boolean(options.hasOakLeavesAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ season, accentColor, acornWidth, capTiltDeg, hasOakLeavesAndMushrooms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        autumn_oak: {
            nut: '#A96B36',
            cap: '#633F22',
            capScale: '#754C2A',
            stem: '#56361D',
            leaf: '#D97B29',
            moss: '#56A846',
            soil: '#5A402B',
            stone: '#7E8690',
            mushCap: '#C9443A',
            mushStem: '#F5EAD6',
            glow: '#FF9E2C'
        },
        emerald_grove: {
            nut: '#B87B3E',
            cap: '#5C4428',
            capScale: '#6D5231',
            stem: '#4E3820',
            leaf: '#3E9A4E',
            moss: '#48A142',
            soil: '#523C28',
            stone: '#7A838A',
            mushCap: '#E07A38',
            mushStem: '#F7EFE0',
            glow: '#7CFF6B'
        },
        frost_ancient: {
            nut: '#8E6B4E',
            cap: '#4A4652',
            capScale: '#5B5666',
            stem: '#3E3A44',
            leaf: '#6CA6B8',
            moss: '#7AA8A6',
            soil: '#4B4F5C',
            stone: '#8B95A5',
            mushCap: '#4D7BC7',
            mushStem: '#E9F2FA',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.autumn_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        acornW: acornWidth,
        tiltRad: THREE.MathUtils.degToRad(capTiltDeg),
        rPlinth: 1.18 * S,
        soilH: 0.20 * S,
        plinthTopY: 0.30 * S,
        rNut: 0.66 * acornWidth * S,
        nutH: 1.46 * S,
        capBotY: 0.96 * S,
        capTopY: 1.68 * S,
        rCapLip: 0.76 * acornWidth * S,
        stemLen: 0.48 * S,
        rStemBase: 0.095 * S,
        rStemTip: 0.058 * S,
        plaqueRadius: 0.20 * S,
        plaqueThick: 0.07 * S,
        hasOakLeavesAndMushrooms: hasOakLeavesAndMushrooms ? 1 : 0
    });

    const matNut = makeMat('mat_acorn_nut', 'wood_natural', {
        color: pal.nut,
        roughness: 0.42,
        metalness: 0.04,
        hdrClearcoat: 0.32,
        hdrClearcoatRoughness: 0.28,
        aoMode: 'warm',
        aoBottom: 0.62,
        weathering: 'subtle'
    });
    const matCap = makeMat('mat_acorn_cap', 'wood_natural', {
        color: pal.cap,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'bark',
        aoMode: 'warm',
        aoBottom: 0.56,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCapScale = makeMat('mat_acorn_cap_scale', 'secondary_trim', {
        color: pal.capScale,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'bark',
        aoMode: 'warm',
        aoBottom: 0.60
    });
    const matStem = makeMat('mat_acorn_stem', 'wood_natural', {
        color: pal.stem,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matLeaf = makeMat('mat_oak_leaf', 'primary_surface', {
        color: pal.leaf,
        roughness: 0.54,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.66
    });
    const matMoss = makeMat('mat_plinth_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.88,
        metalness: 0.01,
        aoMode: 'warm',
        aoBottom: 0.58
    });
    const matSoil = makeMat('mat_plinth_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.92,
        metalness: 0.01,
        aoMode: 'warm',
        aoBottom: 0.50
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.86,
        metalness: 0.03,
        aoMode: 'warm'
    });
    const matMushCap = makeMat('mat_mushroom_cap', 'cloth_accent', {
        color: pal.mushCap,
        roughness: 0.34,
        metalness: 0.04,
        hdrClearcoat: 0.24
    });
    const matMushStem = makeMat('mat_mushroom_stem', 'organic_skin', {
        color: pal.mushStem,
        roughness: 0.62,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_forest_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGrassTuft = makeMat('mat_grass_tuft', 'primary_surface', {
        color: pal.moss,
        map: makeFoliageAlphaTexture('grass_tuft', { baseColor: pal.moss, tipColor: '#8ED468' }),
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        depthWrite: true,
        roughness: 0.82,
        metalness: 0.01,
        aoBottom: 0.48
    });

    const crestDecalMat = makeCanvasDecal('mat_acorn_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.cap,
            primaryColor: '#E6C26E',
            accentColor: glowHex
        });
        ctx2d.save();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.022;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.085, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
    }, {
        width: 512,
        height: 512,
        roughness: 0.36,
        metalness: 0.14,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.autumn_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_acorn_nut) matByName.mat_acorn_nut.color.set(p.nut);
        if (matByName.mat_acorn_cap) matByName.mat_acorn_cap.color.set(p.cap);
        if (matByName.mat_acorn_cap_scale) matByName.mat_acorn_cap_scale.color.set(p.capScale);
        if (matByName.mat_acorn_stem) matByName.mat_acorn_stem.color.set(p.stem);
        if (matByName.mat_oak_leaf) matByName.mat_oak_leaf.color.set(p.leaf);
        if (matByName.mat_plinth_moss) matByName.mat_plinth_moss.color.set(p.moss);
        if (matByName.mat_plinth_soil) matByName.mat_plinth_soil.color.set(p.soil);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_mushroom_cap) matByName.mat_mushroom_cap.color.set(p.mushCap);
        if (matByName.mat_mushroom_stem) matByName.mat_mushroom_stem.color.set(p.mushStem);
        if (matByName.mat_grass_tuft) matByName.mat_grass_tuft.color.set(p.moss);
        if (matByName.mat_forest_glow) {
            matByName.mat_forest_glow.color.set(g);
            setDayEmissive(matByName.mat_forest_glow, g, 0.24);
            setNightEmissive(matByName.mat_forest_glow, g, 1.55);
        }
        if (matByName.mat_acorn_crest_decal) {
            setDayEmissive(matByName.mat_acorn_crest_decal, g, 0.14);
            setNightEmissive(matByName.mat_acorn_crest_decal, g, 0.95);
        }
    });

    const segLathe = lodSeg(24, 14);

    // 1. Layered Diorama Plinth (soil base + stepped mossy cap + border stones)
    const soilProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, 0.06 * S],
        [L.rPlinth * 0.99, 0.15 * S],
        [L.rPlinth * 0.93, L.soilH],
        [0, L.soilH]
    ];
    const plinthSoil = markNamedPart(makeMesh('plinth_soil_base', makeLatheProfile(soilProfile, segLathe), matSoil));
    animGroup.add(plinthSoil);

    const mossProfile = [
        [0, L.soilH - 0.05 * S],
        [L.rPlinth * 0.87, L.soilH - 0.05 * S],
        [L.rPlinth * 0.90, L.soilH + 0.02 * S],
        [L.rPlinth * 0.85, L.plinthTopY - 0.02 * S],
        [L.rPlinth * 0.56, L.plinthTopY + 0.02 * S],
        [0, L.plinthTopY + 0.03 * S]
    ];
    const plinthMoss = markNamedPart(makeMesh('plinth_moss_cap', makeLatheProfile(mossProfile, segLathe), matMoss));
    animGroup.add(plinthMoss);

    const cradleRingGeo = makeLatheProfile([
        [0, L.plinthTopY - 0.02 * S],
        [L.rNut * 0.62, L.plinthTopY - 0.02 * S],
        [L.rNut * 0.58, L.plinthTopY + 0.09 * S],
        [L.rNut * 0.42, L.plinthTopY + 0.11 * S],
        [0, L.plinthTopY + 0.06 * S]
    ], lodSeg(18, 12));
    const mossCradle = makeMesh('plinth_moss_cradle', cradleRingGeo, matMoss);
    animGroup.add(mossCradle);

    const pebbleSpecs = [
        { ang: 0.42, rDist: 0.78, rx: 0.18, ry: 0.10, rz: 0.14 },
        { ang: 1.55, rDist: 0.76, rx: 0.15, ry: 0.09, rz: 0.12 },
        { ang: 2.65, rDist: 0.79, rx: 0.20, ry: 0.11, rz: 0.15 },
        { ang: 3.92, rDist: 0.75, rx: 0.16, ry: 0.09, rz: 0.13 },
        { ang: 5.22, rDist: 0.77, rx: 0.17, ry: 0.10, rz: 0.14 }
    ];
    for (const [i, ps] of pebbleSpecs.entries()) {
        const pebbleGeo = makeSmoothBlob(1.0 * S, {
            wSeg: lodSeg(8, 6),
            hSeg: lodSeg(6, 5),
            amp: 0.10,
            scaleX: ps.rx,
            scaleY: ps.ry,
            scaleZ: ps.rz,
            seed: 41 + i * 17
        });
        const pebble = makeMesh(`plinth_pebble_${i + 1}`, pebbleGeo, matStone);
        const rad = L.rPlinth * ps.rDist;
        pebble.position.set(Math.cos(ps.ang) * rad, L.plinthTopY + ps.ry * 0.35 * S, Math.sin(ps.ang) * rad);
        pebble.rotation.set((rand() - 0.5) * 0.12, ps.ang + 0.4, (rand() - 0.5) * 0.12);
        animGroup.add(pebble);
    }

    // 2. Sculpted Giant Oak Acorn Assembly (tilted naturally inside moss cradle)
    const acornTiltGroup = makeGroup('acorn_tilt_group');
    acornTiltGroup.position.set(0, L.plinthTopY - 0.02 * S, 0);
    acornTiltGroup.rotation.set(0.04, 0, -L.tiltRad);
    animGroup.add(acornTiltGroup);

    const evalNutRadius = (y) => {
        const u = clamp(y / L.nutH, 0, 1, 0.5);
        if (u < 0.08) return L.rNut * (0.14 + (u / 0.08) * 0.24);
        if (u < 0.60) {
            const t = (u - 0.08) / 0.52;
            return L.rNut * (0.38 + Math.sin(t * Math.PI * 0.5) * 0.62);
        }
        const t = (u - 0.60) / 0.40;
        return L.rNut * (1.0 - t * t * 0.16);
    };

    const nutProfile = [[0, 0.02 * S]];
    const nutSteps = 12;
    for (let i = 0; i <= nutSteps; i++) {
        const y = 0.04 * S + (i / nutSteps) * (L.nutH - 0.04 * S);
        nutProfile.push([evalNutRadius(y), y]);
    }
    nutProfile.push([0, L.nutH + 0.02 * S]);

    const nutMesh = markNamedPart(makeMesh('acorn_nut_body', makeLatheProfile(nutProfile, segLathe), matNut));
    acornTiltGroup.add(nutMesh);

    const tipNub = makeMesh('acorn_bottom_tip', makeLatheProfile([
        [0, 0],
        [0.085 * S, 0.01 * S],
        [0.115 * S, 0.06 * S],
        [0, 0.10 * S]
    ], lodSeg(12, 8)), matStem);
    acornTiltGroup.add(tipNub);

    // Subtle organic wood-grain highlight bands embedded around lower nut belly
    for (const [bi, by] of [0.46 * S, 0.72 * S].entries()) {
        const rBand = evalNutRadius(by) + 0.008 * S;
        const bandPts = [];
        for (let k = 0; k <= 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            bandPts.push([Math.cos(a) * rBand, by + Math.sin(a * 3) * 0.012 * S, Math.sin(a) * rBand]);
        }
        const bandMesh = makeMesh(`acorn_nut_band_${bi + 1}`, makeTaperedTube(bandPts, 0.014 * S, lodSeg(18, 12), 6, { closed: true }), matCapScale);
        acornTiltGroup.add(bandMesh);
    }

    // 3. Textured Cupule Cap Dome + Rolled Collar Rim + 3 Staggered Scale Rings
    const evalCapRadius = (y) => {
        const u = clamp((y - L.capBotY) / (L.capTopY - L.capBotY), 0, 1, 0.5);
        if (u < 0.16) return L.rCapLip * (0.94 + Math.sin((u / 0.16) * Math.PI * 0.5) * 0.08);
        const t = (u - 0.16) / 0.84;
        return L.rCapLip * Math.pow(Math.max(0.02, Math.cos(t * Math.PI * 0.495)), 0.74);
    };

    const capProfile = [
        [0, L.capBotY + 0.08 * S],
        [L.rNut * 0.86, L.capBotY + 0.02 * S],
        [L.rCapLip * 0.96, L.capBotY],
        [L.rCapLip * 1.03, L.capBotY + 0.08 * S]
    ];
    for (let i = 2; i <= 9; i++) {
        const y = L.capBotY + (i / 10) * (L.capTopY - L.capBotY);
        capProfile.push([evalCapRadius(y), y]);
    }
    capProfile.push([0, L.capTopY + 0.03 * S]);

    const capDome = markNamedPart(makeMesh('acorn_cap_dome', makeLatheProfile(capProfile, segLathe), matCap));
    acornTiltGroup.add(capDome);

    const rimPts = [];
    const rRim = L.rCapLip * 1.01;
    for (let k = 0; k <= 20; k++) {
        const a = (k / 20) * Math.PI * 2;
        rimPts.push([Math.cos(a) * rRim, L.capBotY + 0.055 * S, Math.sin(a) * rRim]);
    }
    const capRim = markNamedPart(makeMesh('acorn_cap_rim', makeTaperedTube(rimPts, 0.052 * S, lodSeg(22, 14), 7, { closed: true }), matCapScale));
    acornTiltGroup.add(capRim);

    const scaleRings = [
        { yFrac: 0.24, count: 12, phase: 0, sW: 0.145, sH: 0.095, sD: 0.075 },
        { yFrac: 0.52, count: 10, phase: Math.PI / 10, sW: 0.132, sH: 0.090, sD: 0.072 },
        { yFrac: 0.78, count: 6, phase: Math.PI / 6, sW: 0.115, sH: 0.082, sD: 0.068 }
    ];
    let scaleIdx = 0;
    for (const ring of scaleRings) {
        const ry = L.capBotY + ring.yFrac * (L.capTopY - L.capBotY);
        const rSurf = evalCapRadius(ry);
        const scaleGeo = makeSmoothBlob(1.0 * S, {
            wSeg: 6,
            hSeg: 5,
            amp: 0.06,
            scaleX: ring.sW,
            scaleY: ring.sH,
            scaleZ: ring.sD,
            seed: 103 + scaleIdx
        });
        for (let k = 0; k < ring.count; k++) {
            scaleIdx += 1;
            const ang = ring.phase + (k / ring.count) * Math.PI * 2;
            const bump = makeMesh(`acorn_cap_scale_${scaleIdx}`, scaleGeo, matCapScale);
            const rEmbed = rSurf - 0.018 * S;
            bump.position.set(Math.cos(ang) * rEmbed, ry, Math.sin(ang) * rEmbed);
            bump.rotation.set(0, -ang + Math.PI * 0.5, 0);
            bump.rotateX(-0.35 - ring.yFrac * 0.55);
            acornTiltGroup.add(bump);
        }
        scaleGeo.dispose();
    }

    // 4. Twisted Asymmetric Oak Stem Twig + Collar Knot
    const stemBaseY = L.capTopY - 0.06 * S;
    const stemCollar = makeMesh('acorn_stem_collar', makeLatheProfile([
        [0, stemBaseY],
        [L.rStemBase * 1.65, stemBaseY + 0.02 * S],
        [L.rStemBase * 1.45, stemBaseY + 0.09 * S],
        [L.rStemBase * 1.05, stemBaseY + 0.14 * S],
        [0, stemBaseY + 0.15 * S]
    ], lodSeg(14, 10)), matCapScale);
    acornTiltGroup.add(stemCollar);

    const stemPts = [
        [0, stemBaseY + 0.02 * S, 0],
        [-0.03 * S, stemBaseY + L.stemLen * 0.34, -0.02 * S],
        [-0.11 * S, stemBaseY + L.stemLen * 0.68, -0.04 * S],
        [-0.20 * S, stemBaseY + L.stemLen * 0.96, -0.07 * S]
    ];
    const stemMesh = markNamedPart(makeMesh(
        'acorn_stem_twig',
        makeTaperedTube(stemPts, [L.rStemBase, L.rStemBase * 0.84, L.rStemTip * 1.08, L.rStemTip], lodSeg(14, 10), 8),
        matStem
    ));
    acornTiltGroup.add(stemMesh);

    const stemTipCap = makeMesh('acorn_stem_tip_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.06 * S, 0.13 * S, 0.02 * S, 1, 2.5)), matCapScale);
    stemTipCap.position.set(-0.20 * S, stemBaseY + L.stemLen * 0.97, -0.07 * S);
    stemTipCap.rotation.set(-0.18, 0.25, 0.42);
    acornTiltGroup.add(stemTipCap);

    // 5. Carved Woodland Emblem Plaque + Circular Filigree Decal (Unobstructed Front Anchor)
    const plaquePts = [];
    const plaqueSegs = 12;
    for (let k = 0; k < plaqueSegs; k++) {
        const a = (k / plaqueSegs) * Math.PI * 2;
        plaquePts.push([Math.cos(a) * L.plaqueRadius, Math.sin(a) * L.plaqueRadius]);
    }
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, L.plaqueThick, 0.016 * S, { axis: 'z', bevelSegments: 2 }));
    const plaqueMesh = markNamedPart(makeMesh('acorn_crest_plaque', plaqueGeo, matStone));
    plaqueMesh.position.set(0.08 * S, L.plinthTopY + 0.16 * S, L.rPlinth * 0.68);
    plaqueMesh.rotation.set(-0.22, 0.14, 0);
    animGroup.add(plaqueMesh);

    const decalDia = L.plaqueRadius * 1.72;
    mountSurfaceDecal('acorn_crest_decal', plaqueMesh, crestDecalMat, [decalDia, decalDia], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.006 * S,
        parent: animGroup
    });

    // 6. Glowing Forest Dewdrop Buds (Always present, localized night accent <= 10%)
    const budSpecs = [
        [0.62 * S, L.plinthTopY + 0.09 * S, 0.48 * S, 0.055 * S],
        [-0.58 * S, L.plinthTopY + 0.08 * S, 0.42 * S, 0.048 * S],
        [0.44 * S, L.plinthTopY + 0.08 * S, -0.62 * S, 0.050 * S]
    ];
    for (const [bi, bx, by, bz, rBud] of budSpecs.map((b, idx) => [idx + 1, ...b])) {
        const budCup = makeMesh(`dewdrop_cup_${bi}`, makeLatheProfile([
            [0, 0],
            [rBud * 1.15, 0.01 * S],
            [rBud * 0.92, rBud * 0.72],
            [0, rBud * 0.55]
        ], 10), matMoss);
        budCup.position.set(bx, by - rBud * 0.55, bz);
        const budOrb = makeMesh(`dewdrop_orb_${bi}`, makeSmoothBlob(rBud, { wSeg: 8, hSeg: 6, amp: 0.04 }), matGlow, false);
        budOrb.position.set(bx, by + rBud * 0.35, bz);
        animGroup.add(budCup, budOrb);
    }

    // 7. Structure Toggle: Sculpted Oak Leaves + Clustered Forest Mushrooms + Moss Vine + Grass Tufts
    if (hasOakLeavesAndMushrooms) {
        const oakLeafPts = [
            [0.0, 0.0],
            [0.07 * S, 0.09 * S],
            [0.18 * S, 0.14 * S],
            [0.14 * S, 0.25 * S],
            [0.24 * S, 0.34 * S],
            [0.16 * S, 0.46 * S],
            [0.20 * S, 0.58 * S],
            [0.09 * S, 0.68 * S],
            [0.0, 0.74 * S],
            [-0.09 * S, 0.68 * S],
            [-0.20 * S, 0.58 * S],
            [-0.16 * S, 0.46 * S],
            [-0.24 * S, 0.34 * S],
            [-0.14 * S, 0.25 * S],
            [-0.18 * S, 0.14 * S],
            [-0.07 * S, 0.09 * S]
        ];
        const oakLeafGeo = makeBeveledExtrude(oakLeafPts, 0.036 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 });
        const leafAttachPos = [-0.04 * S, stemBaseY + L.stemLen * 0.38, -0.02 * S];

        const leafSpecs = [
            { tag: 'l', rot: [0.42, 0.62, -0.58], scale: 1.0 },
            { tag: 'r', rot: [-0.36, -2.18, 0.48], scale: 0.82 }
        ];
        for (const ls of leafSpecs) {
            const leafPivotGrp = makeGroup(`oak_leaf_holder_${ls.tag}`);
            leafPivotGrp.position.set(leafAttachPos[0], leafAttachPos[1], leafAttachPos[2]);
            leafPivotGrp.rotation.set(ls.rot[0], ls.rot[1], ls.rot[2]);
            const leafMesh = markNamedPart(makeMesh(`oak_leaf_${ls.tag}`, oakLeafGeo, matLeaf));
            leafMesh.scale.setScalar(ls.scale);
            leafMesh.position.set(0, 0, 0.02 * S);
            const midrib = makeMesh(`oak_leaf_rib_${ls.tag}`, makeTaperedTube([
                [0, 0.01 * S, 0],
                [0, 0.026 * S, 0.36 * ls.scale * S],
                [0, 0.018 * S, 0.66 * ls.scale * S]
            ], [0.024 * S, 0.016 * S, 0.008 * S], 8, 6), matStem);
            leafPivotGrp.add(leafMesh, midrib);
            acornTiltGroup.add(leafPivotGrp);
        }
        oakLeafGeo.dispose();

        // Clustered Forest Mushrooms (clamped strictly inside plinth footprint, front & back balance)
        const mushroomSpecs = [
            { x: 0.64 * S, z: 0.24 * S, h: 0.34 * S, rCap: 0.20 * S, tiltX: 0.08, tiltZ: -0.14 },
            { x: 0.46 * S, z: 0.56 * S, h: 0.22 * S, rCap: 0.135 * S, tiltX: 0.14, tiltZ: -0.08 },
            { x: -0.66 * S, z: -0.26 * S, h: 0.30 * S, rCap: 0.175 * S, tiltX: -0.10, tiltZ: 0.15 }
        ];
        for (const [mi, ms] of mushroomSpecs.entries()) {
            const mGrp = makeGroup(`forest_mushroom_${mi + 1}`);
            mGrp.position.set(ms.x, L.plinthTopY - 0.02 * S, ms.z);
            mGrp.rotation.set(ms.tiltX, mi * 1.7, ms.tiltZ);

            const mStem = makeMesh(`mushroom_stem_${mi + 1}`, makeLatheProfile([
                [0, 0],
                [ms.rCap * 0.42, 0],
                [ms.rCap * 0.34, ms.h * 0.48],
                [ms.rCap * 0.28, ms.h * 0.92],
                [0, ms.h * 0.94]
            ], 12), matMushStem);
            const mCap = markNamedPart(makeMesh(`mushroom_cap_${mi + 1}`, makeLatheProfile([
                [0, ms.h * 0.78],
                [ms.rCap * 0.94, ms.h * 0.78],
                [ms.rCap, ms.h * 0.86],
                [ms.rCap * 0.76, ms.h * 1.10],
                [ms.rCap * 0.36, ms.h * 1.24],
                [0, ms.h * 1.28]
            ], 16), matMushCap));
            const mGill = makeMesh(`mushroom_gill_${mi + 1}`, makeLatheProfile([
                [0, ms.h * 0.74],
                [ms.rCap * 0.80, ms.h * 0.74],
                [ms.rCap * 0.74, ms.h * 0.80],
                [0, ms.h * 0.80]
            ], 14), matGlow, false);
            mGrp.add(mStem, mCap, mGill);

            const spotGeo = makeSmoothBlob(ms.rCap * 0.16, { wSeg: 6, hSeg: 5, amp: 0.05, scaleY: 0.55 });
            for (let si = 0; si < 3; si++) {
                const sa = si * 2.1 + 0.5;
                const spot = makeMesh(`mushroom_spot_${mi + 1}_${si + 1}`, spotGeo, matMushStem);
                spot.position.set(Math.cos(sa) * ms.rCap * 0.58, ms.h * 1.07, Math.sin(sa) * ms.rCap * 0.58);
                mGrp.add(spot);
            }
            spotGeo.dispose();
            animGroup.add(mGrp);
        }

        // Climbing Moss Vine hugging lower acorn nut
        const vinePts = [];
        for (let k = 0; k <= 8; k++) {
            const t = k / 8;
            const vy = 0.08 * S + t * 0.62 * S;
            const ang = -2.35 + t * 1.45;
            const rVine = evalNutRadius(vy) + 0.015 * S;
            vinePts.push([Math.cos(ang) * rVine, vy, Math.sin(ang) * rVine]);
        }
        const mossVine = markNamedPart(makeMesh('acorn_moss_vine', makeTaperedTube(vinePts, [0.036 * S, 0.026 * S, 0.014 * S], 14, 6), matMoss));
        acornTiltGroup.add(mossVine);

        // Grounded Forest Grass Tufts on plinth
        const tuftCoords = [
            [-0.48 * S, 0.54 * S, 0.24 * S],
            [0.24 * S, -0.66 * S, 0.26 * S],
            [-0.68 * S, 0.12 * S, 0.22 * S]
        ];
        for (const [ti, tx, tz, th] of tuftCoords.map((c, idx) => [idx + 1, ...c])) {
            const tuft = makeGroundFoliageClump(`plinth_grass_tuft_${ti}`, matGrassTuft, {
                blades: 5,
                width: 0.18 * S,
                height: th,
                tiltDeg: 22
            });
            tuft.position.set(tx, L.plinthTopY - 0.01 * S, tz);
            tuft.rotation.y = ti * 1.3;
            animGroup.add(tuft);
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinth * 0.88], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    const crownX = Math.sin(L.tiltRad) * L.capTopY;
    const crownY = L.plinthTopY + Math.cos(L.tiltRad) * L.capTopY + 0.12 * S;
    addSocket('roof_mount', animGroup, [crownX, crownY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([plinthSoil, plinthMoss], { name: 'col_acorn_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(acornTiltGroup, { name: 'col_acorn_body', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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