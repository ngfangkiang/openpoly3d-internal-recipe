// Asset: savanna_bleached_skull | Pack: savanna_outback | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (biome_rock_scatter) | Rig: static_diorama
// Sculpted bleached savanna bovine skull with sweeping horns, laterite plinth & optional bone scatter

export const meta = {
    id: 'savanna_bleached_skull',
    name: 'Savanna Bleached Skull',
    pack: 'savanna_outback',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'diorama_landmark', 'night_glow_accent', 'equippable_sockets'],
    sceneTags: ['savanna', 'outback', 'skull', 'bleached_bone', 'horns', 'scatter', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sun_bleached', options: ['sun_bleached', 'ochre_dust', 'obsidian_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasScatterAndRelics: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sun-Bleached Skull', values: { colorway: 'sun_bleached', accentColor: '', hornSpan: 1.0, hasScatterAndRelics: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Horned Relic', values: { colorway: 'sun_bleached', accentColor: '', hornSpan: 0.75, hasScatterAndRelics: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Longhorn Mound', values: { colorway: 'ochre_dust', accentColor: '', hornSpan: 1.30, hasScatterAndRelics: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Dusk Spirit Skull', values: { colorway: 'obsidian_relic', accentColor: '#FF9E2C', hornSpan: 1.10, hasScatterAndRelics: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide-Horn Outcrop', values: { colorway: 'ochre_dust', accentColor: '#FF9E2C', hornSpan: 1.25, hasScatterAndRelics: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['savanna_acacia_tree', 'savanna_termite_mound', 'savanna_watering_hole', 'savanna_red_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeSmoothBlob, makeImplicitBlob, makeLoftSurface,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sun_bleached', 'ochre_dust', 'obsidian_relic'], 'sun_bleached');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornSpan = clamp(options.hornSpan, 0.75, 1.30, 1.0);
    const hasScatterAndRelics = options.hasScatterAndRelics !== undefined ? Boolean(options.hasScatterAndRelics) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hornSpan, hasScatterAndRelics, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sun_bleached: {
            bone: '#EDE3CF',
            cavity: '#4A3A2E',
            horn: '#5E4636',
            sand: '#C98E5B',
            rock: '#9B6443',
            grassBase: '#8A6D2D',
            grassTip: '#D8B85A',
            wood: '#7A5638',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        ochre_dust: {
            bone: '#DFC9A6',
            cavity: '#463325',
            horn: '#6B472E',
            sand: '#B87342',
            rock: '#8A5032',
            grassBase: '#7D5C26',
            grassTip: '#C99B44',
            wood: '#6E492D',
            brass: '#C9933B',
            glow: '#FF7B29'
        },
        obsidian_relic: {
            bone: '#CFC8BE',
            cavity: '#2B272A',
            horn: '#343038',
            sand: '#7D695D',
            rock: '#595252',
            grassBase: '#635A3B',
            grassTip: '#A89763',
            wood: '#56473E',
            brass: '#C8A458',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sun_bleached;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hornSpan,
        plinthW: 1.18 * S,
        plinthH: 0.14 * S,
        plinthD: 1.10 * S,
        skullBaseY: 0.12 * S,
        craniumW: 0.34 * S,
        craniumH: 0.28 * S,
        craniumD: 0.36 * S,
        snoutLen: 0.34 * S,
        hornReachX: 0.48 * hornSpan * S,
        hornSweepZ: 0.24 * S,
        hornLiftY: 0.32 * S,
        rHornBase: 0.056 * S,
        rOrbit: 0.068 * S,
        skullCrownY: 0.42 * S
    });

    const matBone = makeMat('mat_skull_bone', 'primary_surface', {
        color: pal.bone,
        roughness: 0.62,
        metalness: 0.02,
        microKind: 'horn_bone',
        aoMode: 'warm',
        aoBottom: 0.62,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCavity = makeMat('mat_skull_cavity', 'secondary_trim', {
        color: pal.cavity,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'horn_bone',
        aoMode: 'warm',
        aoBottom: 0.55
    });
    const matHorn = makeMat('mat_horn_keratin', 'secondary_trim', {
        color: pal.horn,
        roughness: 0.44,
        metalness: 0.06,
        microKind: 'horn_bone',
        aoMode: 'warm',
        aoBottom: 0.60
    });
    const matSand = makeMat('mat_sand_plinth', 'stone_mineral', {
        color: pal.sand,
        roughness: 0.91,
        metalness: 0.01,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.66
    });
    const matRock = makeMat('mat_outcrop_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.87,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.62
    });
    const matWood = makeMat('mat_dry_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matBrass = makeMat('mat_brass_ring', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGrass = makeMat('mat_dry_grass', 'cloth_accent', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('grass_tuft', { size: 256, baseColor: pal.grassBase, tipColor: pal.grassTip }),
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.84,
        metalness: 0.02,
        aoBottom: 0.52
    });
    const matEmber = makeMat('mat_spirit_ember', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const sutureDecalMat = makeCanvasDecal('mat_skull_suture_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(72, 54, 40, 0.72)';
        ctx2d.lineWidth = 4;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.12);
        ctx2d.lineTo(w * 0.48, h * 0.26);
        ctx2d.lineTo(w * 0.53, h * 0.38);
        ctx2d.lineTo(w * 0.49, h * 0.52);
        ctx2d.lineTo(w * 0.52, h * 0.68);
        ctx2d.lineTo(w * 0.50, h * 0.86);
        ctx2d.stroke();

        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.49, h * 0.42);
        ctx2d.lineTo(w * 0.34, h * 0.35);
        ctx2d.lineTo(w * 0.22, h * 0.39);
        ctx2d.moveTo(w * 0.52, h * 0.46);
        ctx2d.lineTo(w * 0.68, h * 0.38);
        ctx2d.lineTo(w * 0.79, h * 0.43);
        ctx2d.stroke();

        ctx2d.fillStyle = 'rgba(148, 96, 56, 0.20)';
        for (let i = 0; i < 24; i++) {
            const px = w * (0.16 + ((i * 37) % 68) * 0.01);
            const py = h * (0.14 + ((i * 53) % 72) * 0.01);
            const pr = 4 + (i % 5) * 2.5;
            ctx2d.beginPath();
            ctx2d.arc(px, py, pr, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02, alphaTest: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sun_bleached;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
        if (matByName.mat_skull_cavity) matByName.mat_skull_cavity.color.set(p.cavity);
        if (matByName.mat_horn_keratin) matByName.mat_horn_keratin.color.set(p.horn);
        if (matByName.mat_sand_plinth) matByName.mat_sand_plinth.color.set(p.sand);
        if (matByName.mat_outcrop_rock) matByName.mat_outcrop_rock.color.set(p.rock);
        if (matByName.mat_dry_wood) matByName.mat_dry_wood.color.set(p.wood);
        if (matByName.mat_brass_ring) matByName.mat_brass_ring.color.set(p.brass);
        if (matByName.mat_spirit_ember) {
            matByName.mat_spirit_ember.color.set(g);
            setDayEmissive(matByName.mat_spirit_ember, g, 0.18);
            setNightEmissive(matByName.mat_spirit_ember, g, 1.55);
        }
    });

    // ---- 1. Grounded Savanna Laterite Plinth & Sandstone Outcrop ----
    const baseGroup = makeGroup('savanna_base_group');
    animGroup.add(baseGroup);

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, 2.35, 0.88);
    const plinthMesh = markNamedPart(makeMesh('savanna_sand_plinth', plinthGeo, matSand));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinthMesh);

    const sandDriftGeo = makeSmoothBlob(0.28 * S, { wSeg: 12, hSeg: 9, amp: 0.08, scaleX: 1.55, scaleY: 0.28, scaleZ: 1.22, seed: 11 });
    const sandDrift = makeMesh('savanna_sand_drift', sandDriftGeo, matSand);
    sandDrift.position.set(0.06 * S, L.plinthH * 0.92, 0.04 * S);
    baseGroup.add(sandDrift);

    const rockMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.06 * S, 0], rx: 0.21 * S, ry: 0.11 * S, rz: 0.18 * S },
        { op: 'add', pos: [0.11 * S, 0.04 * S, 0.06 * S], rx: 0.13 * S, ry: 0.08 * S, rz: 0.12 * S },
        { op: 'sub', pos: [-0.05 * S, 0.13 * S, 0.08 * S], r: 0.07 * S }
    ], { resolution: 20, blend: 0.04 * S, noiseAmp: 0.012 * S, seed: 23 })));
    const rockMain = markNamedPart(makeMesh('savanna_rock_outcrop', rockMainGeo, matRock));
    rockMain.position.set(-0.27 * S, L.plinthH * 0.80, -0.22 * S);
    rockMain.rotation.set(0.04, 0.38, -0.05);
    baseGroup.add(rockMain);

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.05, seed: 37 })));
    for (const [idx, px, pz, ry, sc] of [
        [1, 0.34 * S, -0.26 * S, 0.7, 1.0],
        [2, -0.35 * S, 0.24 * S, 2.1, 0.82],
        [3, 0.26 * S, 0.31 * S, 1.3, 0.72]
    ]) {
        const peb = makeMesh(`savanna_pebble_${idx}`, pebbleGeo, matRock);
        peb.position.set(px, L.plinthH * 0.90, pz);
        peb.rotation.y = ry;
        peb.scale.setScalar(sc);
        baseGroup.add(peb);
    }
    pebbleGeo.dispose();

    // ---- 2. Hero Bleached Savanna Bovine Skull ----
    const skullGroup = makeGroup('savanna_skull_group');
    skullGroup.position.set(0.03 * S, L.skullBaseY + 0.11 * S, -0.02 * S);
    skullGroup.rotation.set(0.14, -0.18, -0.08);
    animGroup.add(skullGroup);

    // 2A. Sculpted Cranium with Negative Orbital & Temporal Hollows
    const craniumGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.03 * S, -0.04 * S], rx: L.craniumW * 0.50, ry: L.craniumH * 0.48, rz: L.craniumD * 0.50 },
        { op: 'add', pos: [0, 0.11 * S, -0.09 * S], rx: L.craniumW * 0.54, ry: 0.075 * S, rz: 0.10 * S },
        { op: 'add', pos: [0, 0.01 * S, 0.12 * S], rx: 0.115 * S, ry: 0.095 * S, rz: 0.14 * S },
        { op: 'add', pos: [0.13 * S, 0.05 * S, 0.03 * S], rx: 0.068 * S, ry: 0.055 * S, rz: 0.08 * S },
        { op: 'add', pos: [-0.13 * S, 0.05 * S, 0.03 * S], rx: 0.068 * S, ry: 0.055 * S, rz: 0.08 * S },
        { op: 'sub', pos: [0.125 * S, 0.015 * S, 0.075 * S], r: L.rOrbit * 0.96 },
        { op: 'sub', pos: [-0.125 * S, 0.015 * S, 0.075 * S], r: L.rOrbit * 0.96 },
        { op: 'sub', pos: [0, -0.06 * S, 0.19 * S], r: 0.055 * S }
    ], { resolution: 26, blend: 0.032 * S, noiseAmp: 0.005 * S, creaseAO: 0.24, seed: 51 }));
    const craniumMesh = markNamedPart(makeMesh('skull_cranium', craniumGeo, matBone));
    skullGroup.add(craniumMesh);

    // 2B. Tapered Snout / Maxilla Loft (+Z)
    const snoutPath = [
        [0, 0.025 * S, 0.06 * S],
        [0, 0.005 * S, 0.17 * S],
        [0, -0.025 * S, 0.29 * S],
        [0, -0.052 * S, 0.39 * S]
    ];
    const snoutGeo = bakeConvexEdgeHighlight(makeLoftSurface(snoutPath, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.115 * S, scaleY: 0.092 * S },
        { t: 0.38, profile: 'd_trim', scaleX: 0.096 * S, scaleY: 0.078 * S },
        { t: 0.76, profile: 'd_trim', scaleX: 0.076 * S, scaleY: 0.058 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.058 * S, scaleY: 0.036 * S }
    ], { tubularSeg: 14, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true }));
    const snoutMesh = markNamedPart(makeMesh('skull_snout', snoutGeo, matBone));
    skullGroup.add(snoutMesh);

    // 2C. Nasal Bridge Crest & Deep Nasal Aperture
    const nasalBridgeGeo = makeTaperedTube([
        [0, 0.105 * S, 0.03 * S],
        [0, 0.078 * S, 0.16 * S],
        [0, 0.034 * S, 0.28 * S],
        [0, -0.008 * S, 0.35 * S]
    ], [0.038 * S, 0.034 * S, 0.026 * S, 0.015 * S], 10, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] });
    const nasalBridge = makeMesh('skull_nasal_bridge', nasalBridgeGeo, matBone);
    skullGroup.add(nasalBridge);

    const nasalCavityGeo = makeRoundedBox(0.062 * S, 0.044 * S, 0.095 * S, 0.016 * S, 2, 2.3);
    const nasalCavity = makeMesh('skull_nasal_cavity', nasalCavityGeo, matCavity);
    nasalCavity.position.set(0, -0.018 * S, 0.335 * S);
    nasalCavity.rotation.x = 0.26;
    skullGroup.add(nasalCavity);

    const nasalSeptumGeo = makeRoundedBox(0.014 * S, 0.040 * S, 0.098 * S, 0.004 * S, 1, 2.4);
    const nasalSeptum = makeMesh('skull_nasal_septum', nasalSeptumGeo, matBone);
    nasalSeptum.position.set(0, -0.014 * S, 0.342 * S);
    nasalSeptum.rotation.x = 0.26;
    skullGroup.add(nasalSeptum);

    // 2D. Orbital Rim Collars, Dark Eye Sockets & Zygomatic Cheek Arches
    const orbitRimPts = [];
    for (let k = 0; k < 12; k++) {
        const ang = (k / 12) * Math.PI * 2;
        orbitRimPts.push([Math.cos(ang) * L.rOrbit * 0.82, Math.sin(ang) * L.rOrbit * 0.72, 0]);
    }
    const orbitRimGeo = makeTaperedTube(orbitRimPts, 0.017 * S, 16, 8, { closed: true });
    const orbitCavityGeo = makeSmoothBlob(L.rOrbit * 0.74, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 0.90, scaleZ: 0.65, seed: 61 });
    const toothGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.026 * S, 0.007 * S, 1, 2.4, 0.82);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const rim = makeMesh(`skull_orbit_rim_${sideTag}`, orbitRimGeo, matBone);
        rim.position.set(sgn * 0.128 * S, 0.018 * S, 0.072 * S);
        rim.rotation.set(0.08, sgn * 1.05, 0);
        skullGroup.add(rim);

        const cav = makeMesh(`skull_orbit_cavity_${sideTag}`, orbitCavityGeo, matCavity);
        cav.position.set(sgn * 0.106 * S, 0.016 * S, 0.064 * S);
        skullGroup.add(cav);

        const zygGeo = makeTaperedTube([
            [sgn * 0.122 * S, -0.024 * S, 0.095 * S],
            [sgn * 0.158 * S, -0.034 * S, 0.005 * S],
            [sgn * 0.132 * S, -0.020 * S, -0.095 * S]
        ], [0.020 * S, 0.022 * S, 0.018 * S], 10, 8);
        const zyg = makeMesh(`skull_zygomatic_${sideTag}`, zygGeo, matBone);
        skullGroup.add(zyg);

        for (let t = 0; t < 4; t++) {
            const tooth = makeMesh(`skull_molar_${sideTag}_${t + 1}`, toothGeo, matBone);
            tooth.position.set(sgn * (0.068 - t * 0.006) * S, -0.056 * S - t * 0.007 * S, (0.145 + t * 0.042) * S);
            tooth.rotation.z = sgn * -0.10;
            skullGroup.add(tooth);
        }
    }
    orbitRimGeo.dispose();
    orbitCavityGeo.dispose();
    toothGeo.dispose();

    // 2E. Back-3/4 Detail: Occipital Nuchal Crest & Vertebral Condyle Collar
    const nuchalCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.craniumW * 0.86, 0.078 * S, 0.088 * S, 0.028 * S, 2, 2.4));
    const nuchalCrest = markNamedPart(makeMesh('skull_nuchal_crest', nuchalCrestGeo, matBone));
    nuchalCrest.position.set(0, 0.105 * S, -0.165 * S);
    nuchalCrest.rotation.x = -0.22;
    skullGroup.add(nuchalCrest);

    const condyleGeo = makeLatheProfile([
        [0, -0.022 * S],
        [0.068 * S, -0.020 * S],
        [0.074 * S, 0.005 * S],
        [0.056 * S, 0.028 * S],
        [0, 0.030 * S]
    ], 14);
    const condyle = makeMesh('skull_occipital_condyle', condyleGeo, matBone);
    condyle.position.set(0, -0.035 * S, -0.175 * S);
    condyle.rotation.x = Math.PI * 0.5;
    skullGroup.add(condyle);

    const foramenGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.85, scaleZ: 0.5, seed: 73 });
    const foramen = makeMesh('skull_foramen_cavity', foramenGeo, matCavity);
    foramen.position.set(0, -0.036 * S, -0.194 * S);
    skullGroup.add(foramen);

    // 2F. Sweeping Ridged Savanna Horns + Asymmetric Tribal Brass Band
    const hornRingGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rHornBase * 1.08, -0.016 * S],
        [L.rHornBase * 1.18, 0],
        [L.rHornBase * 1.06, 0.016 * S],
        [0, 0.018 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const asymLift = sgn > 0 ? 0.94 : 1.06;
        const hornPts = [
            [sgn * 0.11 * S, 0.115 * S, -0.095 * S],
            [sgn * (0.19 + 0.08 * hornSpan) * S, 0.105 * S, -0.085 * S],
            [sgn * (0.29 + 0.14 * hornSpan) * S, 0.125 * S, -0.025 * S],
            [sgn * L.hornReachX, 0.215 * S * asymLift, L.hornSweepZ * 0.52],
            [sgn * (L.hornReachX * 0.88), (0.115 * S + L.hornLiftY * asymLift), L.hornSweepZ]
        ];
        const hornRadii = [
            L.rHornBase * 1.04,
            L.rHornBase * 0.92,
            L.rHornBase * 0.72,
            L.rHornBase * 0.42,
            0.010 * S
        ];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, hornRadii, 18, 12));
        const hornMesh = markNamedPart(makeMesh(`skull_horn_${sideTag}`, hornGeo, matHorn));
        skullGroup.add(hornMesh);

        for (let r = 0; r < 3; r++) {
            const frac = 0.14 + r * 0.12;
            const rx = sgn * (0.13 + frac * (0.22 + 0.10 * hornSpan)) * S;
            const ry = (0.112 + r * 0.002) * S;
            const rz = (-0.092 + r * 0.012) * S;
            const ring = makeMesh(`horn_ridge_${sideTag}_${r + 1}`, hornRingGeo, matHorn);
            ring.position.set(rx, ry, rz);
            ring.rotation.z = sgn * (Math.PI * 0.5 - 0.12);
            ring.scale.setScalar(1.0 - r * 0.11);
            skullGroup.add(ring);
        }

        // Hero Asymmetry: Aged brass expedition band clasped on the left horn
        if (sgn > 0) {
            const brassBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.028 * S],
                [L.rHornBase * 0.84, -0.026 * S],
                [L.rHornBase * 0.90, 0],
                [L.rHornBase * 0.84, 0.026 * S],
                [0, 0.028 * S]
            ], 14));
            const brassBand = markNamedPart(makeMesh('horn_brass_band_l', brassBandGeo, matBrass));
            brassBand.position.set(0.28 * S + 0.10 * hornSpan * S, 0.124 * S, -0.032 * S);
            brassBand.rotation.set(0.18, -0.35, Math.PI * 0.44);
            skullGroup.add(brassBand);
        }
    }
    hornRingGeo.dispose();

    // 2G. Localized Desert Spirit Amber Gem (Nestled inside Left Eye Cavity)
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.78, seed: 89 })));
    const emberMesh = markNamedPart(makeMesh('skull_spirit_ember', emberGeo, matEmber, false));
    emberMesh.position.set(0.116 * S, 0.016 * S, 0.072 * S);
    emberMesh.rotation.set(0.15, 0.65, -0.20);
    skullGroup.add(emberMesh);

    // 2H. 512px Cranial Suture & Sun-Crack Decal on Forehead
    mountSurfaceDecal('skull_forehead_suture', craniumMesh, sutureDecalMat, [0.22 * S, 0.24 * S], {
        face: '+y',
        offsetUV: [0, -0.01 * S],
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: skullGroup
    });

    // ---- 3. Conditional Savanna Scatter, Half-Buried Bones & Sun-Stone Relic ----
    if (hasScatterAndRelics) {
        const scatterGroup = makeGroup('savanna_scatter_group');
        animGroup.add(scatterGroup);

        // 3A. Half-Buried Lower Jawbone (Front-Right Sand)
        const jawGeo = makeTaperedTube([
            [0.24 * S, L.plinthH * 0.86, 0.12 * S],
            [0.32 * S, L.plinthH * 0.96, 0.23 * S],
            [0.26 * S, L.plinthH * 1.02, 0.36 * S],
            [0.16 * S, L.plinthH * 0.94, 0.40 * S]
        ], [0.026 * S, 0.032 * S, 0.024 * S, 0.016 * S], 12, 8);
        const jawMesh = markNamedPart(makeMesh('savanna_scattered_jaw', jawGeo, matBone));
        scatterGroup.add(jawMesh);

        // 3B. Twin Curved Bleached Ribs Emerging from Rear-Right Sand
        for (const [rIdx, rPts] of [
            [1, [
                [0.18 * S, L.plinthH * 0.78, -0.34 * S],
                [0.28 * S, L.plinthH + 0.08 * S, -0.28 * S],
                [0.35 * S, L.plinthH + 0.12 * S, -0.16 * S],
                [0.37 * S, L.plinthH + 0.07 * S, -0.06 * S]
            ]],
            [2, [
                [0.08 * S, L.plinthH * 0.78, -0.39 * S],
                [0.17 * S, L.plinthH + 0.06 * S, -0.35 * S],
                [0.25 * S, L.plinthH + 0.09 * S, -0.26 * S],
                [0.28 * S, L.plinthH + 0.04 * S, -0.19 * S]
            ]]
        ]) {
            const ribGeo = makeTaperedTube(rPts, [0.022 * S, 0.020 * S, 0.016 * S, 0.010 * S], 12, 8, { profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0] });
            const ribMesh = makeMesh(`savanna_rib_${rIdx}`, ribGeo, matBone);
            scatterGroup.add(ribMesh);
        }

        // 3C. Weathered Acacia Snag Branch Embedded in Rear-Left Outcrop
        const branchMainGeo = makeTaperedTube([
            [-0.29 * S, L.plinthH * 0.92, -0.24 * S],
            [-0.36 * S, L.plinthH + 0.14 * S, -0.28 * S],
            [-0.41 * S, L.plinthH + 0.27 * S, -0.24 * S],
            [-0.38 * S, L.plinthH + 0.36 * S, -0.17 * S]
        ], [0.028 * S, 0.022 * S, 0.016 * S, 0.008 * S], 10, 8);
        const branchMain = markNamedPart(makeMesh('savanna_acacia_snag', branchMainGeo, matWood));
        scatterGroup.add(branchMain);

        const branchForkGeo = makeTaperedTube([
            [-0.36 * S, L.plinthH + 0.14 * S, -0.28 * S],
            [-0.43 * S, L.plinthH + 0.21 * S, -0.33 * S],
            [-0.47 * S, L.plinthH + 0.25 * S, -0.31 * S]
        ], [0.016 * S, 0.012 * S, 0.006 * S], 8, 6);
        const branchFork = makeMesh('savanna_acacia_fork', branchForkGeo, matWood);
        scatterGroup.add(branchFork);

        // 3D. Carved Savanna Sun-Stone Tablet with 512px Civilization Motif Decal
        const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.048 * S, 0.016 * S, 2, 2.4, 0.86));
        const tabletMesh = markNamedPart(makeMesh('savanna_sun_tablet', tabletGeo, matRock));
        tabletMesh.position.set(-0.34 * S, L.plinthH + 0.085 * S, 0.05 * S);
        tabletMesh.rotation.set(-0.18, 0.56, 0.08);
        scatterGroup.add(tabletMesh);

        const sunMotifMat = makeCanvasDecal('mat_savanna_sun_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.rock,
                primaryColor: pal.bone,
                accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.62, metalness: 0.08 });
        mountSurfaceDecal('savanna_sun_tablet_decal', tabletMesh, sunMotifMat, [0.12 * S, 0.12 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: scatterGroup
        });

        // 3E. Grounded Dry Savanna Grass Clumps (Strictly Inside Plinth Footprint)
        for (const [gIdx, gx, gz, gw, gh] of [
            [1, -0.36 * S, -0.09 * S, 0.18 * S, 0.20 * S],
            [2, 0.36 * S, -0.14 * S, 0.16 * S, 0.17 * S],
            [3, -0.18 * S, 0.34 * S, 0.15 * S, 0.15 * S]
        ]) {
            const clump = makeGroundFoliageClump(`savanna_grass_clump_${gIdx}`, matGrass, {
                blades: 7,
                width: gw,
                height: gh,
                tiltDeg: 18 + rand() * 8
            });
            clump.position.set(gx, L.plinthH * 0.90, gz);
            clump.rotation.y = rand() * Math.PI * 2;
            scatterGroup.add(clump);
        }
    }

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.02 * S, L.skullCrownY, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_savanna_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(skullGroup, { name: 'col_savanna_skull', type: 'box', parentNode: animGroup, layer: 'prop' });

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