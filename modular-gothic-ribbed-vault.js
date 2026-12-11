// Asset: modular_gothic_ribbed_vault | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m x 2m modular gothic ribbed vault bay with clustered corner piers, pointed wall arches,
// quadripartite/tierceron/lierne star rib vaulting, carved boss, and hanging wrought-iron brazier.

export const meta = {
    id: 'modular_gothic_ribbed_vault',
    name: 'Modular Gothic Ribbed Vault',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_archway', 'tiling_vault'],
    sceneTags: ['gothic', 'vault', 'cathedral', 'dungeon', 'modular', 'arch', 'fantasy', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_limestone', options: ['cathedral_limestone', 'obsidian_crypt', 'sandstone_abbey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vaultHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.8, max: 3.6, step: 0.2 },
        ribStyle: { type: 'select', group: 'structure', default: 'tierceron', options: ['quadripartite', 'tierceron', 'lierne_star'] },
        hasHangingBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Tierceron Vault',
            values: { colorway: 'cathedral_limestone', accentColor: '', vaultHeight: 3.2, ribStyle: 'tierceron', hasHangingBrazier: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Crypt Quadripartite',
            values: { colorway: 'obsidian_crypt', accentColor: '', vaultHeight: 2.8, ribStyle: 'quadripartite', hasHangingBrazier: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Abbey Star Vault',
            values: { colorway: 'sandstone_abbey', accentColor: '', vaultHeight: 3.6, ribStyle: 'lierne_star', hasHangingBrazier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Crypt Star Night',
            values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', vaultHeight: 3.2, ribStyle: 'lierne_star', hasHangingBrazier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Arcane Sanctum Vault',
            values: { colorway: 'cathedral_limestone', accentColor: '#00E5FF', vaultHeight: 3.0, ribStyle: 'quadripartite', hasHangingBrazier: true, nightMode: false }
        }
    },
    relatedAssets: ['gothic_lancet_wall', 'gothic_clustered_pillar', 'gothic_rose_window_wall', 'gothic_iron_chandelier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeLoftSurface, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_limestone', 'obsidian_crypt', 'sandstone_abbey'], 'cathedral_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vaultHeight = clamp(options.vaultHeight, 2.8, 3.6, 3.2);
    const ribStyle = pick(options.ribStyle, ['quadripartite', 'tierceron', 'lierne_star'], 'tierceron');
    const hasHangingBrazier = options.hasHangingBrazier !== undefined ? Boolean(options.hasHangingBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, vaultHeight, ribStyle, hasHangingBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        cathedral_limestone: { stone: '#8B8E94', web: '#787C84', trim: '#636872', brass: '#D4A24C', iron: '#363C45', flame: '#FF9E2C', crestBg: '#3D4450' },
        obsidian_crypt: { stone: '#545B66', web: '#454C56', trim: '#383E47', brass: '#B89146', iron: '#282D34', flame: '#FF9E2C', crestBg: '#272C34' },
        sandstone_abbey: { stone: '#C2A882', web: '#B2966F', trim: '#8F7654', brass: '#D9A74A', iron: '#3A3A3D', flame: '#FFAE42', crestBg: '#5C4832' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_limestone;
    const flameHex = resolveHex(accentColor, pal.flame);
    const smooth = roleProfile.smoothness || 2.55;

    const L = strictLayout({
        baySpan: 2.0,
        halfSpan: 1.0,
        wallH: vaultHeight,
        deckThick: 0.14,
        vaultTopY: vaultHeight - 0.14,
        pierW: 0.28,
        pierCenter: 0.86,
        plinthH: 0.34,
        springY: vaultHeight - 1.24,
        archApexY: vaultHeight - 0.34,
        crownY: vaultHeight - 0.24,
        ridgeMidY: vaultHeight - 0.29,
        rShaft: 0.044,
        rRib: 0.046,
        rSubRib: 0.032,
        rBoss: 0.135,
        rBrazier: 0.34,
        brazierY: vaultHeight - 1.18
    });

    const matStone = makeMat('mat_vault_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matWeb = makeMat('mat_vault_web', 'stone_mineral', {
        color: pal.web, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_vault_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matBrass = makeMat('mat_vault_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_vault_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlame = makeMat('mat_vault_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.38,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matOculus = makeMat('mat_vault_oculus', 'glass_clear', {
        color: flameHex, roughness: 0.14, metalness: 0.12,
        emissive: flameHex, emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.12,
        nightEmissive: flameHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('mat_vault_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.22, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_limestone;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_vault_stone) matByName.mat_vault_stone.color.set(p.stone);
        if (matByName.mat_vault_web) matByName.mat_vault_web.color.set(p.web);
        if (matByName.mat_vault_trim) matByName.mat_vault_trim.color.set(p.trim);
        if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
        if (matByName.mat_vault_iron) matByName.mat_vault_iron.color.set(p.iron);
        if (matByName.mat_vault_flame) {
            matByName.mat_vault_flame.color.set(f);
            setDayEmissive(matByName.mat_vault_flame, f, 0.38);
            setNightEmissive(matByName.mat_vault_flame, f, 1.65);
        }
        if (matByName.mat_vault_oculus) {
            matByName.mat_vault_oculus.color.set(f);
            setDayEmissive(matByName.mat_vault_oculus, f, 0.12);
            setNightEmissive(matByName.mat_vault_oculus, f, 0.95);
        }
    });

    // --- 1. Four Corner Clustered Gothic Piers (flat mating on x/z = +/-1.000m) ---
    const pierCoreH = L.vaultTopY;
    const pierCoreGeo = makeRoundedBox(L.pierW, pierCoreH, L.pierW, 0.010, {
        segments: 1, smoothness: smooth, flatAxes: ['x', 'z']
    });
    const plinthLowGeo = makeRoundedBox(L.pierW - 0.008, 0.16, L.pierW - 0.008, 0.012, 1, smooth);
    const plinthMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.032, 0.18, L.pierW - 0.032, 0.012, 1, smooth));
    const capAbacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.04, 0.085, L.pierW + 0.04, 0.012, 1, smooth));
    const shaftH = L.springY - L.plinthH - 0.08;
    const colonnetteGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.48, 0], [L.rShaft * 1.42, 0.04], [L.rShaft * 1.12, 0.08],
        [L.rShaft, 0.12], [L.rShaft, shaftH * 0.48], [L.rShaft * 1.24, shaftH * 0.50], [L.rShaft, shaftH * 0.52],
        [L.rShaft * 0.96, shaftH - 0.14], [L.rShaft * 1.22, shaftH - 0.11], [L.rShaft * 1.56, shaftH - 0.03],
        [L.rShaft * 1.62, shaftH], [0, shaftH]
    ], lodSeg(10, 6));
    const corbelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.055, 0.01], [0.085, 0.07], [0.125, 0.16], [0.145, 0.22], [0, 0.22]
    ], lodSeg(8, 6)));

    const cornerSigns = [[-1, -1, 'bl'], [1, -1, 'br'], [-1, 1, 'fl'], [1, 1, 'fr']];
    const pierMeshes = [];
    for (const [sx, sz, tag] of cornerSigns) {
        const cx = sx * L.pierCenter;
        const cz = sz * L.pierCenter;
        const pier = markNamedPart(makeMesh(`vault_pier_${tag}`, pierCoreGeo, matStone));
        pier.position.set(cx, pierCoreH * 0.5, cz);
        animGroup.add(pier);
        pierMeshes.push({ mesh: pier, sx, sz, tag });

        const plLow = makeMesh(`pier_plinth_low_${tag}`, plinthLowGeo, matTrim);
        plLow.position.set(sx * (L.pierCenter - 0.004), 0.08, sz * (L.pierCenter - 0.004));
        animGroup.add(plLow);

        const plMid = makeMesh(`pier_plinth_mid_${tag}`, plinthMidGeo, matTrim);
        plMid.position.set(sx * (L.pierCenter - 0.016), 0.25, sz * (L.pierCenter - 0.016));
        animGroup.add(plMid);

        const abacus = makeMesh(`pier_abacus_${tag}`, capAbacusGeo, matTrim);
        abacus.position.set(sx * (L.pierCenter - 0.025), L.springY - 0.04, sz * (L.pierCenter - 0.025));
        animGroup.add(abacus);

        const corbel = makeMesh(`pier_corbel_${tag}`, corbelGeo, matTrim);
        corbel.position.set(sx * (L.pierCenter - 0.12), L.springY - 0.18, sz * (L.pierCenter - 0.12));
        animGroup.add(corbel);

        const shaftOffsets = [
            [-sx * 0.135, 0],
            [0, -sz * 0.135],
            [-sx * 0.125, -sz * 0.125]
        ];
        for (let si = 0; si < shaftOffsets.length; si++) {
            const shaft = makeMesh(`pier_colonnette_${tag}_${si + 1}`, colonnetteGeo, matTrim);
            shaft.position.set(cx + shaftOffsets[si][0], L.plinthH, cz + shaftOffsets[si][1]);
            animGroup.add(shaft);
        }

        const collar = makeMesh(`pier_brass_band_${tag}`, makeRoundedBox(0.08, 0.04, 0.08, 0.008, 1, 2.5), matBrass);
        collar.position.set(cx - sx * 0.11, L.springY - 0.09, cz - sz * 0.11);
        animGroup.add(collar);
    }

    // Mount subtle gothic heraldic medallions on front piers (+Z face, inboard of x=+/-1.0)
    mountSurfaceDecal('pier_crest_fl', pierMeshes[2].mesh, decalCrest, [0.16, 0.16], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.42], conformToSurface: 'auto'
    });
    mountSurfaceDecal('pier_crest_fr', pierMeshes[3].mesh, decalCrest, [0.16, 0.16], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.42], conformToSurface: 'auto'
    });

    // Subtle anti-tiling ashlar relief blocks on inner pier faces
    const ashlarGeo = makeRoundedBox(0.018, 0.13, 0.16, 0.006, 1, 2.5);
    const ashlarSpecs = [
        [-0.715, 0.88, -0.84, 0], [0.715, 1.32, 0.84, 0],
        [-0.84, 1.12, 0.715, Math.PI * 0.5], [0.84, 0.76, -0.715, Math.PI * 0.5]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`pier_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        a.rotation.y = ashlarSpecs[i][3];
        animGroup.add(a);
    }

    pierCoreGeo.dispose();
    plinthLowGeo.dispose();
    plinthMidGeo.dispose();
    capAbacusGeo.dispose();
    colonnetteGeo.dispose();
    corbelGeo.dispose();
    ashlarGeo.dispose();

    // --- 2. Pointed Gothic Wall Arches, Spandrels & Lancet Oculi (All 4 Sides) ---
    const evalPointedArchY = (u) => {
        const a = Math.abs(u);
        return L.springY + (L.archApexY - L.springY) * Math.pow(1 - Math.pow(a, 1.65), 0.72);
    };

    const archSpanHalf = L.pierCenter - 0.06;
    const archPtsHalf = (side, axis) => {
        const pts = [];
        const steps = lodSeg(10, 7);
        for (let i = 0; i <= steps; i++) {
            const u = -1 + (2 * i) / steps;
            const spanCoord = u * archSpanHalf;
            const y = evalPointedArchY(u);
            if (axis === 'x') pts.push([spanCoord, y, side * 0.88]);
            else pts.push([side * 0.88, y, spanCoord]);
        }
        return pts;
    };

    const spandrelPoly = [];
    const spSteps = 8;
    spandrelPoly.push([-archSpanHalf, L.vaultTopY]);
    spandrelPoly.push([archSpanHalf, L.vaultTopY]);
    spandrelPoly.push([archSpanHalf, L.springY + 0.02]);
    for (let i = spSteps; i >= 0; i--) {
        const u = -1 + (2 * i) / spSteps;
        spandrelPoly.push([u * archSpanHalf, evalPointedArchY(u) + 0.025]);
    }
    spandrelPoly.push([-archSpanHalf, L.springY + 0.02]);
    const spandrelGeoZ = makeBeveledExtrude(spandrelPoly, 0.16, 0.010, { axis: 'z', cornerRadius: 0.008 });
    const spandrelGeoX = makeBeveledExtrude(spandrelPoly, 0.16, 0.010, { axis: 'x', cornerRadius: 0.008 });

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.085, 0.11], [0.085, 0.11], [0.058, -0.10], [-0.058, -0.10]],
        0.22, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const oculusRimGeo = new THREE.TorusGeometry(0.082, 0.018, 6, lodSeg(12, 8));
    const oculusGlassGeo = makeLatheProfile([[0, -0.022], [0.074, -0.022], [0.074, 0.022], [0, 0.022]], lodSeg(10, 8));

    const sideDefs = [
        { tag: 'front', axis: 'x', side: 1 },
        { tag: 'back', axis: 'x', side: -1 },
        { tag: 'left', axis: 'z', side: -1 },
        { tag: 'right', axis: 'z', side: 1 }
    ];
    for (const sd of sideDefs) {
        const archPts = archPtsHalf(sd.side, sd.axis);
        const archGeo = makeTaperedTube(archPts, L.rRib * 1.15, lodSeg(16, 10), lodSeg(8, 6), {
            profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.15
        });
        const archMesh = markNamedPart(makeMesh(`wall_pointed_arch_${sd.tag}`, archGeo, matTrim));
        animGroup.add(archMesh);
        archGeo.dispose();

        const spandrel = makeMesh(`wall_spandrel_${sd.tag}`, sd.axis === 'x' ? spandrelGeoZ : spandrelGeoX, matStone);
        if (sd.axis === 'x') spandrel.position.set(0, 0, sd.side * 0.90);
        else spandrel.position.set(sd.side * 0.90, 0, 0);
        animGroup.add(spandrel);

        const ks = makeMesh(`arch_keystone_${sd.tag}`, keystoneGeo, matTrim);
        if (sd.axis === 'x') {
            ks.position.set(0, L.archApexY + 0.02, sd.side * 0.88);
        } else {
            ks.position.set(sd.side * 0.88, L.archApexY + 0.02, 0);
            ks.rotation.y = Math.PI * 0.5;
        }
        animGroup.add(ks);

        // Twin spandrel quatrefoil oculi (subtle stained glass accent)
        for (const osgn of [-1, 1]) {
            const oOff = osgn * 0.52;
            const oY = L.vaultTopY - 0.19;
            const rim = makeMesh(`spandrel_oculus_rim_${sd.tag}_${osgn > 0 ? 'a' : 'b'}`, oculusRimGeo, matBrass);
            const glass = makeMesh(`spandrel_oculus_glass_${sd.tag}_${osgn > 0 ? 'a' : 'b'}`, oculusGlassGeo, matOculus, false);
            if (sd.axis === 'x') {
                rim.position.set(oOff, oY, sd.side * 0.90);
                glass.position.set(oOff, oY, sd.side * 0.90);
                glass.rotation.x = Math.PI * 0.5;
            } else {
                rim.position.set(sd.side * 0.90, oY, oOff);
                rim.rotation.y = Math.PI * 0.5;
                glass.position.set(sd.side * 0.90, oY, oOff);
                glass.rotation.z = Math.PI * 0.5;
            }
            animGroup.add(rim, glass);
        }
    }
    spandrelGeoZ.dispose();
    spandrelGeoX.dispose();
    keystoneGeo.dispose();
    oculusRimGeo.dispose();
    oculusGlassGeo.dispose();

    // --- 3. Four Curved Vault Webs (Severies) via makeLoftSurface ---
    const webThick = 0.048;
    const buildVaultWeb = (tag, rotY) => {
        const segU = lodSeg(8, 6);
        const path = [];
        const stations = [];
        for (let i = 0; i <= segU; i++) {
            const t = i / segU;
            const z = 0.86 * (1 - t);
            const halfW = Math.max(0.06, 0.84 * (1 - t));
            const edgeY = L.archApexY + (L.crownY - L.archApexY) * Math.sin(t * Math.PI * 0.5) + 0.055;
            const sideDrop = (L.archApexY - L.springY) * 0.72 * (1 - t) * (1 - t);
            path.push([0, edgeY, z]);
            const prof = [
                [-halfW, -sideDrop],
                [-halfW * 0.52, -sideDrop * 0.28],
                [0, 0],
                [halfW * 0.52, -sideDrop * 0.28],
                [halfW, -sideDrop],
                [halfW, -sideDrop + webThick],
                [halfW * 0.52, -sideDrop * 0.28 + webThick],
                [0, webThick],
                [-halfW * 0.52, -sideDrop * 0.28 + webThick],
                [-halfW, -sideDrop + webThick]
            ];
            stations.push({ t, profile: prof, scaleX: 1, scaleY: 1 });
        }
        const geo = makeLoftSurface(path, stations, {
            tubularSeg: lodSeg(10, 6), radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
        });
        const mesh = markNamedPart(makeMesh(`vault_web_${tag}`, geo, matWeb));
        mesh.rotation.y = rotY;
        animGroup.add(mesh);
        geo.dispose();
    };
    buildVaultWeb('front', 0);
    buildVaultWeb('right', Math.PI * 0.5);
    buildVaultWeb('back', Math.PI);
    buildVaultWeb('left', -Math.PI * 0.5);

    // --- 4. Structural Gothic Ribs (Diagonal Ogives + Optional Tierceron & Lierne Star) ---
    const makeRibCurve = (pStart, pEnd, archLift) => {
        const pts = [];
        const steps = lodSeg(10, 7);
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const x = pStart[0] + (pEnd[0] - pStart[0]) * t;
            const z = pStart[2] + (pEnd[2] - pStart[2]) * t;
            const baseY = pStart[1] + (pEnd[1] - pStart[1]) * Math.pow(t, 0.58);
            const bulge = Math.sin(t * Math.PI) * archLift;
            pts.push([x, baseY + bulge, z]);
        }
        return pts;
    };

    const diagCorners = [[-1, -1, 'bl'], [1, -1, 'br'], [-1, 1, 'fl'], [1, 1, 'fr']];
    for (const [sx, sz, tag] of diagCorners) {
        const pts = makeRibCurve([sx * 0.80, L.springY - 0.02, sz * 0.80], [0, L.crownY, 0], 0.12);
        const geo = makeTaperedTube(pts, L.rRib, lodSeg(14, 8), lodSeg(8, 6), {
            profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.25
        });
        const rib = markNamedPart(makeMesh(`vault_diagonal_rib_${tag}`, geo, matTrim));
        animGroup.add(rib);
        geo.dispose();
    }

    const subBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.036], [0.048, -0.032], [0.072, -0.008], [0.064, 0.028], [0, 0.032]
    ], lodSeg(10, 6)));

    if (ribStyle === 'tierceron' || ribStyle === 'lierne_star') {
        // Longitudinal & Transverse Ridge Ribs
        const ridgeDefs = [
            { tag: 'ns', pA: [0, L.archApexY, -0.88], pB: [0, L.archApexY, 0.88] },
            { tag: 'ew', pA: [-0.88, L.archApexY, 0], pB: [0.88, L.archApexY, 0] }
        ];
        for (const rd of ridgeDefs) {
            const pts = [
                rd.pA,
                [(rd.pA[0] + rd.pB[0]) * 0.25 + rd.pA[0] * 0.5, L.ridgeMidY, (rd.pA[2] + rd.pB[2]) * 0.25 + rd.pA[2] * 0.5],
                [0, L.crownY, 0],
                [(rd.pA[0] + rd.pB[0]) * 0.25 + rd.pB[0] * 0.5, L.ridgeMidY, (rd.pA[2] + rd.pB[2]) * 0.25 + rd.pB[2] * 0.5],
                rd.pB
            ];
            const geo = makeTaperedTube(pts, L.rSubRib * 1.08, lodSeg(12, 8), lodSeg(6, 5), {
                profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.15
            });
            animGroup.add(markNamedPart(makeMesh(`vault_ridge_rib_${rd.tag}`, geo, matTrim)));
            geo.dispose();
        }

        // 8 Tierceron Ribs springing from corners to mid-ridge bosses
        const midBossCoords = [[0, L.ridgeMidY, 0.46, 'n'], [0, L.ridgeMidY, -0.46, 's'], [0.46, L.ridgeMidY, 0, 'e'], [-0.46, L.ridgeMidY, 0, 'w']];
        for (const [bx, by, bz, btag] of midBossCoords) {
            const boss = makeMesh(`vault_sub_boss_${btag}`, subBossGeo, matBrass);
            boss.position.set(bx, by - 0.012, bz);
            animGroup.add(boss);
        }
        const tiercPairs = [
            ['fl_n', [-0.80, L.springY - 0.02, 0.80], [0, L.ridgeMidY, 0.46]],
            ['fl_w', [-0.80, L.springY - 0.02, 0.80], [-0.46, L.ridgeMidY, 0]],
            ['fr_n', [0.80, L.springY - 0.02, 0.80], [0, L.ridgeMidY, 0.46]],
            ['fr_e', [0.80, L.springY - 0.02, 0.80], [0.46, L.ridgeMidY, 0]],
            ['bl_s', [-0.80, L.springY - 0.02, -0.80], [0, L.ridgeMidY, -0.46]],
            ['bl_w', [-0.80, L.springY - 0.02, -0.80], [-0.46, L.ridgeMidY, 0]],
            ['br_s', [0.80, L.springY - 0.02, -0.80], [0, L.ridgeMidY, -0.46]],
            ['br_e', [0.80, L.springY - 0.02, -0.80], [0.46, L.ridgeMidY, 0]]
        ];
        for (const [ttag, p0, p1] of tiercPairs) {
            const pts = makeRibCurve(p0, p1, 0.09);
            const geo = makeTaperedTube(pts, L.rSubRib, lodSeg(10, 6), lodSeg(6, 5), {
                profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.15
            });
            animGroup.add(makeMesh(`vault_tierceron_${ttag}`, geo, matTrim));
            geo.dispose();
        }
    }

    if (ribStyle === 'lierne_star') {
        const starLoop = [
            ['ne', [0, L.ridgeMidY, 0.46], [0.46, L.ridgeMidY, 0]],
            ['se', [0.46, L.ridgeMidY, 0], [0, L.ridgeMidY, -0.46]],
            ['sw', [0, L.ridgeMidY, -0.46], [-0.46, L.ridgeMidY, 0]],
            ['nw', [-0.46, L.ridgeMidY, 0], [0, L.ridgeMidY, 0.46]]
        ];
        for (const [stag, p0, p1] of starLoop) {
            const midPt = [(p0[0] + p1[0]) * 0.5, L.crownY - 0.035, (p0[2] + p1[2]) * 0.5];
            const geo = makeTaperedTube([p0, midPt, p1], L.rSubRib * 0.92, lodSeg(8, 6), lodSeg(6, 5), {
                profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.15
            });
            animGroup.add(makeMesh(`vault_lierne_${stag}`, geo, matTrim));
            geo.dispose();

            const starBoss = makeMesh(`vault_star_boss_${stag}`, subBossGeo, matBrass);
            starBoss.position.set(midPt[0], midPt[1] - 0.010, midPt[2]);
            starBoss.scale.set(0.82, 0.82, 0.82);
            animGroup.add(starBoss);
        }
    }
    subBossGeo.dispose();

    // --- 5. Central Carved Keystone Boss ---
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.075], [0.052, -0.070], [0.095, -0.048], [L.rBoss, -0.015],
        [L.rBoss * 0.92, 0.032], [L.rBoss * 0.65, 0.068], [0, 0.075]
    ], lodSeg(14, 8)));
    const centralBoss = markNamedPart(makeMesh('vault_central_boss', bossGeo, matTrim));
    centralBoss.position.set(0, L.crownY - 0.015, 0);
    animGroup.add(centralBoss);
    bossGeo.dispose();

    const bossRingGeo = new THREE.TorusGeometry(L.rBoss * 0.62, 0.016, 6, lodSeg(14, 8));
    const bossRing = makeMesh('vault_boss_rosette', bossRingGeo, matBrass);
    bossRing.position.set(0, L.crownY - 0.072, 0);
    bossRing.rotation.x = Math.PI * 0.5;
    animGroup.add(bossRing);
    bossRingGeo.dispose();

    // --- 6. Top-Down Roof Deck, Stepped Coping & Capstone (Exact 2.000m x 2.000m) ---
    const deckMesh = markNamedPart(makeMesh('vault_roof_deck', makeRoundedBox(L.baySpan, L.deckThick, L.baySpan, 0.008, {
        segments: 1, smoothness: smooth, flatAxes: ['x', 'z']
    }), matStone));
    deckMesh.position.set(0, L.wallH - L.deckThick * 0.5, 0);
    animGroup.add(deckMesh);

    const roofCopingGeo = makeRoundedBox(1.86, 0.028, 1.86, 0.008, 1, smooth);
    const roofCoping = makeMesh('vault_roof_coping', roofCopingGeo, matTrim);
    roofCoping.position.set(0, L.wallH + 0.006, 0);
    animGroup.add(roofCoping);
    roofCopingGeo.dispose();

    const roofRibGeo = makeRoundedBox(1.74, 0.026, 0.10, 0.008, 1, smooth);
    for (const [rtag, ry] of [['ns', 0], ['ew', Math.PI * 0.5]]) {
        const rr = makeMesh(`vault_roof_spine_${rtag}`, roofRibGeo, matStone);
        rr.position.set(0, L.wallH + 0.022, 0);
        rr.rotation.y = ry;
        animGroup.add(rr);
    }
    roofRibGeo.dispose();

    const roofCapGeo = makeLatheProfile([
        [0, 0], [0.22, 0], [0.20, 0.032], [0.13, 0.056], [0, 0.064]
    ], lodSeg(12, 8));
    const roofCap = makeMesh('vault_roof_capstone', roofCapGeo, matTrim);
    roofCap.position.set(0, L.wallH + 0.020, 0);
    animGroup.add(roofCap);
    roofCapGeo.dispose();

    const cornerCapGeo = makeRoundedBox(0.24, 0.038, 0.24, 0.008, 1, smooth);
    for (const [sx, sz, tag] of cornerSigns) {
        const cc = makeMesh(`vault_roof_corner_pad_${tag}`, cornerCapGeo, matTrim);
        cc.position.set(sx * L.pierCenter, L.wallH + 0.015, sz * L.pierCenter);
        animGroup.add(cc);
    }
    cornerCapGeo.dispose();

    // --- 7. Optional Hanging Wrought-Iron Gothic Brazier Chandelier ---
    if (hasHangingBrazier) {
        const dropTopY = L.crownY - 0.055;
        const hubY = L.brazierY + 0.34;
        const chainRod = markNamedPart(makeStrutBetween('brazier_chain_rod', [0, dropTopY, 0], [0, hubY, 0], 0.016, matIron, {
            embed: 0.022, parent: animGroup
        }));
        void chainRod;

        const linkGeo = new THREE.TorusGeometry(0.028, 0.008, 5, 10);
        const linkCount = 4;
        for (let li = 0; li < linkCount; li++) {
            const ly = hubY + 0.08 + ((dropTopY - hubY - 0.14) * li) / Math.max(1, linkCount - 1);
            const lk = makeMesh(`brazier_chain_link_${li + 1}`, linkGeo, matIron);
            lk.position.set(0, ly, 0);
            lk.rotation.y = (li % 2) * (Math.PI * 0.5);
            animGroup.add(lk);
        }
        linkGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -0.055], [0.055, -0.035], [0.068, 0], [0.048, 0.042], [0, 0.055]
        ], lodSeg(10, 6));
        const hub = makeMesh('brazier_hub', hubGeo, matBrass);
        hub.position.set(0, hubY, 0);
        animGroup.add(hub);
        hubGeo.dispose();

        const hoopPts = [];
        const hoopSegs = 8;
        for (let hi = 0; hi < hoopSegs; hi++) {
            const ang = (hi / hoopSegs) * Math.PI * 2;
            hoopPts.push([Math.cos(ang) * L.rBrazier, L.brazierY, Math.sin(ang) * L.rBrazier]);
        }
        const hoopGeo = makeTaperedTube(hoopPts, 0.024, lodSeg(16, 12), lodSeg(6, 5), {
            profile: 'rect', closed: true, aspect: 1.55, normalHint: [0, 1, 0]
        });
        const hoop = markNamedPart(makeMesh('brazier_iron_hoop', hoopGeo, matIron));
        animGroup.add(hoop);
        hoopGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, -0.03], [0.032, -0.025], [0.058, 0.02], [0.064, 0.045], [0.044, 0.045], [0, 0.028]
        ], lodSeg(8, 6));
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.046, 0));
        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
            const cx = Math.cos(ang) * L.rBrazier;
            const cz = Math.sin(ang) * L.rBrazier;
            makeStrutBetween(`brazier_strut_${ci + 1}`, [0, hubY - 0.01, 0], [cx, L.brazierY + 0.01, cz], 0.011, matIron, {
                embed: 0.018, parent: animGroup
            });
            const cup = makeMesh(`brazier_cup_${ci + 1}`, cupGeo, matBrass);
            cup.position.set(cx, L.brazierY + 0.028, cz);
            animGroup.add(cup);

            const flame = makeMesh(`brazier_flame_${ci + 1}`, flameGeo, matFlame, false);
            flame.position.set(cx, L.brazierY + 0.115, cz);
            flame.scale.set(0.85, 1.38, 0.85);
            animGroup.add(flame);
        }
        cupGeo.dispose();
        flameGeo.dispose();
    } else {
        const hookGeo = new THREE.TorusGeometry(0.042, 0.011, 6, 10);
        const hook = makeMesh('vault_boss_hook', hookGeo, matIron);
        hook.position.set(0, L.crownY - 0.105, 0);
        animGroup.add(hook);
        hookGeo.dispose();
    }

    // --- 8. Modular 2m Snap Sockets & Walkable Architectural Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    for (const [sx, sz, tag] of cornerSigns) {
        addCollider({
            name: `col_pier_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sx * L.pierCenter, L.springY * 0.5, sz * L.pierCenter],
            halfExtents: [L.pierW * 0.5, L.springY * 0.5, L.pierW * 0.5],
            layer: 'architecture'
        });
    }
    addCollider({
        name: 'col_vault_ceiling',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.archApexY + L.wallH) * 0.5, 0],
        halfExtents: [1.0, (L.wallH - L.archApexY) * 0.5, 1.0],
        layer: 'architecture'
    });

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