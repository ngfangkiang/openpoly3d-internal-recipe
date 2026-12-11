// Asset: ribbed_vault_ceiling | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m modular Gothic ribbed groin vault ceiling bay with configurable tierceron/stellar rib lattice and hanging wrought-iron lantern.
// Static diorama rig with flat-mated 2.000m grid lock, recessed vault severies, shared-height stone AO, and architectural walk-under colliders.

export const meta = {
    id: 'ribbed_vault_ceiling',
    name: 'Ribbed Vault Ceiling',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'ceiling', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'ceiling_vault', 'tiling_bay'],
    sceneTags: ['dungeon', 'vault', 'ceiling', 'gothic', 'arch', 'modular', 'medieval', 'cathedral'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_limestone', options: ['crypt_limestone', 'cathedral_sandstone', 'obsidian_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vaultRise: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.15 },
        ribTier: { type: 'select', group: 'structure', default: 'tierceron', options: ['quadripartite', 'tierceron', 'stellar'] },
        hasChandelierPendant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Tierceron Vault', values: { colorway: 'crypt_limestone', accentColor: '', vaultRise: 1.05, ribTier: 'tierceron', hasChandelierPendant: true, nightMode: false } },
        compact_min: { label: 'Low Quadripartite Bay', values: { colorway: 'crypt_limestone', accentColor: '', vaultRise: 0.75, ribTier: 'quadripartite', hasChandelierPendant: false, nightMode: false } },
        grand_max: { label: 'Grand Cathedral Stellar', values: { colorway: 'cathedral_sandstone', accentColor: '', vaultRise: 1.35, ribTier: 'stellar', hasChandelierPendant: true, nightMode: false } },
        night_or_state: { label: 'Lit Sanctum Night', values: { colorway: 'obsidian_sanctum', accentColor: '#FF9E2C', vaultRise: 1.05, ribTier: 'stellar', hasChandelierPendant: true, nightMode: true } },
        alt_silhouette: { label: 'Arcane Sandstone Bay', values: { colorway: 'cathedral_sandstone', accentColor: '#00E5FF', vaultRise: 0.90, ribTier: 'quadripartite', hasChandelierPendant: true, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'gothic_stone_pillar', 'wrought_iron_brazier', 'cathedral_flagstone_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_limestone', 'cathedral_sandstone', 'obsidian_sanctum'], 'crypt_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vaultRise = clamp(options.vaultRise, 0.75, 1.35, 1.05);
    const ribTier = pick(options.ribTier, ['quadripartite', 'tierceron', 'stellar'], 'tierceron');
    const hasChandelierPendant = options.hasChandelierPendant !== undefined ? Boolean(options.hasChandelierPendant) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, vaultRise, ribTier, hasChandelierPendant, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_limestone: { stone: '#767E8A', rib: '#565E6B', web: '#646C78', iron: '#343A44', brass: '#C89B4B', glass: '#9FD8F2', ember: '#FF9E2C' },
        cathedral_sandstone: { stone: '#C6AE87', rib: '#9A825F', web: '#B39972', iron: '#3A3E46', brass: '#D6A84F', glass: '#F4DFB0', ember: '#FF9E2C' },
        obsidian_sanctum: { stone: '#464C58', rib: '#323742', web: '#3B404B', iron: '#282D36', brass: '#B98C46', glass: '#7FB7D8', ember: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_limestone;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        baySpan: 2.0,
        halfSpan: 1.0,
        springerH: 0.24,
        vaultRise,
        crownY: 0.24 + vaultRise,
        deckThick: 0.16,
        totalH: 0.24 + vaultRise + 0.16,
        pierW: 0.156,
        pierPos: 0.918,
        archSpanHalf: 0.84,
        spandrelD: 0.135,
        rDiagRib: 0.056,
        rSubRib: 0.038,
        rBoss: 0.155
    });

    const matStone = makeMat('mat_vault_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.totalH]
    });
    const matRib = makeMat('mat_vault_rib', 'stone_mineral', {
        color: pal.rib, roughness: 0.82, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.totalH]
    });
    const matWeb = makeMat('mat_vault_web', 'stone_mineral', {
        color: pal.web, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset, aoYRange: [0, L.totalH]
    });
    const matIron = makeMat('mat_vault_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_vault_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matGlass = makeMat('mat_vault_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matEmber = makeMat('mat_vault_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const bossDecalMat = makeCanvasDecal('mat_boss_rosette_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.rib, primaryColor: pal.brass, accentColor: pal.stone, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.65, metalness: 0.18 });

    const topSealDecalMat = makeCanvasDecal('mat_top_seal_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.stone, primaryColor: pal.rib, accentColor: pal.brass, transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.80, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_limestone;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_vault_stone) matByName.mat_vault_stone.color.set(p.stone);
        if (matByName.mat_vault_rib) matByName.mat_vault_rib.color.set(p.rib);
        if (matByName.mat_vault_web) matByName.mat_vault_web.color.set(p.web);
        if (matByName.mat_vault_iron) matByName.mat_vault_iron.color.set(p.iron);
        if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
        if (matByName.mat_vault_glass) matByName.mat_vault_glass.color.set(p.glass);
        if (matByName.mat_vault_ember) {
            matByName.mat_vault_ember.color.set(eHex);
            setDayEmissive(matByName.mat_vault_ember, eHex, 0.35);
            setNightEmissive(matByName.mat_vault_ember, eHex, 1.65);
        }
    });

    // Helper: pointed Gothic arch elevation for normalized parameter u in [0, 1] (0 = springer, 1 = apex)
    const evalPointedY = (u, riseScale = 1.0) => {
        const t = Math.max(0, Math.min(1, u));
        const arc = Math.pow(Math.sin(t * Math.PI * 0.5), 0.78);
        return L.springerH + L.vaultRise * riseScale * arc;
    };

    // 1. Flat-Mated 2.000m x 2.000m Top Structural Masonry Deck + Top-Down Polish
    const deckMesh = markNamedPart(makeMesh(
        'vault_top_deck',
        makeRoundedBox(L.baySpan, L.deckThick, L.baySpan, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matStone
    ));
    deckMesh.position.set(0, L.crownY + L.deckThick * 0.5, 0);
    animGroup.add(deckMesh);

    const paverPositions = [
        [-0.44, -0.44, 0.72, 0.72],
        [0.44, -0.44, 0.72, 0.72],
        [-0.44, 0.44, 0.72, 0.72],
        [0.44, 0.44, 0.72, 0.72]
    ];
    for (let i = 0; i < paverPositions.length; i++) {
        const [px, pz, pw, pd] = paverPositions[i];
        const ph = 0.022 + (rand() - 0.5) * 0.004;
        const paver = makeMesh(`top_flagstone_${i + 1}`, makeRoundedBox(pw, ph, pd, 0.008, 1, 2.4), matRib);
        paver.position.set(px, L.totalH + ph * 0.5 - 0.008, pz);
        animGroup.add(paver);
    }

    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.34, 0], [0.34, 0.028], [0.28, 0.048], [0, 0.048]
    ], 8));
    const topCrownCap = markNamedPart(makeMesh('top_crown_cap', crownCapGeo, matRib));
    topCrownCap.position.set(0, L.totalH - 0.008, 0);
    animGroup.add(topCrownCap);
    crownCapGeo.dispose();

    const ventRingGeo = new THREE.TorusGeometry(0.24, 0.014, 6, 16);
    const topVentRing = makeMesh('top_vent_ring', ventRingGeo, matBrass);
    topVentRing.rotation.x = Math.PI * 0.5;
    topVentRing.position.set(0, L.totalH + 0.036, 0);
    animGroup.add(topVentRing);
    ventRingGeo.dispose();

    mountSurfaceDecal('top_seal_decal', topCrownCap, topSealDecalMat, [0.42, 0.42], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 2. Four Corner Springer Corbels, Abacus Capitals & Spandrel Piers (strictly inset <= 0.996m)
    const corbelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.068, 0], [0.078, 0.06], [0.095, 0.14], [0.112, 0.20], [0.118, L.springerH], [0, L.springerH]
    ], 8));
    const pierGeo = makeRoundedBox(L.pierW, L.vaultRise + 0.03, L.pierW, 0.010, 1, 2.5);
    const abacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.056, 0.21, 0.010, 1, 2.5));
    const collarGeo = new THREE.TorusGeometry(0.088, 0.014, 6, 12);
    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.036, 0.18, 0.008, 1, 2.5));

    const corners = [
        ['nw', -1, -1], ['ne', 1, -1], ['sw', -1, 1], ['se', 1, 1]
    ];
    for (const [tag, sx, sz] of corners) {
        const cx = sx * L.pierPos;
        const cz = sz * L.pierPos;
        const pier = markNamedPart(makeMesh(`corner_pier_${tag}`, pierGeo, matStone));
        pier.position.set(cx, L.springerH + (L.vaultRise + 0.03) * 0.5, cz);
        animGroup.add(pier);

        const corbel = markNamedPart(makeMesh(`corner_corbel_${tag}`, corbelGeo, matRib));
        corbel.position.set(sx * 0.875, 0, sz * 0.875);
        animGroup.add(corbel);

        const abacus = makeMesh(`corner_abacus_${tag}`, abacusGeo, matRib);
        abacus.position.set(sx * 0.885, L.springerH, sz * 0.885);
        animGroup.add(abacus);

        const collar = makeMesh(`corner_collar_${tag}`, collarGeo, matBrass);
        collar.rotation.x = Math.PI * 0.5;
        collar.position.set(sx * 0.875, L.springerH - 0.055, sz * 0.875);
        animGroup.add(collar);

        const capStone = makeMesh(`top_corner_capstone_${tag}`, cornerCapGeo, matRib);
        capStone.position.set(sx * 0.86, L.totalH + 0.010, sz * 0.86);
        animGroup.add(capStone);
    }
    corbelGeo.dispose();
    pierGeo.dispose();
    abacusGeo.dispose();
    collarGeo.dispose();
    cornerCapGeo.dispose();

    // 3. Four Perimeter Pointed Gothic Arch Spandrels + Molded Transverse Ribs + Keystones
    const spandrelPts = [];
    const archSamples = 12;
    spandrelPts.push([-L.archSpanHalf - 0.03, L.crownY + 0.025]);
    spandrelPts.push([L.archSpanHalf + 0.03, L.crownY + 0.025]);
    spandrelPts.push([L.archSpanHalf + 0.03, L.springerH]);
    for (let i = 0; i <= archSamples; i++) {
        const u = i / archSamples;
        const x = L.archSpanHalf * (1 - u);
        const y = evalPointedY(u, 0.94);
        spandrelPts.push([x, y]);
    }
    for (let i = 1; i <= archSamples; i++) {
        const u = i / archSamples;
        const x = -L.archSpanHalf * u;
        const y = evalPointedY(1 - u, 0.94);
        spandrelPts.push([x, y]);
    }
    spandrelPts.push([-L.archSpanHalf - 0.03, L.springerH]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.spandrelD, 0.008, { axis: 'z', bevelSegments: 1 });
    const transRibPts = [];
    for (let i = 0; i <= archSamples; i++) {
        const u = i / archSamples;
        transRibPts.push([L.archSpanHalf * (1 - u), evalPointedY(u, 0.925), 0]);
    }
    for (let i = 1; i <= archSamples; i++) {
        const u = i / archSamples;
        transRibPts.push([-L.archSpanHalf * u, evalPointedY(1 - u, 0.925), 0]);
    }
    const transRibGeo = bakeConvexEdgeHighlight(makeTaperedTube(transRibPts, 0.044, 24, 6, {
        profile: 'd_trim', aspect: 1.2, normalHint: [0, 0, 1]
    }));
    const archKeyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.085, 0.095], [0.085, 0.095], [0.056, -0.095], [-0.056, -0.095]
    ], L.spandrelD + 0.036, 0.009, { axis: 'z', cornerRadius: 0.008 }));

    const sides = [
        ['n', 0, 0, L.halfSpan - L.spandrelD * 0.5 - 0.004, 0],
        ['s', 0, 0, -(L.halfSpan - L.spandrelD * 0.5 - 0.004), Math.PI],
        ['e', L.halfSpan - L.spandrelD * 0.5 - 0.004, 0, 0, Math.PI * 0.5],
        ['w', -(L.halfSpan - L.spandrelD * 0.5 - 0.004), 0, 0, -Math.PI * 0.5]
    ];
    for (const [tag, sx, sy, sz, ry] of sides) {
        const spandrel = markNamedPart(makeMesh(`arch_spandrel_${tag}`, spandrelGeo, matStone));
        spandrel.position.set(sx, sy, sz);
        spandrel.rotation.y = ry;
        animGroup.add(spandrel);

        const trib = markNamedPart(makeMesh(`transverse_rib_${tag}`, transRibGeo, matRib));
        trib.position.set(sx, sy, sz);
        trib.rotation.y = ry;
        animGroup.add(trib);

        const key = makeMesh(`arch_keystone_${tag}`, archKeyGeo, matRib);
        key.position.set(sx, evalPointedY(1.0, 0.925) + 0.01, sz);
        key.rotation.y = ry;
        animGroup.add(key);
    }
    spandrelGeo.dispose();
    transRibGeo.dispose();
    archKeyGeo.dispose();

    // 4. Four Concave Vault Webbing Severies (Watertight Lofted Groin Vault Shells)
    const webStations = [];
    const webPath = [];
    const webSteps = 8;
    for (let i = 0; i <= webSteps; i++) {
        const t = i / webSteps;
        const z = 0.05 + t * 0.83;
        const xHalf = 0.05 + t * 0.77;
        const yRidge = L.crownY - 0.015 - t * 0.045;
        const yEdge = evalPointedY(1 - t * 0.96, 0.96);
        const thick = 0.058;
        webPath.push([0, 0, z]);
        const profile = [];
        const arcPts = 5;
        for (let k = 0; k <= arcPts; k++) {
            const s = -1 + (2 * k) / arcPts;
            const px = s * xHalf;
            const droop = (yRidge - yEdge) * Math.pow(Math.abs(s), 1.45);
            profile.push([px, yRidge - droop]);
        }
        for (let k = arcPts; k >= 0; k--) {
            const s = -1 + (2 * k) / arcPts;
            const px = s * xHalf;
            const droop = (yRidge - yEdge) * Math.pow(Math.abs(s), 1.45);
            profile.push([px, Math.min(L.crownY + 0.02, yRidge - droop + thick)]);
        }
        webStations.push({ t, profile, scaleX: 1, scaleY: 1 });
    }
    const webGeo = makeLoftSurface(webPath, webStations, {
        tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false
    });
    const webAngles = [['n', 0], ['s', Math.PI], ['e', Math.PI * 0.5], ['w', -Math.PI * 0.5]];
    for (const [tag, ry] of webAngles) {
        const webMesh = markNamedPart(makeMesh(`vault_web_${tag}`, webGeo, matWeb));
        webMesh.rotation.y = ry;
        animGroup.add(webMesh);
    }
    webGeo.dispose();

    // 5. Four Primary Diagonal Ogive Ribs (Corner Springers -> Central Boss)
    const diagSamples = 14;
    for (const [tag, sx, sz] of corners) {
        const pts = [];
        for (let i = 0; i <= diagSamples; i++) {
            const u = i / diagSamples;
            const x = sx * 0.875 * (1 - u);
            const z = sz * 0.875 * (1 - u);
            const y = evalPointedY(u, 0.985) - 0.02;
            pts.push([x, y, z]);
        }
        const diagGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, L.rDiagRib, 18, 6, {
            profile: 'd_trim', aspect: 1.22, normalHint: [0, 1, 0]
        }));
        const diagMesh = markNamedPart(makeMesh(`diag_rib_${tag}`, diagGeo, matRib));
        animGroup.add(diagMesh);
        diagGeo.dispose();
    }

    // 6. Central Carved Boss Keystone + Brass Bezel + Circular Heraldic Rosette Decal
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss * 0.72, 0], [L.rBoss, 0.036], [L.rBoss * 1.05, 0.075], [L.rBoss * 0.86, 0.115], [0, 0.115]
    ], 8));
    const centralBoss = markNamedPart(makeMesh('central_boss', bossGeo, matRib));
    centralBoss.position.set(0, L.crownY - 0.10, 0);
    animGroup.add(centralBoss);
    bossGeo.dispose();

    const bossBezelGeo = new THREE.TorusGeometry(L.rBoss * 0.78, 0.015, 6, 16);
    const bossBezel = makeMesh('central_boss_bezel', bossBezelGeo, matBrass);
    bossBezel.rotation.x = Math.PI * 0.5;
    bossBezel.position.set(0, L.crownY - 0.095, 0);
    animGroup.add(bossBezel);
    bossBezelGeo.dispose();

    mountSurfaceDecal('boss_rosette_decal', centralBoss, bossDecalMat, [L.rBoss * 1.25, L.rBoss * 1.25], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 7. Structure Tier Extensions: Tierceron Ridge Ribs & Stellar Lierne Lattice
    if (ribTier === 'tierceron' || ribTier === 'stellar') {
        const subBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.068, 0], [0.088, 0.028], [0.072, 0.064], [0, 0.064]
        ], 8));
        const cardinalDirs = [
            ['n', 0, 1], ['s', 0, -1], ['e', 1, 0], ['w', -1, 0]
        ];
        for (const [tag, dx, dz] of cardinalDirs) {
            const rPts = [];
            for (let i = 0; i <= 8; i++) {
                const t = i / 8;
                const d = t * 0.88;
                const y = (L.crownY - 0.035) - t * 0.042;
                rPts.push([dx * d, y, dz * d]);
            }
            const ridgeGeo = bakeConvexEdgeHighlight(makeTaperedTube(rPts, L.rSubRib, 12, 6, {
                profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0]
            }));
            const ridgeMesh = markNamedPart(makeMesh(`ridge_rib_${tag}`, ridgeGeo, matRib));
            animGroup.add(ridgeMesh);
            ridgeGeo.dispose();

            const subBoss = makeMesh(`cardinal_sub_boss_${tag}`, subBossGeo, matBrass);
            subBoss.position.set(dx * 0.48, L.crownY - 0.082, dz * 0.48);
            animGroup.add(subBoss);
        }

        if (ribTier === 'stellar') {
            const diagMidY = evalPointedY(0.52, 0.985) - 0.02;
            const diagMidXY = 0.875 * 0.48;
            const liernePairs = [
                ['n_nw', [0, L.crownY - 0.056, 0.48], [-diagMidXY, diagMidY, diagMidXY]],
                ['n_ne', [0, L.crownY - 0.056, 0.48], [diagMidXY, diagMidY, diagMidXY]],
                ['s_sw', [0, L.crownY - 0.056, -0.48], [-diagMidXY, diagMidY, -diagMidXY]],
                ['s_se', [0, L.crownY - 0.056, -0.48], [diagMidXY, diagMidY, -diagMidXY]],
                ['e_ne', [0.48, L.crownY - 0.056, 0], [diagMidXY, diagMidY, diagMidXY]],
                ['e_se', [0.48, L.crownY - 0.056, 0], [diagMidXY, diagMidY, -diagMidXY]],
                ['w_nw', [-0.48, L.crownY - 0.056, 0], [-diagMidXY, diagMidY, diagMidXY]],
                ['w_sw', [-0.48, L.crownY - 0.056, 0], [-diagMidXY, diagMidY, -diagMidXY]]
            ];
            for (const [lTag, pA, pB] of liernePairs) {
                const mid = [
                    (pA[0] + pB[0]) * 0.5,
                    (pA[1] + pB[1]) * 0.5 + 0.018,
                    (pA[2] + pB[2]) * 0.5
                ];
                const lierneGeo = bakeConvexEdgeHighlight(makeTaperedTube([pA, mid, pB], L.rSubRib * 0.84, 8, 6, {
                    profile: 'd_trim', aspect: 1.1, normalHint: [0, 1, 0]
                }));
                animGroup.add(makeMesh(`lierne_rib_${lTag}`, lierneGeo, matRib));
                lierneGeo.dispose();
            }
            for (const [tag, sx, sz] of corners) {
                const dBoss = makeMesh(`diag_rosette_${tag}`, subBossGeo, matBrass);
                dBoss.position.set(sx * diagMidXY, diagMidY - 0.028, sz * diagMidXY);
                animGroup.add(dBoss);
            }
        }
        subBossGeo.dispose();
    }

    // 8. Optional Hanging Wrought-Iron Gothic Lantern Pendant (anchored to central boss)
    if (hasChandelierPendant) {
        const dropLen = Math.min(0.32, Math.max(0.18, L.vaultRise * 0.28));
        const lanternTopY = L.crownY - 0.09 - dropLen;
        const lanternH = 0.24;
        const lanternBotY = lanternTopY - lanternH;

        makeStrutBetween('pendant_chain_rod', [0, L.crownY - 0.07, 0], [0, lanternTopY + 0.02, 0], 0.014, matIron, {
            embed: 0.02, radialSeg: 6, parent: animGroup
        });

        const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.13, 0], [0.115, 0.035], [0.052, 0.075], [0.024, 0.095], [0, 0.095]
        ], 6));
        const lanternCrown = markNamedPart(makeMesh('lantern_crown', crownGeo, matIron));
        lanternCrown.position.set(0, lanternTopY - 0.04, 0);
        animGroup.add(lanternCrown);
        crownGeo.dispose();

        const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.075], [0.018, -0.055], [0.042, -0.028], [0.115, 0], [0.125, 0.025], [0, 0.025]
        ], 6));
        const lanternBase = markNamedPart(makeMesh('lantern_base', baseGeo, matIron));
        lanternBase.position.set(0, lanternBotY, 0);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const brassRingGeo = new THREE.TorusGeometry(0.118, 0.012, 6, 12);
        const lanternTrimRing = makeMesh('lantern_brass_ring', brassRingGeo, matBrass);
        lanternTrimRing.rotation.x = Math.PI * 0.5;
        lanternTrimRing.position.set(0, lanternTopY - 0.04, 0);
        animGroup.add(lanternTrimRing);
        brassRingGeo.dispose();

        const rCage = 0.108;
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const cx = Math.cos(ang) * rCage;
            const cz = Math.sin(ang) * rCage;
            makeStrutBetween(`lantern_cage_bar_${i + 1}`, [cx, lanternBotY + 0.01, cz], [cx, lanternTopY - 0.03, cz], 0.010, matIron, {
                embed: 0.015, radialSeg: 6, parent: animGroup
            });
        }

        const glassGeo = makeLatheProfile([
            [0, 0], [0.084, 0], [0.092, lanternH * 0.5], [0.084, lanternH - 0.045], [0, lanternH - 0.045]
        ], 6);
        const lanternGlass = markNamedPart(makeMesh('lantern_glass_core', glassGeo, matGlass, false));
        lanternGlass.position.set(0, lanternBotY + 0.015, 0);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));
        const lanternEmber = markNamedPart(makeMesh('lantern_ember_crystal', emberGeo, matEmber, false));
        lanternEmber.position.set(0, lanternBotY + lanternH * 0.46, 0);
        animGroup.add(lanternEmber);
        emberGeo.dispose();
    }

    // 9. Standard 2m Modular Snap Sockets & Walk-Under Architectural Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.crownY - 0.10, 0], [Math.PI, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_vault_deck',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.crownY + L.deckThick * 0.5 - 0.04, 0],
        halfExtents: [1.0, L.deckThick * 0.5 + 0.04, 1.0],
        layer: 'architecture'
    });
    for (const [tag, sx, sz] of corners) {
        addCollider({
            name: `col_pier_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sx * 0.88, L.crownY * 0.5, sz * 0.88],
            halfExtents: [0.12, L.crownY * 0.5, 0.12],
            layer: 'architecture'
        });
    }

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