// Asset: isometric_dune_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z isometric desert dune hex tile (1.732m flat-to-flat, y=0 mating plane, -0.40m dual-strata skirt)

export const meta = {
    id: 'isometric_dune_tile',
    name: 'Isometric Dune Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'isometric', 'dune', 'desert', 'sand', 'oasis', 'strategy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_gold', options: ['sahara_gold', 'crimson_erg', 'moonlit_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        duneRidgeHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        featureCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasOasisShrine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Sahara Oasis Dune', values: { colorway: 'sahara_gold', accentColor: '', elevationLevel: 2, duneRidgeHeight: 1.0, featureCount: 4, hasOasisShrine: true, nightMode: false } },
        compact_min: { label: 'Flat Erg Plains', values: { colorway: 'sahara_gold', accentColor: '', elevationLevel: 1, duneRidgeHeight: 0.75, featureCount: 2, hasOasisShrine: false, nightMode: false } },
        grand_max: { label: 'Crimson Mesa Crest', values: { colorway: 'crimson_erg', accentColor: '', elevationLevel: 4, duneRidgeHeight: 1.3, featureCount: 6, hasOasisShrine: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Wayfinder', values: { colorway: 'moonlit_sand', accentColor: '#FF9E2C', elevationLevel: 3, duneRidgeHeight: 1.05, featureCount: 5, hasOasisShrine: true, nightMode: true } },
        alt_silhouette: { label: 'Windswept Red Ridge', values: { colorway: 'crimson_erg', accentColor: '#00E5FF', elevationLevel: 3, duneRidgeHeight: 1.2, featureCount: 4, hasOasisShrine: false, nightMode: false } }
    },
    relatedAssets: ['isometric_oasis_hex', 'desert_sandstone_ruin_hex', 'caravan_camel_mount', 'nomad_desert_scout'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeBeveledExtrude, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump,
        makeCanvasDecal, drawCivilizationMotif, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_gold', 'crimson_erg', 'moonlit_sand'], 'sahara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const duneRidgeHeight = clamp(options.duneRidgeHeight, 0.7, 1.35, 1.0);
    const featureCount = clampInt(options.featureCount, 2, 6, 4);
    const hasOasisShrine = options.hasOasisShrine !== undefined ? Boolean(options.hasOasisShrine) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, duneRidgeHeight, featureCount, hasOasisShrine, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sahara_gold: {
            bedrock: '#5B4636', strata: '#9C6B3F', rock: '#B88758',
            sand: '#E2C285', sandCrest: '#F1D8A5', bark: '#6E4726',
            foliage: '#3B8C5A', water: '#2FB7C4', brass: '#D4A24C', glow: '#FF9E2C'
        },
        crimson_erg: {
            bedrock: '#4A312C', strata: '#8E4A36', rock: '#AE5E42',
            sand: '#D48A62', sandCrest: '#E8A882', bark: '#5C3A28',
            foliage: '#4E7D4A', water: '#34A6B8', brass: '#D8A852', glow: '#FF6B35'
        },
        moonlit_sand: {
            bedrock: '#343D4D', strata: '#56647A', rock: '#768499',
            sand: '#B8C4D4', sandCrest: '#D6E0EE', bark: '#4B4440',
            foliage: '#2E6F64', water: '#2A93C8', brass: '#C8A862', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.13;
    const capTopY = 0.006;
    const topY = (elevationLevel - 1) * tierH + capTopY;
    const L = strictLayout({
        rHex: 1.0,
        skirtDepth: 0.40,
        bedrockDepth: 0.24,
        strataDepth: 0.165,
        capDepth: 0.052,
        tierH,
        capTopY,
        topY,
        duneH: 0.125 * duneRidgeHeight,
        maxApothem: 0.74
    });

    const matBedrock = makeMat('mat_dune_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStrata = makeMat('mat_dune_strata', 'stone_mineral', {
        color: pal.strata, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_dune_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matSand = makeMat('mat_dune_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matSandCrest = makeMat('mat_dune_sand_crest', 'secondary_trim', {
        color: pal.sandCrest, roughness: 0.80, metalness: 0.02, aoMode: 'warm'
    });
    const matBark = makeMat('mat_dune_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'bark'
    });
    const matFoliage = makeMat('mat_dune_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });
    const matBrass = makeMat('mat_dune_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_dune_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_dune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matMotifDecal = makeCanvasDecal('mat_dune_motif_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.strata, primaryColor: pal.brass, accentColor: glowHex, transparentBg: true
        });
    }, { size: 256, roughness: 0.42, metalness: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dune_bedrock) matByName.mat_dune_bedrock.color.set(p.bedrock);
        if (matByName.mat_dune_strata) matByName.mat_dune_strata.color.set(p.strata);
        if (matByName.mat_dune_rock) matByName.mat_dune_rock.color.set(p.rock);
        if (matByName.mat_dune_sand) matByName.mat_dune_sand.color.set(p.sand);
        if (matByName.mat_dune_sand_crest) matByName.mat_dune_sand_crest.color.set(p.sandCrest);
        if (matByName.mat_dune_bark) matByName.mat_dune_bark.color.set(p.bark);
        if (matByName.mat_dune_foliage) matByName.mat_dune_foliage.color.set(p.foliage);
        if (matByName.mat_dune_brass) matByName.mat_dune_brass.color.set(p.brass);
        if (matByName.mat_dune_water) matByName.mat_dune_water.color.set(p.water);
        if (matByName.mat_dune_glow) {
            matByName.mat_dune_glow.color.set(g);
            setDayEmissive(matByName.mat_dune_glow, g, 0.35);
            setNightEmissive(matByName.mat_dune_glow, g, 1.55);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const hexApothemAt = (x, z) => Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);
    const clampHex = (x, z, maxA = L.maxApothem) => {
        const ap = hexApothemAt(x, z);
        if (ap <= maxA || ap < 1e-6) return [x, z];
        const f = maxA / ap;
        return [x * f, z * f];
    };

    // Dual-strata Pointy-Top +Z hex skirt locked to y = 0..-0.40m and 1.732m flat-to-flat
    const bedrockGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.bedrockDepth, 0.014, { axis: 'y', bevelSegments: 1 });
    const bedrockMesh = markNamedPart(makeMesh('hex_bedrock_skirt', bedrockGeo, matBedrock));
    bedrockMesh.position.set(0, -L.skirtDepth + L.bedrockDepth * 0.5, 0);
    animGroup.add(bedrockMesh);
    bedrockGeo.dispose();

    const strataGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.994), L.strataDepth, 0.014, { axis: 'y', bevelSegments: 1 });
    const strataMesh = markNamedPart(makeMesh('hex_sandstone_strata', strataGeo, matStrata));
    strataMesh.position.set(0, -L.strataDepth * 0.5, 0);
    animGroup.add(strataMesh);
    strataGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.986), L.capDepth, 0.014, { axis: 'y', bevelSegments: 1 });
    const capMesh = markNamedPart(makeMesh('hex_sand_cap', capGeo, matSand));
    capMesh.position.set(0, L.capTopY - L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Stepped sandstone terraces for elevationLevel 2..4
    const tierRadii = [];
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.rHex * (0.80 - (lv - 1) * 0.13);
        tierRadii.push(rTier);
        const isTopTier = lv === elevationLevel - 1;
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.014, { axis: 'y', bevelSegments: 1 }));
        const tMesh = markNamedPart(makeMesh(`hex_dune_terrace_${lv}`, tGeo, isTopTier ? matSand : matRock));
        tMesh.position.set(0, (lv - 0.5) * L.tierH - 0.004, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const evalTerraceY = (x, z, margin = 0.05) => {
        const ap = hexApothemAt(x, z);
        for (let lv = elevationLevel - 1; lv >= 1; lv--) {
            if (ap <= tierRadii[lv - 1] * 0.8660254 - margin) return lv * L.tierH + L.capTopY;
        }
        return L.capTopY;
    };

    // Sculpted asymmetric barchan crescent dunes scaled to top plateau apothem
    const topApothem = elevationLevel > 1 ? tierRadii[elevationLevel - 2] * 0.8660254 : L.maxApothem;
    const dScale = clamp(topApothem / 0.62, 0.62, 1.0);

    const mainDunePts = [
        [-0.44 * dScale, L.topY - 0.018, 0.12 * dScale],
        [-0.26 * dScale, L.topY + L.duneH * 0.55, -0.18 * dScale],
        [0.04 * dScale, L.topY + L.duneH * 0.82, -0.30 * dScale],
        [0.32 * dScale, L.topY + L.duneH * 0.42, -0.16 * dScale],
        [0.44 * dScale, L.topY - 0.018, 0.08 * dScale]
    ];
    const mainDuneGeo = makeTaperedTube(mainDunePts, [0.055 * dScale, 0.125 * dScale, 0.155 * dScale, 0.115 * dScale, 0.048 * dScale], 16, 10, {
        profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
    });
    const mainDuneMesh = markNamedPart(makeMesh('dune_crescent_main', mainDuneGeo, matSandCrest));
    animGroup.add(mainDuneMesh);
    mainDuneGeo.dispose();

    const secDunePts = [
        [-0.36 * dScale, L.topY - 0.016, 0.24 * dScale],
        [-0.14 * dScale, L.topY + L.duneH * 0.34, 0.34 * dScale],
        [0.14 * dScale, L.topY + L.duneH * 0.26, 0.30 * dScale],
        [0.34 * dScale, L.topY - 0.016, 0.18 * dScale]
    ];
    const secDuneGeo = makeTaperedTube(secDunePts, [0.042 * dScale, 0.088 * dScale, 0.082 * dScale, 0.038 * dScale], 12, 8, {
        profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0], capEnds: true
    });
    const secDuneMesh = markNamedPart(makeMesh('dune_crescent_secondary', secDuneGeo, matSand));
    animGroup.add(secDuneMesh);
    secDuneGeo.dispose();

    const moundGeo = makeSmoothBlob(0.18 * dScale, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.45, scaleY: 0.48 * duneRidgeHeight, scaleZ: 0.95, seed: 17 });
    const moundMesh = makeMesh('dune_windward_mound', moundGeo, matSand);
    moundMesh.position.set(-0.18 * dScale, L.topY + 0.01, -0.18 * dScale);
    moundMesh.rotation.y = 0.42;
    animGroup.add(moundMesh);
    moundGeo.dispose();

    // Wind-carved sand ripples on the lower/mid flanks
    for (let r = 0; r < 4; r++) {
        const rz = -0.34 + r * 0.24;
        const rxBase = r % 2 === 0 ? -0.46 : 0.44;
        const [cx, cz] = clampHex(rxBase, rz, 0.62);
        const ry = evalTerraceY(cx, cz, 0.08);
        const ripPts = [
            [cx - 0.12, ry - 0.008, cz - 0.05],
            [cx, ry + 0.012, cz],
            [cx + 0.12, ry - 0.008, cz + 0.05]
        ];
        const ripGeo = makeTaperedTube(ripPts, [0.016, 0.026, 0.016], 8, 6, {
            profile: 'd_trim', aspect: 0.5, normalHint: [0, 1, 0], capEnds: true
        });
        animGroup.add(makeMesh(`dune_wind_ripple_${r + 1}`, ripGeo, matSandCrest, false));
        ripGeo.dispose();
    }

    // Sandstone outcrops, desert pebbles & scrub tufts (featureCount: 2..6)
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11, 0)));
    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.048, 0));

    for (let i = 0; i < featureCount; i++) {
        const ang = (i / featureCount) * Math.PI * 2 + 0.55;
        const dist = 0.38 + (i % 2) * 0.16;
        const [rx, rz] = clampHex(Math.cos(ang) * dist, Math.sin(ang) * dist, 0.66);
        const ry = evalTerraceY(rx, rz, 0.09);
        const rMesh = makeMesh(`desert_outcrop_${i + 1}`, rockGeo, i % 2 === 0 ? matRock : matStrata);
        rMesh.position.set(rx, ry + 0.025, rz);
        rMesh.scale.set(1.15 - (i % 3) * 0.15, 0.68 + (i % 2) * 0.28, 0.92);
        rMesh.rotation.set((rand() - 0.5) * 0.18, ang + 0.4, (rand() - 0.5) * 0.18);
        animGroup.add(rMesh);

        const [sx, sz] = clampHex(Math.cos(ang + 0.34) * (dist * 0.85), Math.sin(ang + 0.34) * (dist * 0.85), 0.64);
        const sy = evalTerraceY(sx, sz, 0.06);
        const scrub = makeGroundFoliageClump(`desert_scrub_${i + 1}`, matFoliage, {
            blades: 5, width: 0.09, height: 0.11, tiltDeg: 28, shadow: false
        });
        scrub.position.set(sx, sy - 0.012, sz);
        scrub.rotation.y = ang;
        animGroup.add(scrub);
    }

    for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2 + 0.22;
        const [px, pz] = clampHex(Math.cos(pa) * 0.62, Math.sin(pa) * 0.62, 0.68);
        const py = evalTerraceY(px, pz, 0.05);
        const peb = makeMesh(`desert_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matBedrock : matRock, false);
        peb.position.set(px, py + 0.008, pz);
        peb.scale.set(1.2, 0.52, 0.9);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    rockGeo.dispose();
    pebbleGeo.dispose();

    // Weathered sandstone caravan milestone with brass collar, sunburst decal & glowing rune gem
    const [mx, mz] = clampHex(0.32 * dScale, 0.24 * dScale, Math.min(0.60, topApothem - 0.10));
    const my = evalTerraceY(mx, mz, 0.08);
    const milestoneGeo = makeRoundedBox(0.11, 0.22, 0.09, 0.018, { segments: 2, smoothness: 2.3, taper: 0.78 });
    const milestoneMesh = markNamedPart(makeMesh('caravan_milestone_body', milestoneGeo, matStrata));
    milestoneMesh.position.set(mx, my + 0.09, mz);
    milestoneMesh.rotation.y = -0.35;
    animGroup.add(milestoneMesh);
    milestoneGeo.dispose();

    mountSurfaceDecal('caravan_milestone_motif', milestoneMesh, matMotifDecal, [0.068, 0.068], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const msCollarGeo = makeRoundedBox(0.102, 0.026, 0.084, 0.008, { segments: 2, smoothness: 2.4 });
    const msCollar = makeMesh('caravan_milestone_collar', msCollarGeo, matBrass);
    msCollar.position.set(mx, my + 0.185, mz);
    msCollar.rotation.y = -0.35;
    animGroup.add(msCollar);
    msCollarGeo.dispose();

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
    const msGem = markNamedPart(makeMesh('caravan_milestone_gem', gemGeo, matGlow, false));
    msGem.position.set(mx, my + 0.225, mz);
    msGem.scale.set(0.85, 1.3, 0.85);
    animGroup.add(msGem);

    // Optional Oasis Spring, Leaning Palm Grove & Desert Wayfinder Obelisk
    if (hasOasisShrine) {
        const [ox, oz] = clampHex(-0.24 * dScale, 0.16 * dScale, Math.min(0.56, topApothem - 0.14));
        const oy = evalTerraceY(ox, oz, 0.12);

        const rimPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const r = 0.165 + (i % 2 === 0 ? 0.018 : -0.012);
            rimPts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        const rimGeo = makeBeveledExtrude(rimPts, 0.036, 0.01, { axis: 'y', bevelSegments: 1 });
        const rimMesh = markNamedPart(makeMesh('oasis_basin_rim', rimGeo, matRock));
        rimMesh.position.set(ox, oy + 0.002, oz);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const poolPts = rimPts.map(([px, pz]) => [px * 0.82, pz * 0.82]);
        const poolGeo = makeBeveledExtrude(poolPts, 0.018, 0.004, { axis: 'y', bevelSegments: 1 });
        const poolMesh = markNamedPart(makeMesh('oasis_water_pool', poolGeo, matWater, false));
        poolMesh.position.set(ox, oy + 0.016, oz);
        animGroup.add(poolMesh);
        poolGeo.dispose();

        // Twin curved desert palms flanking the oasis spring
        const palmSpecs = [
            { dx: -0.13, dz: -0.09, h: 0.34, leanX: 0.09, leanZ: 0.07, fronds: 5 },
            { dx: 0.09, dz: -0.13, h: 0.26, leanX: -0.06, leanZ: 0.08, fronds: 4 }
        ];
        palmSpecs.forEach((ps, pi) => {
            const [tx, tz] = clampHex(ox + ps.dx, oz + ps.dz, Math.min(0.64, topApothem - 0.06));
            const ty = evalTerraceY(tx, tz, 0.05);
            const trunkPts = [
                [tx, ty - 0.02, tz],
                [tx + ps.leanX * 0.35, ty + ps.h * 0.45, tz + ps.leanZ * 0.35],
                [tx + ps.leanX, ty + ps.h, tz + ps.leanZ]
            ];
            const trkGeo = makeTaperedTube(trunkPts, [0.028, 0.021, 0.014], 8, 6, { capEnds: true });
            const trkMesh = markNamedPart(makeMesh(`oasis_palm_trunk_${pi + 1}`, trkGeo, matBark));
            animGroup.add(trkMesh);
            trkGeo.dispose();

            const crownX = tx + ps.leanX;
            const crownY = ty + ps.h;
            const crownZ = tz + ps.leanZ;
            for (let fi = 0; fi < ps.fronds; fi++) {
                const fa = (fi / ps.fronds) * Math.PI * 2 + pi * 0.5;
                const flen = 0.145 + (fi % 2) * 0.025;
                const fPts = [
                    [crownX, crownY - 0.005, crownZ],
                    [crownX + Math.cos(fa) * flen * 0.55, crownY + 0.032, crownZ + Math.sin(fa) * flen * 0.55],
                    [crownX + Math.cos(fa) * flen, crownY - 0.028, crownZ + Math.sin(fa) * flen]
                ];
                const fGeo = makeTaperedTube(fPts, [0.018, 0.028, 0.006], 6, 5, {
                    profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0], capEnds: true
                });
                animGroup.add(makeMesh(`oasis_palm_frond_${pi + 1}_${fi + 1}`, fGeo, matFoliage));
                fGeo.dispose();
            }
        });

        // Miniature desert wayfinder obelisk on the rear-right crest
        const [bx, bz] = clampHex(0.24 * dScale, -0.18 * dScale, Math.min(0.56, topApothem - 0.10));
        const by = evalTerraceY(bx, bz, 0.08);
        const obPlinthGeo = makeRoundedBox(0.14, 0.06, 0.14, 0.012, { segments: 2, smoothness: 2.3 });
        const obPlinth = makeMesh('oasis_obelisk_plinth', obPlinthGeo, matRock);
        obPlinth.position.set(bx, by + 0.015, bz);
        animGroup.add(obPlinth);
        obPlinthGeo.dispose();

        const obShaftGeo = makeRoundedBox(0.085, 0.28, 0.085, 0.012, { segments: 2, smoothness: 2.3, taper: 0.58 });
        const obShaft = markNamedPart(makeMesh('oasis_obelisk_shaft', obShaftGeo, matStrata));
        obShaft.position.set(bx, by + 0.175, bz);
        animGroup.add(obShaft);
        obShaftGeo.dispose();

        const obCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.044, 0.075, 4)));
        const obCap = markNamedPart(makeMesh('oasis_obelisk_cap', obCapGeo, matBrass));
        obCap.position.set(bx, by + 0.345, bz);
        obCap.rotation.y = Math.PI * 0.25;
        animGroup.add(obCap);
        obCapGeo.dispose();

        const obBeacon = markNamedPart(makeMesh('oasis_obelisk_beacon', gemGeo, matGlow, false));
        obBeacon.position.set(bx, by + 0.265, bz + 0.036);
        obBeacon.scale.set(0.65, 1.15, 0.45);
        animGroup.add(obBeacon);
    }

    gemGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}