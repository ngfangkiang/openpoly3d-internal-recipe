// Asset: glowing_golden_seed_sprout | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'glowing_golden_seed_sprout',
    name: 'Glowing Golden Seed Sprout',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_buff'],
    sceneTags: ['seed', 'sprout', 'golden', 'glowing', 'magic', 'powerup', 'pickup', 'relic', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sproutHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.06 },
        leafStage: { type: 'select', group: 'structure', default: 'bloom', options: ['bud', 'sprout', 'bloom'] },
        hasAuraRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Radiant Golden Bloom',
            values: { rarity: 'legendary', accentColor: '', sproutHeight: 1.0, leafStage: 'bloom', hasAuraRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Dew Bud',
            values: { rarity: 'rare', accentColor: '', sproutHeight: 0.78, leafStage: 'bud', hasAuraRing: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign World-Seed',
            values: { rarity: 'legendary', accentColor: '', sproutHeight: 1.24, leafStage: 'bloom', hasAuraRing: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Nocturnal Sunburst',
            values: { rarity: 'epic', accentColor: '#FFCF40', sproutHeight: 1.06, leafStage: 'bloom', hasAuraRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Celestial Azure Sprout',
            values: { rarity: 'epic', accentColor: '#00E5FF', sproutHeight: 0.94, leafStage: 'sprout', hasAuraRing: false, nightMode: false, scale: 1.04 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'emerald_mana_crystal', 'ancient_moss_planter', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeVolumetricShellPair, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sproutHeight = clamp(options.sproutHeight, 0.78, 1.24, 1.0);
    const leafStage = pick(options.leafStage, ['bud', 'sprout', 'bloom'], 'bloom');
    const hasAuraRing = options.hasAuraRing !== undefined ? Boolean(options.hasAuraRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, sproutHeight, leafStage, hasAuraRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { leaf: '#7AD46A', husk: '#9C6B3F', brass: '#98A8B8', moss: '#3F7D42', core: '#5CFFB0' },
        epic: { leaf: '#F0C451', husk: '#8E5A32', brass: '#C8A252', moss: '#478642', core: '#FFE066' },
        legendary: { leaf: '#F6CA48', husk: '#A86E2E', brass: '#E0AE42', moss: '#529644', core: '#FFAE2B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        sproutHeight,
        rMound: 0.148 * S,
        moundH: 0.088 * S,
        rCollar: 0.156 * S,
        collarH: 0.026 * S,
        rEmblem: 0.024 * S,
        rHusk: 0.072 * S,
        huskH: 0.125 * S,
        coreY: 0.145 * S,
        rCore: 0.044 * S,
        stemBaseY: 0.128 * S,
        stemTopY: (0.155 + 0.215 * sproutHeight) * S,
        rStemBase: 0.021 * S,
        rStemTip: 0.011 * S,
        leafSpan: (0.135 + 0.032 * sproutHeight) * S,
        leafWidth: 0.056 * S,
        ringY: (0.145 + 0.105 * sproutHeight) * S,
        rRingInner: (0.188 + 0.022 * sproutHeight) * S,
        rRingTube: 0.0085 * S
    });

    const matSoil = makeMat('mat_sprout_soil', 'stone_mineral', {
        color: '#4F3B2B', roughness: 0.88, metalness: 0.0, microKind: 'stone'
    });
    const matPebble = makeMat('mat_sprout_pebble', 'stone_mineral', {
        color: '#7A828E', roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_sprout_moss', 'organic_skin', {
        color: pal.moss, roughness: 0.80, metalness: 0.02, aoMode: 'warm'
    });
    const matHusk = makeMat('mat_sprout_husk', 'wood_natural', {
        color: pal.husk, roughness: 0.62, metalness: 0.08, microKind: 'bark', aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_sprout_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.78, aoMode: 'warm',
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_sprout_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_sprout_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matHalo = makeMat('mat_sprout_halo', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.0,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matVein = makeMat('mat_sprout_vein', 'emissive_core', {
        color: '#FFF6D6', roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matDew = makeMat('mat_sprout_dew', 'glass_clear', {
        color: '#E6F9FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });

    const matEmblemDecal = makeCanvasDecal('mat_sprout_emblem_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B2816';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F6CA48';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3B0';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.quadraticCurveTo(cx + r * 0.36, cy - r * 0.08, cx, cy + r * 0.48);
        ctx.quadraticCurveTo(cx - r * 0.36, cy - r * 0.08, cx, cy - r * 0.52);
        ctx.fill();
        ctx.strokeStyle = '#FF9E2C';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.46);
        ctx.lineTo(cx, cy - r * 0.36);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.40 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_sprout_leaf) matByName.mat_sprout_leaf.color.set(p.leaf);
        if (matByName.mat_sprout_husk) matByName.mat_sprout_husk.color.set(p.husk);
        if (matByName.mat_sprout_brass) matByName.mat_sprout_brass.color.set(p.brass);
        if (matByName.mat_sprout_moss) matByName.mat_sprout_moss.color.set(p.moss);
        if (matByName.mat_sprout_core) {
            matByName.mat_sprout_core.color.set(g);
            setDayEmissive(matByName.mat_sprout_core, g, 0.48);
            setNightEmissive(matByName.mat_sprout_core, g, 1.55);
        }
        if (matByName.mat_sprout_halo) {
            matByName.mat_sprout_halo.color.set(g);
            setDayEmissive(matByName.mat_sprout_halo, g, 0.40);
            setNightEmissive(matByName.mat_sprout_halo, g, 1.25);
        }
        if (matByName.mat_sprout_vein) {
            setDayEmissive(matByName.mat_sprout_vein, g, 0.32);
            setNightEmissive(matByName.mat_sprout_vein, g, 1.35);
        }
    });

    // 1. Grounded Earthen Mound, Moss Cushions, Pebbles & Gilded Relic Collar
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound * 0.94, 0],
        [L.rMound, L.moundH * 0.24],
        [L.rMound * 0.88, L.moundH * 0.68],
        [L.rMound * 0.56, L.moundH * 0.96],
        [0, L.moundH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('seed_soil_mound', moundGeo, matSoil)));
    moundGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCollar * 0.96, 0],
        [L.rCollar, L.collarH * 0.35],
        [L.rCollar * 0.98, L.collarH * 0.85],
        [L.rMound * 0.90, L.collarH],
        [L.rMound * 0.84, L.collarH * 0.25],
        [0, L.collarH * 0.18]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('seed_base_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`seed_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * L.rCollar * 0.99, L.collarH * 0.52, Math.sin(a) * L.rCollar * 0.99);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const emblemPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        emblemPts.push([Math.cos(a) * L.rEmblem, Math.sin(a) * L.rEmblem]);
    }
    const emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(emblemPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const emblemMesh = makeMesh('seed_front_emblem', emblemGeo, matBrass);
    emblemMesh.position.set(0, L.collarH * 0.85, L.rCollar * 0.96);
    animGroup.add(emblemMesh);
    emblemGeo.dispose();

    mountSurfaceDecal('seed_emblem_decal', emblemMesh, matEmblemDecal, [L.rEmblem * 1.48, L.rEmblem * 1.48], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const mossSpecs = [
        [0.072, 0.064, 0.056, 0.044, 1.25, 0.62, 1.05],
        [-0.078, 0.060, 0.046, 0.040, 1.15, 0.58, 1.10],
        [0.058, 0.058, -0.074, 0.046, 1.30, 0.60, 1.00],
        [-0.064, 0.062, -0.066, 0.042, 1.20, 0.64, 1.08]
    ];
    for (const [idx, spec] of mossSpecs.entries()) {
        const [mx, my, mz, rB, sx, sy, sz] = spec;
        const mGeo = makeSmoothBlob(rB * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + idx * 7 });
        const mMesh = makeMesh(`seed_moss_cushion_${idx + 1}`, mGeo, matMoss);
        mMesh.position.set(mx * S, my * S, mz * S);
        mMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(mMesh);
        mGeo.dispose();
    }

    const pebbleSpecs = [
        [0.102, 0.036, 0.048, 0.018, 1.2, 0.72, 0.92],
        [-0.095, 0.038, -0.054, 0.020, 1.1, 0.68, 1.15],
        [0.022, 0.042, -0.104, 0.016, 1.25, 0.70, 0.88]
    ];
    for (const [idx, spec] of pebbleSpecs.entries()) {
        const [px, py, pz, rP, sx, sy, sz] = spec;
        const pGeo = makeFaceted(makeSmoothBlob(rP * S, { wSeg: 7, hSeg: 5, amp: 0.12, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + idx * 5 }));
        const pMesh = makeMesh(`seed_pebble_${idx + 1}`, pGeo, matPebble);
        pMesh.position.set(px * S, py * S, pz * S);
        pMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    // 2. Root Cup & Parted Golden Seed Husk Halves
    const rootCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.moundH * 0.55],
        [L.rHusk * 0.92, L.moundH * 0.62],
        [L.rHusk * 1.06, L.moundH * 1.12],
        [L.rHusk * 0.84, L.moundH * 1.28],
        [0, L.moundH * 1.10]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('seed_root_cup', rootCupGeo, matBrass)));
    rootCupGeo.dispose();

    const huskGeo = makeLatheProfile([
        [0, 0],
        [L.rHusk * 0.58, L.huskH * 0.12],
        [L.rHusk * 0.95, L.huskH * 0.44],
        [L.rHusk * 0.82, L.huskH * 0.78],
        [L.rHusk * 0.36, L.huskH * 0.96],
        [0, L.huskH]
    ], 14, [0.54, 1.0, 0.88]);

    const trimPts = [
        [0, L.huskH * 0.10, L.rHusk * 0.68],
        [0, L.huskH * 0.46, L.rHusk * 0.92],
        [0, L.huskH * 0.82, L.rHusk * 0.64],
        [0, L.huskH * 0.98, L.rHusk * 0.12]
    ];
    const huskTrimGeo = makeTaperedTube(trimPts, [0.008 * S, 0.010 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'd_trim' });

    for (const [sgn, tag] of [[1, 'left'], [-1, 'right']]) {
        const huskMesh = markNamedPart(makeMesh(`seed_husk_${tag}`, huskGeo, matHusk));
        huskMesh.position.set(sgn * 0.022 * S, L.moundH * 0.82, 0);
        huskMesh.rotation.set(0.04 * sgn, 0, -sgn * 0.36);
        animGroup.add(huskMesh);

        const trimMesh = makeMesh(`seed_husk_trim_${tag}`, huskTrimGeo, matBrass);
        trimMesh.position.set(sgn * 0.022 * S, L.moundH * 0.82, 0);
        trimMesh.rotation.set(0.04 * sgn, 0, -sgn * 0.36);
        animGroup.add(trimMesh);
    }
    huskGeo.dispose();
    huskTrimGeo.dispose();

    // 3. Glowing Energy Seed Heart (core_pivot)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.1 }
    });
    markNamedPart(corePivot);

    const coreCrystalGeo = makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.18],
        [L.rCore * 0.72, -L.rCore * 0.48],
        [L.rCore, 0.0],
        [L.rCore * 0.78, L.rCore * 0.62],
        [0, L.rCore * 1.28]
    ], 8));
    const corePair = makeVolumetricShellPair('seed_energy_core', coreCrystalGeo, matCore, matHalo, {
        coreScale: 0.84,
        gltfSafeOpaqueCore: true
    });
    corePivot.add(corePair.group);
    coreCrystalGeo.dispose();

    // 4. Living Golden Stem & Hero Cotyledon Leaves
    const stemPts = [
        [0, L.stemBaseY, 0],
        [-0.008 * S, L.stemBaseY + (L.stemTopY - L.stemBaseY) * 0.34, 0.006 * S],
        [0.010 * S, L.stemBaseY + (L.stemTopY - L.stemBaseY) * 0.70, -0.005 * S],
        [0.002 * S, L.stemTopY, 0.003 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [L.rStemBase, L.rStemBase * 0.82, L.rStemTip * 1.22, L.rStemTip], 14, 10);
    animGroup.add(markNamedPart(makeMesh('sprout_main_stem', stemGeo, matLeaf)));
    stemGeo.dispose();

    const nodeY = L.stemBaseY + (L.stemTopY - L.stemBaseY) * 0.52;
    const stemNodeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, nodeY - 0.010 * S],
        [L.rStemBase * 1.18, nodeY - 0.005 * S],
        [L.rStemBase * 1.24, nodeY + 0.004 * S],
        [0, nodeY + 0.011 * S]
    ], 12));
    animGroup.add(makeMesh('sprout_stem_node', stemNodeGeo, matBrass));
    stemNodeGeo.dispose();

    const leafProfile = [
        [0.32, 0.0],
        [0.24, 0.42],
        [0.06, 0.92],
        [-0.14, 1.0],
        [-0.26, 0.48],
        [-0.30, 0.0],
        [-0.26, -0.48],
        [-0.14, -1.0],
        [0.06, -0.92],
        [0.24, -0.42]
    ];

    const buildLeafAssembly = (namePrefix, origin, dirX, dirZ, span, width, archH, droopY, twistDeg) => {
        const lenXZ = Math.hypot(dirX, dirZ) || 1;
        const ux = dirX / lenXZ;
        const uz = dirZ / lenXZ;
        const pathPts = [
            [origin[0], origin[1], origin[2]],
            [origin[0] + ux * span * 0.30, origin[1] + archH * 0.86, origin[2] + uz * span * 0.30],
            [origin[0] + ux * span * 0.68, origin[1] + archH * 0.96, origin[2] + uz * span * 0.68],
            [origin[0] + ux * span, origin[1] + archH - droopY, origin[2] + uz * span]
        ];
        const stations = [
            { t: 0.0, profile: leafProfile, scaleX: 0.009 * S, scaleY: width * 0.22, twistDeg: 0 },
            { t: 0.28, profile: leafProfile, scaleX: 0.012 * S, scaleY: width * 0.88, twistDeg: twistDeg * 0.4 },
            { t: 0.64, profile: leafProfile, scaleX: 0.010 * S, scaleY: width * 1.0, twistDeg: twistDeg * 0.8 },
            { t: 0.92, profile: leafProfile, scaleX: 0.006 * S, scaleY: width * 0.38, twistDeg },
            { t: 1.0, profile: leafProfile, scaleX: 0.002 * S, scaleY: width * 0.06, twistDeg }
        ];
        const lGeo = makeLoftSurface(pathPts, stations, {
            tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], smoothCapNormals: true
        });
        animGroup.add(markNamedPart(makeMesh(namePrefix, lGeo, matLeaf)));
        lGeo.dispose();

        const veinPts = pathPts.map(([vx, vy, vz], idx) => [vx, vy + (idx === 0 ? 0.004 : idx === 3 ? 0.002 : 0.0065) * S, vz]);
        const vGeo = makeTaperedTube(veinPts, [0.0055 * S, 0.005 * S, 0.0038 * S, 0.0018 * S], 10, 6);
        animGroup.add(makeMesh(`${namePrefix}_vein`, vGeo, matVein, false));
        vGeo.dispose();
        return pathPts;
    };

    const topOrigin = [0.002 * S, L.stemTopY - 0.008 * S, 0.003 * S];
    const leafLPts = buildLeafAssembly('sprout_leaf_l', topOrigin, 0.94, 0.24, L.leafSpan * 1.06, L.leafWidth * 1.04, 0.056 * S, 0.036 * S, 10);
    const leafRPts = buildLeafAssembly('sprout_leaf_r', topOrigin, -0.92, -0.20, L.leafSpan * 0.92, L.leafWidth * 0.94, 0.044 * S, 0.042 * S, -12);

    // 5. Structural Growth Stage (bud | sprout | bloom)
    if (leafStage === 'bud') {
        const budGeo = makeLatheProfile([
            [0, L.stemTopY - 0.006 * S],
            [0.022 * S, L.stemTopY + 0.018 * S],
            [0.018 * S, L.stemTopY + 0.046 * S],
            [0, L.stemTopY + 0.064 * S]
        ], 12);
        const budMesh = markNamedPart(makeMesh('sprout_apical_bud', budGeo, matCore, false));
        budMesh.position.set(0.002 * S, 0, 0.003 * S);
        animGroup.add(budMesh);
        budGeo.dispose();
    } else {
        const nodeOrigin = [0.002 * S, nodeY + 0.002 * S, 0.001 * S];
        buildLeafAssembly('sprout_subleaf_1', nodeOrigin, 0.35, 0.94, L.leafSpan * 0.56, L.leafWidth * 0.58, 0.026 * S, 0.020 * S, 8);
        buildLeafAssembly('sprout_subleaf_2', nodeOrigin, -0.40, -0.92, L.leafSpan * 0.52, L.leafWidth * 0.54, 0.022 * S, 0.018 * S, -8);

        if (leafStage === 'sprout') {
            const tipBudGeo = makeLatheProfile([
                [0, L.stemTopY - 0.005 * S],
                [0.019 * S, L.stemTopY + 0.022 * S],
                [0.014 * S, L.stemTopY + 0.054 * S],
                [0, L.stemTopY + 0.072 * S]
            ], 12);
            const tipBud = markNamedPart(makeMesh('sprout_nectar_bud', tipBudGeo, matCore, false));
            tipBud.position.set(0.002 * S, 0, 0.003 * S);
            animGroup.add(tipBud);
            tipBudGeo.dispose();
        } else {
            const stamenGeo = makeFaceted(new THREE.SphereGeometry(0.024 * S, 10, 8));
            const stamenMesh = markNamedPart(makeMesh('sprout_stamen_orb', stamenGeo, matCore, false));
            stamenMesh.position.set(0.002 * S, L.stemTopY + 0.026 * S, 0.003 * S);
            animGroup.add(stamenMesh);
            stamenGeo.dispose();

            for (let i = 0; i < 3; i++) {
                const ang = (i * 2 * Math.PI) / 3 + 0.35;
                buildLeafAssembly(
                    `sprout_bloom_petal_${i + 1}`,
                    [0.002 * S, L.stemTopY + 0.004 * S, 0.003 * S],
                    Math.cos(ang),
                    Math.sin(ang),
                    0.058 * S,
                    0.026 * S,
                    0.044 * S,
                    0.008 * S,
                    6
                );
            }

            const dewGeo = makeLatheProfile([
                [0, 0],
                [0.011 * S, 0.004 * S],
                [0.012 * S, 0.011 * S],
                [0.007 * S, 0.019 * S],
                [0, 0.023 * S]
            ], 10);
            const dew1 = makeMesh('sprout_dewdrop_1', dewGeo, matDew, false);
            dew1.position.set(leafLPts[2][0], leafLPts[2][1] + 0.007 * S, leafLPts[2][2] + 0.010 * S);
            animGroup.add(dew1);

            const dew2 = makeMesh('sprout_dewdrop_2', dewGeo, matDew, false);
            dew2.position.set(leafRPts[1][0], leafRPts[1][1] + 0.007 * S, leafRPts[1][2] - 0.008 * S);
            dew2.scale.setScalar(0.84);
            animGroup.add(dew2);
            dewGeo.dispose();
        }
    }

    // 6. Optional Orbiting Golden Relic Aura Ring (ring_1_pivot)
    if (hasAuraRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
        });
        markNamedPart(ring1Pivot);

        const ringOffset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.22, 0, -0.14], pos: [0, 0, 0] });

        const ringPts = [];
        const ringSeg = 28;
        for (let i = 0; i < ringSeg; i++) {
            const a = (i / ringSeg) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
        }
        const ringGeo = makeTaperedTube(ringPts, L.rRingTube, ringSeg, 8, { closed: true, profile: 'd_trim', normalHint: [0, 1, 0] });
        const ringMesh = markNamedPart(makeMesh('sprout_aura_ring', ringGeo, matBrass, false));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const gemGeo = makeFaceted(makeLatheProfile([
            [0, -0.016 * S],
            [0.011 * S, 0],
            [0, 0.018 * S]
        ], 6));
        for (let i = 0; i < 3; i++) {
            const a = (i * 2 * Math.PI) / 3;
            const gem = makeMesh(`sprout_aura_gem_${i + 1}`, gemGeo, matCore, false);
            gem.position.set(Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner);
            gem.userData.allowFloat = true;
            ringOffset.add(gem);
        }
        gemGeo.dispose();

        const pollenGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (let i = 0; i < 3; i++) {
            const a = ((i + 0.5) * 2 * Math.PI) / 3;
            const pR = L.rRingInner * 0.86;
            const pY = (i - 1) * 0.036 * S;
            const pollen = makeMesh(`sprout_pollen_${i + 1}`, pollenGeo, matCore, false);
            pollen.position.set(Math.cos(a) * pR, pY, Math.sin(a) * pR);
            pollen.userData.allowFloat = true;
            ringOffset.add(pollen);
        }
        pollenGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_seed_sprout_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}