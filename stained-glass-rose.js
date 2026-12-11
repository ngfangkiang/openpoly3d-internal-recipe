// Asset: stained_glass_rose | Pack: abstract_hero | OpenPoly3D V1.0 Recipe
// Sculpted Tiffany-style leaded stained glass rose on a turned walnut & brass plinth
// with optional cathedral rose-window halo arch and leaded glass bell cloche.

export const meta = {
    id: 'stained_glass_rose',
    name: 'Stained Glass Rose',
    pack: 'abstract_hero',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['stained_glass', 'rose', 'cathedral', 'tiffany', 'sculpture', 'royal', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_ruby', options: ['cathedral_ruby', 'amber_sunset', 'sapphire_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bloomOpenness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasGlassCloche: { type: 'boolean', group: 'structure', default: true },
        hasHaloArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cathedral Ruby Rose',
            values: { colorway: 'cathedral_ruby', accentColor: '', bloomOpenness: 1.0, hasGlassCloche: true, hasHaloArch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Budding Tabletop Rose',
            values: { colorway: 'amber_sunset', accentColor: '', bloomOpenness: 0.75, hasGlassCloche: false, hasHaloArch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cathedral Reliquary',
            values: { colorway: 'cathedral_ruby', accentColor: '#FF9E2C', bloomOpenness: 1.25, hasGlassCloche: true, hasHaloArch: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Nocturne Lantern Rose',
            values: { colorway: 'sapphire_twilight', accentColor: '#FF3B6B', bloomOpenness: 1.05, hasGlassCloche: true, hasHaloArch: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Filigree Rose',
            values: { colorway: 'amber_sunset', accentColor: '#FF9E2C', bloomOpenness: 1.15, hasGlassCloche: false, hasHaloArch: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stained_glass_lantern', 'gothic_rose_window', 'crystal_lotus_sculpture', 'brass_astrolabe_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_ruby', 'amber_sunset', 'sapphire_twilight'], 'cathedral_ruby');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bloomOpenness = clamp(options.bloomOpenness, 0.75, 1.25, 1.0);
    const hasGlassCloche = options.hasGlassCloche !== undefined ? Boolean(options.hasGlassCloche) : true;
    const hasHaloArch = options.hasHaloArch !== undefined ? Boolean(options.hasHaloArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bloomOpenness, hasGlassCloche, hasHaloArch, nightMode, scale: S });

    const PALETTES = {
        cathedral_ruby: {
            petalOuter: '#B81D3A',
            petalInner: '#E63B5C',
            leaf: '#2D8A56',
            velvet: '#3D1524',
            wood: '#5A3A24',
            brass: '#D4A24C',
            lead: '#2C313A',
            glow: '#FF9E2C'
        },
        amber_sunset: {
            petalOuter: '#C95B1E',
            petalInner: '#F49D37',
            leaf: '#3B8C5A',
            velvet: '#362218',
            wood: '#6E4726',
            brass: '#DCAC56',
            lead: '#32363E',
            glow: '#FFE066'
        },
        sapphire_twilight: {
            petalOuter: '#254FA8',
            petalInner: '#4F8EF7',
            leaf: '#237A6B',
            velvet: '#1B233B',
            wood: '#3E2D24',
            brass: '#C9B27C',
            lead: '#262B35',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_ruby;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bloomOpenness,
        plinthH: 0.16 * S,
        rPlinthBot: 0.40 * S,
        rPlinthTop: 0.36 * S,
        rVelvet: 0.31 * S,
        velvetH: 0.022 * S,
        stemBaseY: 0.16 * S,
        bloomY: 0.72 * S,
        rCloche: 0.335 * S,
        clocheTopY: 1.14 * S,
        rHaloOuter: 0.255 * S,
        rHaloInner: 0.205 * S,
        rCore: 0.044 * S,
        topY: (hasGlassCloche ? 1.24 : (hasHaloArch ? 1.02 : 0.94)) * S
    });

    const matWood = makeMat('mat_rose_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_rose_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_rose_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLead = makeMat('mat_rose_lead_came', 'secondary_trim', {
        color: pal.lead, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.78
    });
    const matPetalOuter = makeMat('mat_rose_petal_outer', 'primary_surface', {
        color: pal.petalOuter, roughness: 0.12, metalness: 0.14,
        clearcoat: 0.65, clearcoatRoughness: 0.10, hdrClearcoat: 0.90,
        dayEmissive: pal.petalOuter, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.petalOuter, nightEmissiveIntensity: 0.28
    });
    const matPetalInner = makeMat('mat_rose_petal_inner', 'primary_surface', {
        color: pal.petalInner, roughness: 0.10, metalness: 0.12,
        clearcoat: 0.70, clearcoatRoughness: 0.08, hdrClearcoat: 0.92,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matLeaf = makeMat('mat_rose_leaf_glass', 'organic_skin', {
        color: pal.leaf, roughness: 0.14, metalness: 0.10,
        clearcoat: 0.55, clearcoatRoughness: 0.12, hdrClearcoat: 0.80,
        dayEmissive: pal.leaf, dayEmissiveIntensity: 0.03,
        nightEmissive: pal.leaf, nightEmissiveIntensity: 0.18
    });
    const matCoreGlow = makeMat('mat_rose_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matGlassCloche = makeMat('mat_rose_cloche_glass', 'glass_clear', {
        color: '#DCEFFB', roughness: 0.08, metalness: 0.10,
        transparent: true, opacity: 0.22, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer',
        hdrClearcoat: 0.95, clearcoat: 0.75, clearcoatRoughness: 0.06
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_ruby;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rose_plinth_wood) matByName.mat_rose_plinth_wood.color.set(p.wood);
        if (matByName.mat_rose_velvet) matByName.mat_rose_velvet.color.set(p.velvet);
        if (matByName.mat_rose_brass) matByName.mat_rose_brass.color.set(p.brass);
        if (matByName.mat_rose_lead_came) matByName.mat_rose_lead_came.color.set(p.lead);
        if (matByName.mat_rose_petal_outer) {
            matByName.mat_rose_petal_outer.color.set(p.petalOuter);
            setDayEmissive(matByName.mat_rose_petal_outer, p.petalOuter, 0.04);
            setNightEmissive(matByName.mat_rose_petal_outer, p.petalOuter, 0.28);
        }
        if (matByName.mat_rose_petal_inner) {
            matByName.mat_rose_petal_inner.color.set(p.petalInner);
            setDayEmissive(matByName.mat_rose_petal_inner, g, 0.08);
            setNightEmissive(matByName.mat_rose_petal_inner, g, 0.42);
        }
        if (matByName.mat_rose_leaf_glass) {
            matByName.mat_rose_leaf_glass.color.set(p.leaf);
            setDayEmissive(matByName.mat_rose_leaf_glass, p.leaf, 0.03);
            setNightEmissive(matByName.mat_rose_leaf_glass, p.leaf, 0.18);
        }
        if (matByName.mat_rose_core_glow) {
            matByName.mat_rose_core_glow.color.set(g);
            setDayEmissive(matByName.mat_rose_core_glow, g, 0.38);
            setNightEmissive(matByName.mat_rose_core_glow, g, 1.55);
        }
    });

    // 1. Turned Walnut & Brass Plinth Base + Velvet Pad + Front & Rear Plaques
    const plinthProfile = [
        [0, 0.022 * S],
        [L.rPlinthBot * 0.96, 0.022 * S],
        [L.rPlinthBot, 0.042 * S],
        [L.rPlinthBot * 0.98, 0.068 * S],
        [L.rPlinthBot * 0.89, 0.092 * S],
        [L.rPlinthBot * 0.92, 0.125 * S],
        [L.rPlinthTop, 0.148 * S],
        [L.rPlinthTop * 0.96, L.plinthH],
        [0, L.plinthH]
    ];
    const plinth = markNamedPart(makeMesh('rose_plinth_base', makeLatheProfile(plinthProfile, lodSeg(24, 16)), matWood));
    animGroup.add(plinth);

    const brassTrimRingGeo = new THREE.TorusGeometry(L.rPlinthTop * 0.965, 0.011 * S, 8, lodSeg(24, 16));
    const brassTrimRing = makeMesh('rose_plinth_brass_rim', brassTrimRingGeo, matBrass);
    brassTrimRing.rotation.x = Math.PI * 0.5;
    brassTrimRing.position.set(0, L.plinthH - 0.004 * S, 0);
    animGroup.add(brassTrimRing);
    brassTrimRingGeo.dispose();

    const velvetProfile = [
        [0, L.plinthH - 0.004 * S],
        [L.rVelvet, L.plinthH - 0.004 * S],
        [L.rVelvet, L.plinthH + L.velvetH * 0.55],
        [L.rVelvet * 0.94, L.plinthH + L.velvetH],
        [0, L.plinthH + L.velvetH + 0.005 * S]
    ];
    const velvetPad = markNamedPart(makeMesh('rose_velvet_pad', makeLatheProfile(velvetProfile, lodSeg(20, 14)), matVelvet));
    animGroup.add(velvetPad);

    const footGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.042 * S, 0.012 * S],
        [0.032 * S, 0.026 * S],
        [0.028 * S, 0.034 * S],
        [0, 0.034 * S]
    ], lodSeg(10, 8));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const foot = makeMesh(`rose_plinth_foot_${i + 1}`, footGeo, matBrass);
        foot.position.set(Math.cos(ang) * L.rPlinthBot * 0.78, 0, Math.sin(ang) * L.rPlinthBot * 0.78);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'rose_plaque_bezel',
        makeRoundedBox(0.24 * S, 0.072 * S, 0.034 * S, 0.009 * S, 2, roleProfile.smoothness),
        matBrass
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.006 * S, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_rose_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C1614';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#7A5B2A';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(22, 22, w - 44, h - 44);
        ctx2d.fillStyle = '#F5E6C8';
        ctx2d.font = 'bold 40px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ROSA VITREA', w * 0.5, h * 0.40, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 22px Georgia, serif';
        ctx2d.fillText('ATELIER NO. IV', w * 0.5, h * 0.70, w - 80);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('rose_plaque_face', plaqueHousing, matPlaqueDecal, [0.205 * S, 0.052 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = makeMesh(
        'rose_rear_medallion',
        makeRoundedBox(0.11 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, roleProfile.smoothness),
        matBrass
    );
    mountOnBounds(rearPlate, plinth, '-z', 0.009 * S, [0, -0.006 * S, 0], animGroup);

    // 2. Sculpted Brass Stem Socket, S-Curved Stem, Thorns & Leaded Stained-Glass Leaves
    const stemCollar = makeMesh('rose_stem_collar', makeLatheProfile([
        [0, L.plinthH + L.velvetH - 0.006 * S],
        [0.058 * S, L.plinthH + L.velvetH - 0.006 * S],
        [0.052 * S, L.plinthH + L.velvetH + 0.016 * S],
        [0.032 * S, L.plinthH + L.velvetH + 0.038 * S],
        [0.022 * S, L.plinthH + L.velvetH + 0.054 * S],
        [0, L.plinthH + L.velvetH + 0.054 * S]
    ], lodSeg(14, 10)), matBrass);
    animGroup.add(stemCollar);

    const stemPts = [
        [0, L.plinthH + L.velvetH + 0.010 * S, 0],
        [-0.024 * S, L.plinthH + 0.14 * S, 0.016 * S],
        [0.028 * S, L.plinthH + 0.29 * S, -0.014 * S],
        [-0.012 * S, L.plinthH + 0.43 * S, 0.008 * S],
        [0, L.bloomY - 0.020 * S, 0]
    ];
    const stemMesh = markNamedPart(makeMesh(
        'rose_brass_stem',
        makeTaperedTube(stemPts, [0.019 * S, 0.016 * S, 0.014 * S, 0.013 * S, 0.015 * S], lodSeg(18, 12), lodSeg(10, 8)),
        matBrass
    ));
    animGroup.add(stemMesh);

    const thornGeo = makeLatheProfile([
        [0, 0],
        [0.010 * S, 0],
        [0.006 * S, 0.016 * S],
        [0.0018 * S, 0.034 * S],
        [0, 0.038 * S]
    ], 8);
    const thornSpecs = [
        { pos: [-0.018 * S, L.plinthH + 0.16 * S, 0.012 * S], rot: [0.25, 0.4, 1.15] },
        { pos: [0.018 * S, L.plinthH + 0.25 * S, -0.008 * S], rot: [-0.20, -0.5, -1.18] },
        { pos: [0.014 * S, L.plinthH + 0.36 * S, -0.006 * S], rot: [0.35, 2.2, 1.10] },
        { pos: [-0.010 * S, L.plinthH + 0.46 * S, 0.006 * S], rot: [-0.30, 0.8, -1.12] }
    ];
    for (let i = 0; i < thornSpecs.length; i++) {
        const th = makeMesh(`rose_stem_thorn_${i + 1}`, thornGeo, matLead);
        th.position.set(thornSpecs[i].pos[0], thornSpecs[i].pos[1], thornSpecs[i].pos[2]);
        th.rotation.set(thornSpecs[i].rot[0], thornSpecs[i].rot[1], thornSpecs[i].rot[2]);
        animGroup.add(th);
    }
    thornGeo.dispose();

    // Sculpted Leaded Stained-Glass Leaf Geometry (beveled leaf blade + soldered lead rim)
    const leafOutline = [
        [0, 0],
        [0.042 * S, 0.032 * S],
        [0.056 * S, 0.088 * S],
        [0.034 * S, 0.145 * S],
        [0, 0.185 * S],
        [-0.034 * S, 0.145 * S],
        [-0.056 * S, 0.088 * S],
        [-0.042 * S, 0.032 * S]
    ];
    const leafRimOutline = [
        [0, -0.007 * S],
        [0.050 * S, 0.028 * S],
        [0.065 * S, 0.088 * S],
        [0.042 * S, 0.150 * S],
        [0, 0.196 * S],
        [-0.042 * S, 0.150 * S],
        [-0.065 * S, 0.088 * S],
        [-0.050 * S, 0.028 * S]
    ];
    const leafGlassGeo = makeBeveledExtrude(leafOutline, 0.012 * S, 0.003 * S, { cornerRadius: 0.008 * S, bevelSegments: 2 });
    const leafCameGeo = makeBeveledExtrude(leafRimOutline, 0.007 * S, 0.002 * S, { cornerRadius: 0.008 * S, bevelSegments: 1 });

    const leafMounts = [
        { side: 'l', stemPt: [-0.018 * S, L.plinthH + 0.21 * S, 0.010 * S], endPt: [0.062 * S, L.plinthH + 0.25 * S, 0.044 * S], rot: [0.78, 0.52, -0.62] },
        { side: 'r', stemPt: [0.022 * S, L.plinthH + 0.34 * S, -0.010 * S], endPt: [-0.068 * S, L.plinthH + 0.39 * S, 0.036 * S], rot: [0.72, -0.48, 0.58] },
        { side: 'b', stemPt: [0.006 * S, L.plinthH + 0.42 * S, -0.006 * S], endPt: [0.024 * S, L.plinthH + 0.46 * S, -0.072 * S], rot: [-0.82, 0.22, -0.25] }
    ];
    for (let i = 0; i < leafMounts.length; i++) {
        const lm = leafMounts[i];
        makeStrutBetween(`rose_leaf_petiole_${lm.side}`, lm.stemPt, lm.endPt, [0.009 * S, 0.006 * S], matBrass, {
            embed: 0.010 * S, radialSeg: 8, parent: animGroup
        });
        const leafGrp = new THREE.Group();
        leafGrp.name = `rose_leaf_assembly_${lm.side}`;
        leafGrp.position.set(lm.endPt[0], lm.endPt[1], lm.endPt[2]);
        leafGrp.rotation.set(lm.rot[0], lm.rot[1], lm.rot[2]);
        const lGlass = makeMesh(`rose_leaf_glass_${lm.side}`, leafGlassGeo, matLeaf);
        const lCame = makeMesh(`rose_leaf_came_${lm.side}`, leafCameGeo, matLead);
        lCame.position.set(0, 0, -0.006 * S);
        const midrib = makeMesh(
            `rose_leaf_midrib_${lm.side}`,
            makeRoundedBox(0.008 * S, 0.145 * S, 0.007 * S, 0.002 * S, 1, 2.2),
            matBrass
        );
        midrib.position.set(0, 0.082 * S, 0.007 * S);
        leafGrp.add(lGlass, lCame, midrib);
        animGroup.add(leafGrp);
    }
    leafGlassGeo.dispose();
    leafCameGeo.dispose();

    // Fallen Stained-Glass Petal Accent on Velvet Plinth (Hero Asymmetry)
    const fallenGrp = new THREE.Group();
    fallenGrp.name = 'rose_fallen_petal_grp';
    fallenGrp.position.set(0.145 * S, L.plinthH + L.velvetH + 0.006 * S, 0.125 * S);
    fallenGrp.rotation.set(Math.PI * 0.46, 0.55, 0.22);
    const fallenGlass = makeMesh('rose_fallen_petal_glass', makeCurvedPatch(0.088 * S, 0.105 * S, 0.008 * S, 0.28, 0.35, { segX: 4, segY: 4, oval: 0.85 }), matPetalOuter);
    const fallenCame = makeMesh('rose_fallen_petal_came', makeCurvedPatch(0.100 * S, 0.118 * S, 0.006 * S, 0.28, 0.35, { segX: 4, segY: 4, oval: 0.85 }), matLead);
    fallenCame.position.set(0, 0, -0.006 * S);
    fallenGrp.add(fallenGlass, fallenCame);
    animGroup.add(fallenGrp);

    // 3. Brass Calyx Cup, 5 Stained-Glass Sepals & 3 Concentric Leaded Rose Petal Tiers
    const calyxMesh = markNamedPart(makeMesh('rose_calyx_cup', makeLatheProfile([
        [0, L.bloomY - 0.052 * S],
        [0.017 * S, L.bloomY - 0.052 * S],
        [0.036 * S, L.bloomY - 0.034 * S],
        [0.056 * S, L.bloomY - 0.012 * S],
        [0.048 * S, L.bloomY + 0.008 * S],
        [0, L.bloomY + 0.008 * S]
    ], lodSeg(14, 10)), matBrass));
    animGroup.add(calyxMesh);

    const sepalGeo = makeCurvedPatch(0.044 * S, 0.112 * S, 0.007 * S, 0.22, -0.45, { segX: 3, segY: 4, oval: 0.92 });
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.2;
        const sepalHolder = new THREE.Group();
        sepalHolder.position.set(0, L.bloomY - 0.014 * S, 0);
        sepalHolder.rotation.y = ang;
        const sep = makeMesh(`rose_sepal_${i + 1}`, sepalGeo, matLeaf);
        sep.position.set(0, -0.016 * S, 0.072 * S);
        sep.rotation.x = 1.18 + (bloomOpenness - 1.0) * 0.25;
        sepalHolder.add(sep);
        animGroup.add(sepalHolder);
    }
    sepalGeo.dispose();

    const petalTiers = [
        {
            tag: 'inner', count: 4, rRing: 0.048 * S * (0.90 + 0.14 * bloomOpenness),
            yOff: 0.056 * S, tiltX: 0.24 + (bloomOpenness - 0.75) * 0.42, phase: 0.15,
            w: 0.088 * S, h: 0.118 * S, curvX: 0.58, curvY: 0.42, mat: matPetalInner
        },
        {
            tag: 'mid', count: 5, rRing: 0.076 * S * (0.88 + 0.18 * bloomOpenness),
            yOff: 0.046 * S, tiltX: 0.46 + (bloomOpenness - 0.75) * 0.55, phase: 0.55,
            w: 0.118 * S, h: 0.142 * S, curvX: 0.48, curvY: 0.36, mat: matPetalOuter
        },
        {
            tag: 'outer', count: 6, rRing: 0.106 * S * (0.86 + 0.22 * bloomOpenness),
            yOff: 0.032 * S, tiltX: 0.72 + (bloomOpenness - 0.75) * 0.65, phase: 0.92,
            w: 0.138 * S, h: 0.156 * S, curvX: 0.38, curvY: 0.30, mat: matPetalOuter
        }
    ];

    for (let t = 0; t < petalTiers.length; t++) {
        const tier = petalTiers[t];
        const pGlassGeo = makeCurvedPatch(tier.w, tier.h, 0.009 * S, tier.curvX, tier.curvY, { segX: 4, segY: 4, oval: 0.82 });
        const pCameGeo = makeCurvedPatch(tier.w + 0.014 * S, tier.h + 0.014 * S, 0.007 * S, tier.curvX, tier.curvY, { segX: 4, segY: 4, oval: 0.82 });

        for (let i = 0; i < tier.count; i++) {
            const ang = (i / tier.count) * Math.PI * 2 + tier.phase;
            const holder = new THREE.Group();
            holder.position.set(0, L.bloomY + tier.yOff, 0);
            holder.rotation.y = ang;

            const petalRig = new THREE.Group();
            petalRig.position.set(0, 0, tier.rRing);
            petalRig.rotation.x = tier.tiltX;

            const pGlass = makeMesh(`rose_petal_${tier.tag}_${i + 1}`, pGlassGeo, tier.mat);
            const pCame = makeMesh(`rose_petal_came_${tier.tag}_${i + 1}`, pCameGeo, matLead);
            pCame.position.set(0, 0, -0.006 * S);

            petalRig.add(pGlass, pCame);
            holder.add(petalRig);
            animGroup.add(holder);
        }
        pGlassGeo.dispose();
        pCameGeo.dispose();
    }

    // 4. Luminous Faceted Heart Core (`core_pivot` with idleMotion)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bloomY + 0.068 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
    }));
    const coreGem = makeMesh(
        'rose_heart_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
        matCoreGlow,
        false
    );
    coreGem.scale.set(0.92, 1.25, 0.92);
    corePivot.add(coreGem);

    const stamenGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bead = makeMesh(`rose_stamen_bead_${i + 1}`, stamenGeo, matBrass);
        bead.position.set(Math.cos(ang) * 0.042 * S, 0.022 * S, Math.sin(ang) * 0.042 * S);
        corePivot.add(bead);
    }
    stamenGeo.dispose();

    // 5. Optional Cathedral Rose-Window Filigree Halo (`ring_1_pivot`)
    if (hasHaloArch) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bloomY + 0.04 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const outerHaloGeo = new THREE.TorusGeometry(L.rHaloOuter, 0.012 * S, 8, lodSeg(28, 18));
        const innerHaloGeo = new THREE.TorusGeometry(L.rHaloInner, 0.008 * S, 8, lodSeg(24, 16));
        ringPivot.add(
            makeMesh('rose_halo_outer_ring', outerHaloGeo, matBrass),
            makeMesh('rose_halo_inner_ring', innerHaloGeo, matLead)
        );
        outerHaloGeo.dispose();
        innerHaloGeo.dispose();

        const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            makeStrutBetween(
                `rose_halo_mullion_${i + 1}`,
                [c * L.rHaloInner, s * L.rHaloInner, 0],
                [c * L.rHaloOuter, s * L.rHaloOuter, 0],
                [0.005 * S],
                matBrass,
                { embed: 0.006 * S, radialSeg: 6, parent: ringPivot }
            );
            const rMid = (L.rHaloInner + L.rHaloOuter) * 0.5;
            const angMid = ang + Math.PI / 8;
            const jewelMat = (i % 2 === 0) ? matPetalInner : matLeaf;
            const jewel = makeMesh(`rose_halo_jewel_${i + 1}`, jewelGeo, jewelMat, false);
            jewel.position.set(Math.cos(angMid) * rMid, Math.sin(angMid) * rMid, 0);
            jewel.scale.set(0.85, 0.85, 0.55);
            ringPivot.add(jewel);
        }
        jewelGeo.dispose();
    }

    // 6. Optional Leaded Glass Bell Cloche Dome + Brass Finial Crown
    if (hasGlassCloche) {
        const clocheBaseY = L.plinthH + 0.002 * S;
        const clocheProfile = [
            [L.rCloche, clocheBaseY],
            [L.rCloche, L.clocheTopY - 0.24 * S],
            [L.rCloche * 0.94, L.clocheTopY - 0.14 * S],
            [L.rCloche * 0.76, L.clocheTopY - 0.055 * S],
            [L.rCloche * 0.44, L.clocheTopY - 0.012 * S],
            [0.042 * S, L.clocheTopY],
            [0, L.clocheTopY]
        ];
        const clocheMesh = markNamedPart(makeMesh(
            'rose_glass_cloche',
            makeLatheProfile(clocheProfile, lodSeg(26, 18)),
            matGlassCloche,
            false
        ));
        animGroup.add(clocheMesh);

        const finialMesh = markNamedPart(makeMesh('rose_cloche_finial', makeLatheProfile([
            [0, L.clocheTopY - 0.012 * S],
            [0.056 * S, L.clocheTopY - 0.012 * S],
            [0.048 * S, L.clocheTopY + 0.010 * S],
            [0.022 * S, L.clocheTopY + 0.026 * S],
            [0.030 * S, L.clocheTopY + 0.052 * S],
            [0.016 * S, L.clocheTopY + 0.078 * S],
            [0, L.clocheTopY + 0.098 * S]
        ], lodSeg(14, 10)), matBrass));
        animGroup.add(finialMesh);

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const rRib = L.rCloche + 0.006 * S;
            const ribPts = [
                [c * rRib, clocheBaseY - 0.008 * S, s * rRib],
                [c * rRib, L.clocheTopY - 0.24 * S, s * rRib],
                [c * rRib * 0.94, L.clocheTopY - 0.14 * S, s * rRib * 0.94],
                [c * rRib * 0.76, L.clocheTopY - 0.055 * S, s * rRib * 0.76],
                [c * rRib * 0.44, L.clocheTopY - 0.010 * S, s * rRib * 0.44],
                [c * 0.040 * S, L.clocheTopY + 0.004 * S, s * 0.040 * S]
            ];
            animGroup.add(makeMesh(
                `rose_cloche_rib_${i + 1}`,
                makeTaperedTube(ribPts, 0.0065 * S, lodSeg(14, 10), 6),
                matLead
            ));
        }
    }

    addSocket('label_anchor', animGroup, [0, L.topY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_stained_glass_rose', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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