// Asset: rts_gold_vein | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Sculpted RTS harvestable gold ore outcrop with faceted motherlode spires, molten seams, and optional survey mining rig.
// Vinyl-chibi miniature diorama silhouette with high-contrast stone-to-gold PBR ladder and 360-degree top-down readability.

export const meta = {
    id: 'rts_gold_vein',
    name: 'RTS Gold Vein',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_node', 'harvestable', 'night_glow', 'equippable_sockets'],
    sceneTags: ['rts', 'gold', 'vein', 'mineral', 'ore', 'resource_node', 'rock', 'mining', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_gold', options: ['sun_gold', 'obsidian_gilt', 'crystal_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        richness: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        hasMiningRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rich Sun-Gold Vein', values: { colorway: 'sun_gold', accentColor: '', richness: 1.0, hasMiningRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Depleted Ore Patch', values: { colorway: 'sun_gold', accentColor: '', richness: 0.75, hasMiningRig: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Motherlode', values: { colorway: 'obsidian_gilt', accentColor: '', richness: 1.3, hasMiningRig: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Beacon Vein', values: { colorway: 'crystal_amber', accentColor: '#FFBE3B', richness: 1.15, hasMiningRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Untouched Lode', values: { colorway: 'obsidian_gilt', accentColor: '#FFD54F', richness: 1.25, hasMiningRig: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_crystal_cluster', 'rts_supply_depot', 'rts_harvester_drone', 'rts_defense_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_gold', 'obsidian_gilt', 'crystal_amber'], 'sun_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const richness = clamp(options.richness, 0.7, 1.35, 1.0);
    const hasMiningRig = options.hasMiningRig !== undefined ? Boolean(options.hasMiningRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, richness, hasMiningRig, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sun_gold: {
            soil: '#786855', rock: '#69727E', rockDark: '#4B525C',
            gold: '#F0B830', goldRich: '#FFD24D', glow: '#FFAA2B',
            iron: '#3C434D', wood: '#8B5E34', grass: '#5C9E48'
        },
        obsidian_gilt: {
            soil: '#5A5550', rock: '#414752', rockDark: '#2C313A',
            gold: '#E5A825', goldRich: '#FFC93C', glow: '#FF9E2C',
            iron: '#2F353E', wood: '#6E4726', grass: '#4D8A44'
        },
        crystal_amber: {
            soil: '#7E6A52', rock: '#6F6863', rockDark: '#4F4A46',
            gold: '#F2A92C', goldRich: '#FFCC54', glow: '#FFBE3B',
            iron: '#454C56', wood: '#96663B', grass: '#67A348'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        richness,
        plinthW: 3.15 * S,
        plinthH: 0.24 * S,
        plinthD: 2.85 * S,
        collarW: 2.72 * S,
        collarH: 0.16 * S,
        collarD: 2.42 * S,
        rockBaseY: 0.28 * S,
        rockH: (1.42 + 0.36 * richness) * S,
        peakTopY: (0.28 + 1.56 + 0.42 * richness) * S,
        beaconH: 1.72 * S,
        crateW: 0.64 * S,
        crateH: 0.44 * S,
        crateD: 0.50 * S
    });

    const matSoil = makeMat('mat_vein_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_vein_rock', 'primary_surface', {
        color: pal.rock, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_vein_rock_dark', 'secondary_trim', {
        color: pal.rockDark, roughness: 0.88, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matGold = makeMat('mat_vein_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        clearcoat: 0.24, clearcoatRoughness: 0.22, aoMode: 'warm'
    });
    const matGoldBright = makeMat('mat_vein_gold_bright', 'metal_hardware', {
        color: pal.goldRich, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92,
        clearcoat: 0.32, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matIron = makeMat('mat_rig_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.86
    });
    const matWood = makeMat('mat_rig_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matGlow = makeMat('mat_vein_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, baseColor: '#3E7535', tipColor: pal.grass, seed: 41
    });
    const matGrass = makeMat('mat_vein_grass', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.82, metalness: 0.02, aoBottom: 0.48
    });

    const plaqueMat = makeCanvasDecal('mat_rts_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B33';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#F0B830';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#F0B830';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 68, h - 96);
            ctx2d.lineTo(i * 68 + 34, h - 96);
            ctx2d.lineTo(i * 68 + 10, h - 34);
            ctx2d.lineTo(i * 68 - 24, h - 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFD966';
        ctx2d.font = 'bold 124px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AU-79', w * 0.5, h * 0.36, w - 76);
        ctx2d.fillStyle = '#D8E2EC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('GOLD NODE', w * 0.5, h * 0.62, w - 76);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vein_soil) matByName.mat_vein_soil.color.set(p.soil);
        if (matByName.mat_vein_rock) matByName.mat_vein_rock.color.set(p.rock);
        if (matByName.mat_vein_rock_dark) matByName.mat_vein_rock_dark.color.set(p.rockDark);
        if (matByName.mat_vein_gold) matByName.mat_vein_gold.color.set(p.gold);
        if (matByName.mat_vein_gold_bright) matByName.mat_vein_gold_bright.color.set(p.goldRich);
        if (matByName.mat_rig_iron) matByName.mat_rig_iron.color.set(p.iron);
        if (matByName.mat_rig_wood) matByName.mat_rig_wood.color.set(p.wood);
        if (matByName.mat_vein_glow) {
            matByName.mat_vein_glow.color.set(g);
            setDayEmissive(matByName.mat_vein_glow, g, 0.20);
            setNightEmissive(matByName.mat_vein_glow, g, 1.48);
        }
    });

    // ---- 1. Grounded Earthen Diorama Plinth ----
    const baseColliders = [];
    const earthBase = markNamedPart(makeMesh(
        'vein_earth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.11 * S, 2, 2.35, 0.90),
        matSoil
    ));
    earthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(earthBase);
    baseColliders.push(earthBase);

    const earthCollar = makeMesh(
        'vein_earth_collar',
        makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.07 * S, 2, 2.4, 0.88),
        matRockDark
    );
    earthCollar.position.set(-0.04 * S, L.plinthH + L.collarH * 0.5 - 0.03 * S, -0.05 * S);
    animGroup.add(earthCollar);
    baseColliders.push(earthCollar);

    // ---- 2. Sculpted Chiseled Host Rock Outcrop (Implicit Blob + Faceted Highlight) ----
    const outcropColliders = [];
    const rScale = 0.88 + 0.16 * richness;
    const heroRockRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.52 * S * rScale, -0.04 * S], rx: 0.78 * S, ry: 0.74 * S * rScale, rz: 0.68 * S },
        { op: 'add', pos: [-0.36 * S, 0.34 * S, 0.12 * S], rx: 0.54 * S, ry: 0.48 * S, rz: 0.50 * S },
        { op: 'add', pos: [0.42 * S, 0.40 * S * rScale, -0.18 * S], rx: 0.56 * S, ry: 0.58 * S * rScale, rz: 0.48 * S },
        { op: 'add', pos: [0.08 * S, 0.86 * S * rScale, -0.14 * S], rx: 0.46 * S, ry: 0.54 * S * rScale, rz: 0.42 * S },
        { op: 'add', pos: [-0.18 * S, 0.30 * S, -0.44 * S], rx: 0.50 * S, ry: 0.44 * S, rz: 0.44 * S },
        { op: 'sub', pos: [0.06 * S, 0.72 * S * rScale, 0.42 * S], r: 0.28 * S, k: 0.12 }
    ], { resolution: 22, blend: 0.18, noiseAmp: 0.038, noiseFreq: 2.3, seed: 79 });
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(heroRockRaw), 0.16, 0.35);
    const heroRock = markNamedPart(makeMesh('vein_hero_rock', heroRockGeo, matRock));
    heroRock.position.set(0, L.rockBaseY - 0.06 * S, -0.02 * S);
    animGroup.add(heroRock);
    outcropColliders.push(heroRock);

    const boulderSpecs = [
        ['vein_boulder_fl', -0.82 * S, 0.24 * S, 0.56 * S, 0.42 * S, [1.22, 0.78, 1.04], 0.14, -0.18, matRockDark, 11],
        ['vein_boulder_fr', 0.84 * S, 0.23 * S, 0.52 * S, 0.36 * S, [1.18, 0.74, 0.96], -0.12, 0.22, matRock, 17],
        ['vein_boulder_back', -0.48 * S, 0.28 * S, -0.78 * S, 0.46 * S, [1.28, 0.86, 1.06], -0.16, -0.12, matRockDark, 23],
        ['vein_boulder_rear_r', 0.68 * S, 0.25 * S, -0.66 * S, 0.38 * S, [1.14, 0.82, 1.08], 0.10, 0.16, matRock, 29]
    ];
    for (const [bName, bx, by, bz, rBld, sc, rx, rz, bMat, bSeed] of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rBld, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.1,
            scaleX: sc[0], scaleY: sc[1], scaleZ: sc[2], seed: bSeed
        })), 0.14, 0.38);
        const bMesh = makeMesh(bName, bGeo, bMat);
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set(rx + (rand() - 0.5) * 0.06, rand() * Math.PI * 2, rz + (rand() - 0.5) * 0.06);
        animGroup.add(bMesh);
        baseColliders.push(bMesh);
    }

    // ---- 3. Hero Faceted Gold Ore Spires (Motherlode Crown) ----
    const spireSpecs = [
        ['gold_spire_crown', 0.04 * S, L.rockBaseY + 0.72 * S * rScale, -0.06 * S, 0.24 * S, (0.92 * richness) * S, 0.14, 0.22, -0.12, matGoldBright],
        ['gold_spire_front_l', -0.26 * S, L.rockBaseY + 0.44 * S * rScale, 0.28 * S, 0.20 * S, (0.76 * richness) * S, 0.34, -0.42, 0.24, matGold],
        ['gold_spire_front_r', 0.32 * S, L.rockBaseY + 0.48 * S * rScale, 0.22 * S, 0.19 * S, (0.72 * richness) * S, 0.30, 0.55, -0.28, matGoldBright],
        ['gold_spire_side_l', -0.52 * S, L.rockBaseY + 0.32 * S, -0.04 * S, 0.17 * S, (0.62 * richness) * S, 0.12, -1.10, 0.44, matGold],
        ['gold_spire_side_r', 0.54 * S, L.rockBaseY + 0.36 * S, -0.18 * S, 0.18 * S, (0.68 * richness) * S, -0.18, 0.92, -0.40, matGold],
        ['gold_spire_back', -0.06 * S, L.rockBaseY + 0.54 * S * rScale, -0.38 * S, 0.19 * S, (0.74 * richness) * S, -0.38, 0.18, 0.10, matGoldBright]
    ];
    for (const [sName, sx, sy, sz, rSpire, hSpire, rx, ry, rz, sMat] of spireSpecs) {
        const latheRaw = makeLatheProfile([
            [0, -0.14 * S],
            [rSpire * 0.84, -0.08 * S],
            [rSpire, hSpire * 0.18],
            [rSpire * 0.88, hSpire * 0.68],
            [rSpire * 0.42, hSpire * 0.90],
            [0, hSpire]
        ], 6, [1.0, 1.0, 0.86]);
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(latheRaw), 0.18, 0.32);
        const spire = markNamedPart(makeMesh(sName, sGeo, sMat));
        spire.position.set(sx, sy, sz);
        spire.rotation.set(rx, ry, rz);
        animGroup.add(spire);
        outcropColliders.push(spire);
    }

    // ---- 4. Embedded Molten Gold Seam Ribbons (360-degree Ore Readability) ----
    const seamConfigs = [
        [
            'gold_seam_front',
            [
                [-0.44 * S, L.rockBaseY + 0.08 * S, 0.52 * S],
                [-0.18 * S, L.rockBaseY + 0.38 * S, 0.56 * S],
                [0.12 * S, L.rockBaseY + 0.62 * S * rScale, 0.36 * S],
                [0.36 * S, L.rockBaseY + 0.42 * S, 0.46 * S]
            ],
            [0.055 * S, 0.085 * S * richness, 0.095 * S * richness, 0.050 * S]
        ],
        [
            'gold_seam_left',
            [
                [-0.74 * S, L.rockBaseY + 0.06 * S, 0.16 * S],
                [-0.64 * S, L.rockBaseY + 0.34 * S, -0.08 * S],
                [-0.40 * S, L.rockBaseY + 0.64 * S * rScale, -0.18 * S]
            ],
            [0.055 * S, 0.082 * S * richness, 0.058 * S]
        ],
        [
            'gold_seam_right',
            [
                [0.72 * S, L.rockBaseY + 0.08 * S, 0.08 * S],
                [0.64 * S, L.rockBaseY + 0.40 * S, -0.12 * S],
                [0.34 * S, L.rockBaseY + 0.68 * S * rScale, -0.22 * S]
            ],
            [0.055 * S, 0.086 * S * richness, 0.056 * S]
        ],
        [
            'gold_seam_back',
            [
                [-0.36 * S, L.rockBaseY + 0.10 * S, -0.62 * S],
                [0.02 * S, L.rockBaseY + 0.46 * S, -0.58 * S],
                [0.38 * S, L.rockBaseY + 0.24 * S, -0.52 * S]
            ],
            [0.052 * S, 0.088 * S * richness, 0.052 * S]
        ]
    ];
    for (const [smName, pts, radii] of seamConfigs) {
        const smGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(pts, radii, 10, 6, {
            profile: 'd_trim', aspect: 0.72, capEnds: true
        })), 0.16, 0.36);
        const smMesh = makeMesh(smName, smGeo, matGold);
        animGroup.add(smMesh);
    }

    // ---- 5. Localized Shimmering Heart Crystals (<= 10% Emissive Accent) ----
    const coreSpecs = [
        ['gold_core_front', 0.06 * S, L.rockBaseY + 0.56 * S * rScale, 0.30 * S, 0.085 * S, 0.34 * S * richness, 0.42, 0.12, -0.10],
        ['gold_core_top', -0.12 * S, L.rockBaseY + 0.84 * S * rScale, 0.06 * S, 0.075 * S, 0.30 * S * richness, 0.16, -0.45, 0.22],
        ['gold_core_back', 0.14 * S, L.rockBaseY + 0.48 * S * rScale, -0.40 * S, 0.070 * S, 0.26 * S * richness, -0.46, 0.30, -0.18]
    ];
    for (const [cName, cx, cy, cz, rCore, hCore, rx, ry, rz] of coreSpecs) {
        const coreGeo = makeFaceted(makeLatheProfile([
            [0, -0.06 * S],
            [rCore, hCore * 0.24],
            [rCore * 0.78, hCore * 0.72],
            [0, hCore]
        ], 6));
        const coreMesh = makeMesh(cName, coreGeo, matGlow, false);
        coreMesh.position.set(cx, cy, cz);
        coreMesh.rotation.set(rx, ry, rz);
        animGroup.add(coreMesh);
    }

    // ---- 6. Ground-Scattered Gold Nuggets & Foliage Clumps ----
    const nuggetGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, {
        wSeg: 6, hSeg: 5, amp: 0.18, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 53
    })), 0.16, 0.34);
    const nuggetPositions = [
        [0.42 * S, L.plinthH + 0.04 * S, 0.88 * S, 1.15],
        [-0.28 * S, L.plinthH + 0.04 * S, 0.96 * S, 0.95],
        [0.98 * S, L.plinthH + 0.04 * S, 0.12 * S, 1.05],
        [-0.96 * S, L.plinthH + 0.04 * S, -0.34 * S, 0.90],
        [0.24 * S, L.plinthH + 0.04 * S, -0.94 * S, 1.08]
    ];
    for (let i = 0; i < nuggetPositions.length; i++) {
        const [nx, ny, nz, nSc] = nuggetPositions[i];
        const nug = makeMesh(`gold_nugget_${i + 1}`, nuggetGeo, i % 2 === 0 ? matGoldBright : matGold);
        nug.position.set(nx, ny, nz);
        nug.scale.setScalar(nSc);
        nug.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI * 2, (rand() - 0.5) * 0.3);
        animGroup.add(nug);
    }
    nuggetGeo.dispose();

    const grassPositions = [
        [1.12 * S, L.plinthH - 0.02 * S, 0.72 * S],
        [-1.14 * S, L.plinthH - 0.02 * S, 0.16 * S],
        [0.64 * S, L.plinthH - 0.02 * S, -1.02 * S]
    ];
    for (let i = 0; i < grassPositions.length; i++) {
        const [gx, gy, gz] = grassPositions[i];
        const clump = makeGroundFoliageClump(`vein_grass_${i + 1}`, matGrass, {
            blades: 5, width: 0.24 * S, height: 0.26 * S, tiltDeg: 26
        });
        clump.position.set(gx, gy, gz);
        clump.rotation.y = rand() * Math.PI * 2;
        animGroup.add(clump);
    }

    // ---- 7. Optional RTS Mining Survey Rig & Harvesting Props (Structure Knob) ----
    if (hasMiningRig) {
        // A. Right-Rear Tactical Survey Beacon Mast (clamped strictly inside plinth)
        const bX = 0.96 * S, bZ = -0.78 * S;
        const padY = L.plinthH;
        const beaconPad = markNamedPart(makeMesh(
            'survey_beacon_pad',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.14 * S, 0.46 * S, 0.03 * S, 2, 2.5, 0.88)),
            matIron
        ));
        beaconPad.position.set(bX, padY + 0.05 * S, bZ);
        animGroup.add(beaconPad);

        const mastTopY = padY + L.beaconH;
        makeStrutBetween(
            'survey_beacon_mast',
            [bX, padY + 0.08 * S, bZ],
            [bX - 0.06 * S, mastTopY, bZ + 0.04 * S],
            [0.052 * S, 0.036 * S],
            matIron,
            { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            'survey_beacon_brace',
            [bX - 0.28 * S, padY + 0.14 * S, bZ + 0.20 * S],
            [bX - 0.04 * S, padY + L.beaconH * 0.56, bZ + 0.02 * S],
            0.026 * S,
            matIron,
            { parent: animGroup, embed: 0.04 * S }
        );

        const beaconBody = markNamedPart(makeMesh(
            'survey_beacon_housing',
            makeRoundedBox(0.24 * S, 0.26 * S, 0.24 * S, 0.03 * S, 2, 2.5),
            matIron
        ));
        beaconBody.position.set(bX - 0.06 * S, mastTopY + 0.08 * S, bZ + 0.04 * S);
        animGroup.add(beaconBody);

        const beaconLens = makeMesh(
            'survey_beacon_lens',
            makeLatheProfile([
                [0, -0.07 * S],
                [0.095 * S, -0.05 * S],
                [0.095 * S, 0.05 * S],
                [0, 0.07 * S]
            ], 12),
            matGlow,
            false
        );
        beaconLens.position.set(bX - 0.06 * S, mastTopY + 0.24 * S, bZ + 0.04 * S);
        animGroup.add(beaconLens);

        const beaconCap = makeMesh(
            'survey_beacon_cap',
            makeRoundedBox(0.28 * S, 0.06 * S, 0.28 * S, 0.02 * S, 2, 2.5),
            matGold
        );
        beaconCap.position.set(bX - 0.06 * S, mastTopY + 0.32 * S, bZ + 0.04 * S);
        animGroup.add(beaconCap);

        // Tactical AU-79 Survey Plaque bolted onto the mast facing +Z
        const plaqueHost = markNamedPart(makeMesh(
            'survey_plaque_board',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.44 * S, 0.06 * S, 0.018 * S, 2, 2.5)),
            matIron
        ));
        plaqueHost.position.set(bX - 0.04 * S, padY + L.beaconH * 0.62, bZ + 0.08 * S);
        animGroup.add(plaqueHost);

        mountSurfaceDecal('survey_plaque_decal', plaqueHost, plaqueMat, [0.38 * S, 0.36 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // B. Front-Left Timber Ore Crate filled with Harvested Gold (clamped inside plinth)
        const cX = -0.92 * S, cZ = 0.78 * S;
        const crateBox = markNamedPart(makeMesh(
            'mining_ore_crate',
            makeRecessedPanel(L.crateW, L.crateH, L.crateD, 0.065 * S, 0.14 * S, 0.018 * S, { upAxis: '+y' }),
            matWood
        ));
        crateBox.position.set(cX, L.plinthH + L.crateH * 0.5 - 0.02 * S, cZ);
        crateBox.rotation.y = 0.34;
        animGroup.add(crateBox);

        const crateBand = makeMesh(
            'mining_crate_band',
            makeRoundedBox(L.crateW + 0.024 * S, 0.07 * S, L.crateD + 0.024 * S, 0.014 * S, 1, 2.5),
            matIron
        );
        crateBand.position.set(cX, L.plinthH + L.crateH * 0.28, cZ);
        crateBand.rotation.y = 0.34;
        animGroup.add(crateBand);

        const crateNugGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.115 * S, {
            wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.0, seed: 89
        })), 0.16, 0.34);
        for (const [ci, dx, dz, dy] of [
            [1, -0.11 * S, -0.02 * S, 0.01 * S],
            [2, 0.12 * S, 0.04 * S, 0.00 * S],
            [3, 0.01 * S, -0.05 * S, 0.07 * S]
        ]) {
            const cNug = makeMesh(`crate_gold_${ci}`, crateNugGeo, ci === 3 ? matGoldBright : matGold);
            cNug.position.set(cX + dx, L.plinthH + L.crateH - 0.09 * S + dy, cZ + dz);
            cNug.rotation.set(0.2 * ci, 0.9 * ci, 0.15 * ci);
            animGroup.add(cNug);
        }
        crateNugGeo.dispose();

        // C. Planted Mining Pickaxe driven into Front-Right Boulder
        const pxBase = [0.76 * S, L.plinthH + 0.32 * S, 0.56 * S];
        const pxTop = [1.04 * S, L.plinthH + 0.94 * S, 0.72 * S];
        makeStrutBetween('pickaxe_handle', pxBase, pxTop, [0.028 * S, 0.024 * S], matWood, {
            parent: animGroup, embed: 0.05 * S
        });

        const pickHeadPts = [
            [-0.28 * S, -0.05 * S],
            [-0.10 * S, 0.04 * S],
            [0.0, 0.055 * S],
            [0.10 * S, 0.04 * S],
            [0.28 * S, -0.05 * S],
            [0.24 * S, -0.08 * S],
            [0.08 * S, -0.02 * S],
            [-0.08 * S, -0.02 * S],
            [-0.24 * S, -0.08 * S]
        ];
        const pickHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickHeadPts, 0.055 * S, 0.012 * S, {
            axis: 'z', cornerRadius: 0.008 * S
        }), 0.16, 0.35);
        const pickHead = markNamedPart(makeMesh('pickaxe_head', pickHeadGeo, matIron));
        pickHead.position.set(pxBase[0] + 0.04 * S, pxBase[1] + 0.08 * S, pxBase[2] + 0.02 * S);
        pickHead.rotation.set(0.18, 0.52, -0.44);
        animGroup.add(pickHead);

        const pickCollar = makeMesh(
            'pickaxe_collar',
            makeRoundedBox(0.085 * S, 0.095 * S, 0.085 * S, 0.015 * S, 1, 2.5),
            matGold
        );
        pickCollar.position.copy(pickHead.position);
        pickCollar.rotation.copy(pickHead.rotation);
        animGroup.add(pickCollar);
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
        accepts: ['character_npc', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [0, L.peakTopY, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('vfx_emitter', animGroup, [0.06 * S, L.rockBaseY + 0.68 * S * rScale, 0.34 * S], [0, 0, 0], {
        accepts: ['vfx_impact', 'vfx_status']
    });

    addAutoCollider(baseColliders, { name: 'col_vein_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(outcropColliders, { name: 'col_vein_outcrop', type: 'box', parentNode: animGroup, layer: 'terrain' });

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