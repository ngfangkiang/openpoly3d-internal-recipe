// Asset: modular_ice_cave_arch | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// 2m seamless glacial cave archway with faceted ice ribs, frost crystals & optional mining timber braces.

export const meta = {
    id: 'modular_ice_cave_arch',
    name: 'Modular Ice Cave Arch',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_arch', 'tiling_wall'],
    sceneTags: ['ice', 'cave', 'arch', 'modular', 'glacier', 'mining', 'frost'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_blue', options: ['glacier_blue', 'deep_permafrost', 'aurora_crystal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archSpan: { type: 'number', group: 'proportion', default: 1.18, min: 1.04, max: 1.32, step: 0.07 },
        hasTimberBrace: { type: 'boolean', group: 'structure', default: true },
        icicleDensity: { type: 'select', group: 'structure', default: 'medium', options: ['none', 'medium', 'dense'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Glacier Mine Arch',
            values: { colorway: 'glacier_blue', accentColor: '', wallHeight: 3.0, archSpan: 1.18, hasTimberBrace: true, icicleDensity: 'medium', nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Permafrost',
            values: { colorway: 'deep_permafrost', accentColor: '', wallHeight: 2.6, archSpan: 1.04, hasTimberBrace: false, icicleDensity: 'none', nightMode: false }
        },
        grand_max: {
            label: 'Grand Cavern Portal',
            values: { colorway: 'glacier_blue', accentColor: '', wallHeight: 3.4, archSpan: 1.32, hasTimberBrace: true, icicleDensity: 'dense', nightMode: false }
        },
        night_or_state: {
            label: 'Aurora Frost Night',
            values: { colorway: 'aurora_crystal', accentColor: '#00E5FF', wallHeight: 3.0, archSpan: 1.18, hasTimberBrace: true, icicleDensity: 'dense', nightMode: true }
        },
        alt_silhouette: {
            label: 'Wide Frozen Vault',
            values: { colorway: 'deep_permafrost', accentColor: '#7C5CFF', wallHeight: 3.2, archSpan: 1.25, hasTimberBrace: false, icicleDensity: 'dense', nightMode: false }
        }
    },
    relatedAssets: ['modular_ice_cave_wall', 'mine_cart_frost_ore', 'glacial_crystal_lantern', 'timber_mine_support_beam'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_blue', 'deep_permafrost', 'aurora_crystal'], 'glacier_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archSpan = clamp(options.archSpan, 1.04, 1.32, 1.18);
    const hasTimberBrace = options.hasTimberBrace !== undefined ? Boolean(options.hasTimberBrace) : true;
    const icicleDensity = pick(options.icicleDensity, ['none', 'medium', 'dense'], 'medium');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archSpan, hasTimberBrace, icicleDensity, nightMode });

    const profile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_blue: {
            rock: '#5D6C7C', rockDark: '#44505E', ice: '#7EC8E3', snow: '#EAF4FA',
            wood: '#7D5434', iron: '#3A424C', crystal: '#00E5FF', lantern: '#FF9E2C'
        },
        deep_permafrost: {
            rock: '#4E5868', rockDark: '#363E4B', ice: '#68A4C8', snow: '#DDE9F2',
            wood: '#634129', iron: '#313740', crystal: '#7C5CFF', lantern: '#FFAE42'
        },
        aurora_crystal: {
            rock: '#536278', rockDark: '#3A4659', ice: '#72D6D8', snow: '#E8F7F8',
            wood: '#6E4B32', iron: '#38404A', crystal: '#38F2C8', lantern: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_blue;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.62,
        archW: archSpan,
        pierW: (2.0 - archSpan) * 0.5,
        dadoH: 0.44,
        crownH: 0.30,
        archSpringY: wallHeight * 0.54,
        archApexY: wallHeight - 0.30 - 0.16,
        postW: 0.13,
        postD: 0.13,
        smooth: clamp(profile.smoothness, 2.2, 2.65, 2.45)
    });

    const matRock = makeMat('mat_cave_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: profile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matRockDark = makeMat('mat_cave_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matIce = makeMat('mat_glacial_ice', 'secondary_trim', {
        color: pal.ice, roughness: 0.14, metalness: 0.12,
        clearcoat: 0.6, clearcoatRoughness: 0.12, aoYRange: [0, L.wallH]
    });
    const matSnow = makeMat('mat_snow_cap', 'primary_surface', {
        color: pal.snow, roughness: 0.82, metalness: 0.0, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_mine_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_mine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_frost_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.28,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: pal.lantern, roughness: 0.12, metalness: 0.06,
        emissive: pal.lantern, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: pal.lantern, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.lantern, nightEmissiveIntensity: 1.65
    });

    const matSignDecal = makeCanvasDecal('mat_ice_sector_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B3440';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9AD8F0';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8F6FC';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ICE-04', w * 0.5, h * 0.42, w - 36);
        ctx.fillStyle = '#7EC8E3';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('FROST VEIN', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 192, roughness: 0.48, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_blue;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_cave_rock) matByName.mat_cave_rock.color.set(p.rock);
        if (matByName.mat_cave_rock_dark) matByName.mat_cave_rock_dark.color.set(p.rockDark);
        if (matByName.mat_glacial_ice) matByName.mat_glacial_ice.color.set(p.ice);
        if (matByName.mat_snow_cap) matByName.mat_snow_cap.color.set(p.snow);
        if (matByName.mat_mine_timber) matByName.mat_mine_timber.color.set(p.wood);
        if (matByName.mat_frost_crystal) {
            matByName.mat_frost_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_frost_crystal, cHex, 0.28);
            setNightEmissive(matByName.mat_frost_crystal, cHex, 1.55);
        }
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(p.lantern);
            setDayEmissive(matByName.mat_lantern_core, p.lantern, 0.25);
            setNightEmissive(matByName.mat_lantern_core, p.lantern, 1.65);
        }
    });

    // 1. Structural 2.000m Flat-X Mating Piers & Dado Plinths
    const pierH = L.wallH - L.crownH;
    const pierGeo = makeRoundedBox(L.pierW, pierH, L.wallD, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoW = L.pierW - 0.024;
    const dadoGeo = makeRoundedBox(dadoW, L.dadoH, L.wallD + 0.056, 0.018, 2, L.smooth);
    const veinGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.085, pierH * 0.56, L.wallD + 0.036, 0.014, 1, 2.3)));
    const threshGeo = makeRoundedBox(0.14, 0.09, L.wallD + 0.12, 0.016, 1, 2.4);

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matRock));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = markNamedPart(makeMesh(`wall_dado_${tag}`, dadoGeo, matRockDark));
        dado.position.set(sgn * (L.wallW * 0.5 - 0.016 - dadoW * 0.5), L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const iceVein = markNamedPart(makeMesh(`glacial_ice_vein_${tag}`, veinGeo, matIce));
        iceVein.position.set(sgn * (L.archW * 0.5 + L.pierW * 0.44), L.dadoH + pierH * 0.34, 0);
        iceVein.rotation.z = sgn * 0.08;
        animGroup.add(iceVein);

        const thresh = makeMesh(`floor_threshold_${tag}`, threshGeo, matRockDark);
        thresh.position.set(sgn * (L.archW * 0.5 + 0.05), 0.045, 0);
        animGroup.add(thresh);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    veinGeo.dispose();
    threshGeo.dispose();

    // 2. Seamless 2.000m Top Crown Lintel
    const crownGeo = makeRoundedBox(L.wallW, L.crownH, L.wallD, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const crownMesh = markNamedPart(makeMesh('wall_crown_lintel', crownGeo, matRock));
    crownMesh.position.set(0, L.wallH - L.crownH * 0.5, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    // 3. Curved Arch Spandrel & Front/Back Sculpted Glacial Ice Ribs
    const spandrelHalfW = L.archW * 0.5 + 0.022;
    const spandrelTopY = L.wallH - L.crownH + 0.016;
    const archRise = L.archApexY - L.archSpringY;
    const spandrelPts = [
        [spandrelHalfW, spandrelTopY],
        [-spandrelHalfW, spandrelTopY],
        [-spandrelHalfW, L.archSpringY]
    ];
    const archSegs = 8;
    for (let i = archSegs; i >= 0; i--) {
        const ang = (i / archSegs) * Math.PI;
        const ax = Math.cos(ang) * (L.archW * 0.5);
        const ay = L.archSpringY + Math.pow(Math.sin(ang), 0.85) * archRise;
        spandrelPts.push([ax, ay]);
    }
    spandrelPts.push([spandrelHalfW, L.archSpringY]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.028, 0.010, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 });
    const spandrelMesh = markNamedPart(makeMesh('arch_spandrel_core', spandrelGeo, matRockDark));
    animGroup.add(spandrelMesh);
    spandrelGeo.dispose();

    const ribPts = [];
    const ribOuterRx = L.archW * 0.5 + 0.135;
    const ribOuterRise = archRise + 0.13;
    const ribInnerRx = L.archW * 0.5 - 0.014;
    const ribInnerRise = archRise - 0.012;
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        ribPts.push([Math.cos(ang) * ribOuterRx, L.archSpringY - 0.04 + Math.pow(Math.sin(ang), 0.85) * ribOuterRise]);
    }
    for (let i = archSegs; i >= 0; i--) {
        const ang = (i / archSegs) * Math.PI;
        ribPts.push([Math.cos(ang) * ribInnerRx, L.archSpringY - 0.04 + Math.pow(Math.sin(ang), 0.85) * ribInnerRise]);
    }
    const ribGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(ribPts, 0.088, 0.012, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 })));
    for (const [tag, zPos] of [['front', L.wallD * 0.5 - 0.010], ['back', -(L.wallD * 0.5 - 0.010)]]) {
        const rib = markNamedPart(makeMesh(`arch_ice_rib_${tag}`, ribGeo, matIce));
        rib.position.set(0, 0, zPos);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
        [[-0.14, 0.17], [0.14, 0.17], [0.09, -0.15], [0, -0.21], [-0.09, -0.15]],
        L.wallD + 0.11, 0.014, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
    )));
    const keystoneMesh = markNamedPart(makeMesh('arch_ice_keystone', keystoneGeo, matIce));
    keystoneMesh.position.set(0, L.archApexY + 0.06, 0);
    animGroup.add(keystoneMesh);
    keystoneGeo.dispose();

    // 4. Anti-Tiling Chiseled Rock Strata Relief (Front & Back, strictly |x| <= 0.94m)
    const strataSpecs = [
        [-1, 0.78, 1, 0.24, 0.18],
        [1, 1.12, 1, 0.22, 0.16],
        [-1, 1.88, 1, 0.25, 0.17],
        [1, 2.02, -1, 0.24, 0.18],
        [-1, 1.34, -1, 0.23, 0.16],
        [1, 0.72, -1, 0.22, 0.17]
    ];
    for (let i = 0; i < strataSpecs.length; i++) {
        const [sgnX, yPos, sgnZ, sw, sh] = strataSpecs[i];
        const safeW = Math.min(sw, L.pierW * 0.68);
        const strataGeo = makeFaceted(makeRoundedBox(safeW, sh, 0.056, 0.012, 1, 2.3));
        const strata = makeMesh(`rock_strata_${i + 1}`, strataGeo, i % 2 === 0 ? matRockDark : matRock);
        strata.position.set(
            sgnX * (L.archW * 0.5 + L.pierW * 0.50),
            Math.min(yPos, L.wallH - L.crownH - 0.18),
            sgnZ * (L.wallD * 0.5 + 0.014)
        );
        strata.rotation.z = (rand() - 0.5) * 0.07;
        animGroup.add(strata);
        strataGeo.dispose();
    }

    // 5. Snowdrift Crown Pillows (Top-Down Polish, strictly |x| <= 0.94m)
    const snowSpecs = [
        ['l', -0.62, 0.62, 0.11, L.wallD + 0.06],
        ['c', 0.02, 0.68, 0.13, L.wallD + 0.08],
        ['r', 0.63, 0.60, 0.10, L.wallD + 0.05]
    ];
    for (const [tag, sx, sw, sh, sd] of snowSpecs) {
        const snowGeo = makeRoundedBox(sw, sh, sd, 0.042, 2, 2.2, 0.88);
        const snow = markNamedPart(makeMesh(`snow_drift_cap_${tag}`, snowGeo, matSnow));
        snow.position.set(sx, L.wallH + sh * 0.34, 0);
        animGroup.add(snow);
        snowGeo.dispose();
    }

    // 6. Bioluminescent Frost Crystal Clusters (<= 10% Emissive Accent)
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.052, 0.04], [0.046, 0.20], [0, 0.31]
    ], 5)));
    const crystalPlacements = [
        [-1, L.dadoH - 0.02, L.wallD * 0.5 + 0.02, 0.24, 0.18, 0.95],
        [-1, L.dadoH - 0.04, L.wallD * 0.5 + 0.04, 0.38, -0.22, 0.72],
        [1, L.dadoH - 0.02, -(L.wallD * 0.5 + 0.02), -0.26, 0.16, 0.90],
        [1, L.archSpringY + 0.16, L.wallD * 0.5 + 0.02, 0.30, -0.32, 0.78]
    ];
    for (let i = 0; i < crystalPlacements.length; i++) {
        const [sgnX, cy, cz, rx, rz, sc] = crystalPlacements[i];
        const crys = markNamedPart(makeMesh(`frost_crystal_${i + 1}`, shardGeo, matCrystal));
        crys.position.set(sgnX * (L.archW * 0.5 + L.pierW * 0.38), cy, cz);
        crys.rotation.set(rx, rand() * Math.PI, rz);
        crys.scale.set(sc, sc, sc);
        animGroup.add(crys);
    }
    shardGeo.dispose();

    // 7. Riveted Cave Sector Sign Plate + Stencil Decal
    const signPlateGeo = makeRoundedBox(0.26, 0.19, 0.030, 0.008, 1, 2.5);
    const signPlate = markNamedPart(makeMesh('cave_sector_plate', signPlateGeo, matIron));
    signPlate.position.set(L.archW * 0.5 + L.pierW * 0.52, Math.min(1.46, L.archSpringY - 0.08), L.wallD * 0.5 + 0.008);
    animGroup.add(signPlate);
    signPlateGeo.dispose();

    mountSurfaceDecal('cave_sector_decal', signPlate, matSignDecal, [0.22, 0.15], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 8. Structure Knob A: Optional Mining Timber Support Frame & Hanging Frost Lantern
    if (hasTimberBrace) {
        const postH = L.archSpringY + 0.10;
        const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.012, 1, 2.4);
        const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.15, L.postD + 0.028, 0.008, 1, 2.7));
        const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, L.postD + 0.044, 6);
        boltGeo.rotateX(Math.PI * 0.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * (L.archW * 0.5 - L.postW * 0.5 + 0.014);
            const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matWood));
            post.position.set(px, postH * 0.5, 0);
            animGroup.add(post);

            const knee = makeStrutBetween(
                `timber_knee_${tag}`,
                [px, postH - 0.42, 0],
                [sgn * (L.archW * 0.5 - 0.34), postH - 0.02, 0],
                0.046, matWood, { embed: 0.022, radialSeg: 6, parent: animGroup }
            );
            markNamedPart(knee);

            const gusset = makeMesh(`iron_gusset_${tag}`, gussetGeo, matIron);
            gusset.position.set(px - sgn * 0.01, postH - 0.06, 0);
            animGroup.add(gusset);

            for (const by of [postH - 0.10, 0.24]) {
                const bolt = makeMesh(`iron_bolt_${tag}_${by > 0.5 ? 'top' : 'bot'}`, boltGeo, matIron);
                bolt.position.set(px, by, 0);
                animGroup.add(bolt);
            }
        }
        postGeo.dispose();
        gussetGeo.dispose();
        boltGeo.dispose();

        const beamGeo = makeRoundedBox(L.archW + 0.04, 0.13, L.postD + 0.014, 0.012, 1, 2.4);
        const headerBeam = markNamedPart(makeMesh('timber_collar_beam', beamGeo, matWood));
        headerBeam.position.set(0, postH + 0.01, 0);
        animGroup.add(headerBeam);
        beamGeo.dispose();

        // Hanging Iron Mining Lantern on Left Post
        const lx = -(L.archW * 0.5 - L.postW - 0.08);
        const ly = postH - 0.34;
        const lz = L.postD * 0.5 + 0.09;
        const bracket = makeStrutBetween('lantern_arm', [-(L.archW * 0.5 - L.postW * 0.5), ly + 0.12, 0], [lx, ly + 0.12, lz], 0.016, matIron, { embed: 0.018, radialSeg: 6, parent: animGroup });
        markNamedPart(bracket);

        const capGeo = makeLatheProfile([[0, 0], [0.068, 0.015], [0.045, 0.06], [0, 0.09]], 6);
        const lanternCap = markNamedPart(makeMesh('lantern_hood', capGeo, matIron));
        lanternCap.position.set(lx, ly + 0.03, lz);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const coreGeo = makeLatheProfile([[0, 0], [0.046, 0.01], [0.046, 0.11], [0, 0.12]], 6);
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', coreGeo, matLanternGlow, false));
        lanternCore.position.set(lx, ly - 0.08, lz);
        animGroup.add(lanternCore);
        coreGeo.dispose();
    }

    // 9. Structure Knob B: Hanging Icicle Clusters along Arch Soffit & Crown
    if (icicleDensity !== 'none') {
        const icicleCount = icicleDensity === 'dense' ? 9 : 5;
        for (let i = 0; i < icicleCount; i++) {
            const frac = (i + 0.5) / icicleCount;
            const ang = 0.18 * Math.PI + frac * 0.64 * Math.PI;
            const ix = Math.cos(ang) * (L.archW * 0.46);
            const iy = L.archSpringY + Math.pow(Math.sin(ang), 0.85) * (archRise - 0.01);
            const iz = ((i % 3) - 1) * (L.wallD * 0.30);
            const iLen = (0.16 + (i % 3) * 0.075) * (icicleDensity === 'dense' ? 1.12 : 0.92);
            const rBase = 0.026 + (i % 2) * 0.010;
            const icicleGeo = makeFaceted(makeLatheProfile([
                [0, 0], [rBase * 0.55, iLen * 0.45], [rBase, iLen], [0, iLen]
            ], 5));
            const icicle = makeMesh(`arch_icicle_${i + 1}`, icicleGeo, matIce);
            icicle.position.set(ix, iy - iLen + 0.032, iz);
            animGroup.add(icicle);
            icicleGeo.dispose();
        }
        if (icicleDensity === 'dense') {
            const upperShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.048, 0.05], [0.036, 0.24], [0, 0.36]
            ], 5)));
            for (const sgn of [-1, 1]) {
                const spire = makeMesh(`crown_ice_spire_${sgn > 0 ? 'l' : 'r'}`, upperShardGeo, matIce);
                spire.position.set(sgn * 0.44, L.wallH - 0.02, sgn * 0.08);
                spire.rotation.set(sgn * 0.12, 0.4, -sgn * 0.18);
                animGroup.add(spire);
            }
            upperShardGeo.dispose();
        }
    }

    // 10. Seamless 2m Sockets & Walk-Through Architecture Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([crownMesh, spandrelMesh], { name: 'col_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}