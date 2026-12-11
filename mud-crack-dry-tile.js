// Asset: mud_crack_dry_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'mud_crack_dry_tile',
    name: 'Mud Crack Dry Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'arid_environment'],
    sceneTags: ['hex', 'tile', 'mud', 'crack', 'dry', 'desert', 'arid', 'ground'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'baked_clay', options: ['baked_clay', 'scorched_earth', 'alkali_salt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 1, min: 1, max: 4, step: 1 },
        crackSeverity: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasAridShrub: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Baked Clay Dry Hex', values: { colorway: 'baked_clay', accentColor: '', elevationLevel: 1, crackSeverity: 3, hasAridShrub: true, nightMode: false } },
        compact_min: { label: 'Flat Salt Sink', values: { colorway: 'alkali_salt', accentColor: '', elevationLevel: 1, crackSeverity: 1, hasAridShrub: false, nightMode: false } },
        grand_max: { label: 'Grand Scorched Ridge', values: { colorway: 'scorched_earth', accentColor: '', elevationLevel: 3, crackSeverity: 5, hasAridShrub: true, nightMode: false } },
        night_or_state: { label: 'Glowing Crack Night', values: { colorway: 'scorched_earth', accentColor: '#FF5E00', elevationLevel: 1, crackSeverity: 4, hasAridShrub: true, nightMode: true } },
        alt_silhouette: { label: 'Cracked Alkali Mounds', values: { colorway: 'alkali_salt', accentColor: '', elevationLevel: 2, crackSeverity: 3, hasAridShrub: true, nightMode: false } }
    },
    relatedAssets: ['arid_rock_spire_hex', 'dead_pine_hex_tile', 'desert_oasis_hex_tile', 'canyon_arch_hex_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['baked_clay', 'scorched_earth', 'alkali_salt'], 'baked_clay');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 1);
    const crackSeverity = clampInt(options.crackSeverity, 1, 5, 3);
    const hasAridShrub = options.hasAridShrub !== undefined ? Boolean(options.hasAridShrub) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, crackSeverity, hasAridShrub, nightMode });

    const PALETTES = {
        baked_clay: { bedrock: '#5A3E31', cap: '#B26F4F', rock: '#8B5A42', foliage: '#8A7A5D', glow: '#FF8A50' },
        scorched_earth: { bedrock: '#262423', cap: '#423A36', rock: '#332E2B', foliage: '#5B4E41', glow: '#FF3B00' },
        alkali_salt: { bedrock: '#3A3F47', cap: '#D5D1C9', rock: '#7D7C7A', foliage: '#938475', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.baked_clay;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.12;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({ R: 1.0, skirtDepth: 0.40, tierH, topY });

    // High-quality PBR Materials
    const matBedrock = makeMat('mat_mud_bedrock', 'stone_mineral', { color: pal.bedrock, roughness: 0.92, metalness: 0.01 });
    const matCap = makeMat('mat_mud_cap', 'primary_surface', { color: pal.cap, roughness: 0.88, metalness: 0.02 });
    const matRock = makeMat('mat_mud_rock', 'stone_mineral', { color: pal.rock, roughness: 0.90, metalness: 0.02 });
    const matShrub = makeMat('mat_mud_shrub', 'primary_surface', { color: pal.foliage, roughness: 0.85, metalness: 0.02 });
    const matGlow = makeMat('mat_mud_glow', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.baked_clay;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mud_bedrock) matByName.mat_mud_bedrock.color.set(p.bedrock);
        if (matByName.mat_mud_cap) matByName.mat_mud_cap.color.set(p.cap);
        if (matByName.mat_mud_rock) matByName.mat_mud_rock.color.set(p.rock);
        if (matByName.mat_mud_shrub) matByName.mat_mud_shrub.color.set(p.foliage);
        if (matByName.mat_mud_glow) {
            matByName.mat_mud_glow.color.set(g);
            setDayEmissive(matByName.mat_mud_glow, g, 0.25);
            setNightEmissive(matByName.mat_mud_glow, g, 1.60);
        }
    });

    // Helper: Hexagon Points Generator (Pointy-Top, facing +Z)
    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    // Base Bedrock Skirt
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 1 });
    const skirtMesh = markNamedPart(makeMesh('mud_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    // Secondary Base Cap
    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.990), 0.05, 0.010, { axis: 'y', bevelSegments: 1 });
    const capMesh = markNamedPart(makeMesh('mud_biome_cap', capGeo, matCap));
    capMesh.position.set(0, -0.025, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Terraced layers for higher elevations
    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.R * (0.85 - (lv - 1) * 0.15);
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.01, 0.012, { axis: 'y', bevelSegments: 1 }));
        const tMesh = markNamedPart(makeMesh(`mud_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matCap : matRock));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // Prosedur: Membentuk Rekahan Tanah Kering (Mud Crack Segments)
    // Kami memecah heksagon kepada 5-6 kepingan berasingan (plates) yang direntangkan sedikit untuk menghasilkan rekahan di antaranya.
    const crackWidth = 0.015 + (crackSeverity * 0.005);
    const subRad = 0.36;

    // Menjana 6 pecahan segmen heksagon
    for (let i = 0; i < 6; i++) {
        const ang = i * (Math.PI / 3);
        const nextAng = (i + 1) * (Math.PI / 3);
        
        // Buat geometri "plate" berbentuk segi tiga tumpul
        const platePts = [
            [0, 0],
            [Math.cos(ang) * subRad, Math.sin(ang) * subRad],
            [Math.cos((ang + nextAng)*0.5) * (L.R * 0.82), Math.sin((ang + nextAng)*0.5) * (L.R * 0.82)],
            [Math.cos(nextAng) * subRad, Math.sin(nextAng) * subRad]
        ];

        const plateGeo = makeBeveledExtrude(platePts, 0.04, 0.008, { axis: 'y', bevelSegments: 1 });
        const plateMesh = makeMesh(`mud_plate_${i + 1}`, plateGeo, matCap);
        
        // Dorong keluar sedikit mengikut jejari untuk mendedahkan lurah/rekahan di bawahnya
        const pushX = Math.cos((ang + nextAng)*0.5) * crackWidth;
        const pushZ = Math.sin((ang + nextAng)*0.5) * crackWidth;
        plateMesh.position.set(pushX, L.topY, pushZ);
        animGroup.add(plateMesh);
        plateGeo.dispose();
    }

    // Fissure/Glow core di celah-celah rekahan
    if (nightMode) {
        const glowCoreGeo = makeBeveledExtrude(makeHexPts(L.R * 0.70), 0.01, 0.002, { axis: 'y', bevelSegments: 1 });
        const glowCoreMesh = makeMesh('mud_crack_glow_base', glowCoreGeo, matGlow, false);
        glowCoreMesh.position.set(0, L.topY - 0.015, 0);
        animGroup.add(glowCoreMesh);
        glowCoreGeo.dispose();
    }

    // Detail Tambahan: Batuan Kering & Serpihan Di Sisi Jubin
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.12, 0)));
    for (let j = 0; j < 3; j++) {
        const rAng = j * (Math.PI * 2 / 3) + 0.52;
        const rDist = 0.62 + (j % 2) * 0.12;
        const rx = Math.cos(rAng) * rDist;
        const rz = Math.sin(rAng) * rDist;

        const rockMesh = makeMesh(`arid_rock_${j + 1}`, rockGeo, matRock);
        rockMesh.position.set(rx, L.topY + 0.02, rz);
        rockMesh.scale.set(1.2 + (j * 0.15), 0.5 + (rand() * 0.4), 0.95);
        rockMesh.rotation.set((rand() - 0.5) * 0.4, rAng * 0.8, (rand() - 0.5) * 0.4);
        animGroup.add(rockMesh);
    }
    rockGeo.dispose();

    // Bush/Arid Shrub hiasan yang bersesuaian dengan tema gersang
    if (hasAridShrub) {
        const twigGeo = makeFaceted(new THREE.CylinderGeometry(0.008, 0.015, 0.16, 5));
        for (let k = 0; k < 4; k++) {
            const twigAng = (k / 4) * Math.PI * 2 + 0.25;
            const tx = Math.cos(twigAng) * 0.45;
            const tz = Math.sin(twigAng) * 0.45;
            
            // Bentuk sekumpulan ranting kecil yang kerdil
            const shrubMesh = makeMesh(`arid_shrub_stem_${k + 1}`, twigGeo, matShrub);
            shrubMesh.position.set(tx, L.topY + 0.07, tz);
            shrubMesh.rotation.set(0.25, twigAng, -0.3 + (rand() * 0.15));
            animGroup.add(shrubMesh);
        }
        twigGeo.dispose();
    }

    // Standard static socket setup
    addSocket('tile_center', animGroup, [0, L.topY + 0.02, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_mud_crack_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}