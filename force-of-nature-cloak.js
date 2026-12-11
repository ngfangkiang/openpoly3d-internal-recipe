// Asset: force_of_nature_cloak | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (cape_gear) | Rig: aquatic_flyer | Pivot: attach-point (locked)
// Rigid-soft decoupled sylvan mantle collar + 3-bone skinned cloak + bifurcated leaf hem + asymmetric streamer

export const meta = {
    id: 'force_of_nature_cloak',
    name: 'Force of Nature Cloak',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'aquatic_flyer',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'flowing_cape'],
    sceneTags: ['cape', 'cloak', 'nature', 'druid', 'wearable', 'fantasy', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_grove', options: ['emerald_grove', 'autumn_amber', 'moonlit_moss'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasVineMantle: { type: 'boolean', group: 'structure', default: true },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Grove', values: { colorway: 'emerald_grove', pauldronsTier: 1, openAmount: 0.0, hasVineMantle: true, hasRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Mantle', values: { colorway: 'emerald_grove', pauldronsTier: 1, openAmount: 0.0, hasVineMantle: false, hasRibbon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Guardian', values: { colorway: 'autumn_amber', pauldronsTier: 3, openAmount: 0.4, hasVineMantle: true, hasRibbon: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Gale', values: { colorway: 'moonlit_moss', pauldronsTier: 2, openAmount: 0.6, hasVineMantle: true, hasRibbon: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Autumn Warden', values: { colorway: 'autumn_amber', pauldronsTier: 2, openAmount: 0.2, hasVineMantle: true, hasRibbon: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['druid_oak_staff', 'forest_antler_circlet', 'ranger_leather_quiver', 'living_vine_bracers'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeSubdividedSheet, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        bindAutoSkinByAxis, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_grove', 'autumn_amber', 'moonlit_moss'], 'emerald_grove');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasVineMantle = options.hasVineMantle !== undefined ? Boolean(options.hasVineMantle) : true;
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, openAmount, hasVineMantle, hasRibbon, nightMode, scale: S });

    const PALETTES = {
        emerald_grove: {
            cloak: '#2B6B44', leaf: '#4FA64B', wood: '#6E4726',
            brass: '#D4A24C', ribbon: '#E8DFC0', core: '#38F2A6', emblemBg: '#1D472D'
        },
        autumn_amber: {
            cloak: '#7D2F2A', leaf: '#D97A2B', wood: '#573720',
            brass: '#C89446', ribbon: '#E6B86A', core: '#FF9E2C', emblemBg: '#4E1D1A'
        },
        moonlit_moss: {
            cloak: '#213D4A', leaf: '#4A7C7A', wood: '#4A4F59',
            brass: '#B8C4D0', ribbon: '#B4A7D6', core: '#00E5FF', emblemBg: '#152730'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_grove;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        collarHalfW: Math.max(0.22, clr.collarHalfW || 0.24) * S,
        shoulderArchLiftY: Math.max(0.04, clr.shoulderArchLiftY || 0.05) * S,
        collarY: Math.max(0.05, clr.pauldronClearY || 0.06) * S,
        backClearZ: Math.max(0.048, clr.backClearZ || 0.052) * S,
        capeTopW: Math.max(0.42, (clr.collarHalfW || 0.24) * 1.92) * S,
        capeLen: 0.94 * S,
        capeThick: 0.015 * S,
        rMedallion: 0.072 * S,
        rCore: 0.036 * S,
        rBud: 0.016 * S,
        rRivet: 0.012 * S
    });

    const matCloak = makeMat('mat_cloak_fabric', 'cloth_accent', {
        color: pal.cloak, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matLeaf = makeMat('mat_sylvan_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.56, metalness: 0.04, microKind: 'cloth'
    });
    const matWood = makeMat('mat_living_bark', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark'
    });
    const matBrass = makeMat('mat_sylvan_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matRibbon = makeMat('mat_sylvan_ribbon', 'secondary_trim', {
        color: pal.ribbon, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCore = makeMat('mat_nature_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalEmblemMat = makeCanvasDecal('decal_world_tree', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.46;
        ctx.fillStyle = pal.emblemBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.74, 0, Math.PI * 2);
        ctx.stroke();

        // Stylized World-Tree trunk & triple-leaf crown
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.042;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy + rOut * 0.52);
        ctx.lineTo(cx, cy - rOut * 0.14);
        ctx.stroke();

        ctx.lineWidth = w * 0.026;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx, cy + rOut * 0.08);
            ctx.quadraticCurveTo(cx + sgn * rOut * 0.28, cy - rOut * 0.06, cx + sgn * rOut * 0.36, cy - rOut * 0.30);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(cx, cy + rOut * 0.42);
            ctx.quadraticCurveTo(cx + sgn * rOut * 0.24, cy + rOut * 0.46, cx + sgn * rOut * 0.36, cy + rOut * 0.56);
            ctx.stroke();
        }

        const leafPts = [
            [cx, cy - rOut * 0.42, 0],
            [cx - rOut * 0.32, cy - rOut * 0.24, -0.58],
            [cx + rOut * 0.32, cy - rOut * 0.24, 0.58]
        ];
        for (const [lx, ly, rot] of leafPts) {
            ctx.save();
            ctx.translate(lx, ly);
            ctx.rotate(rot);
            ctx.fillStyle = pal.core;
            ctx.beginPath();
            ctx.moveTo(0, -rOut * 0.18);
            ctx.quadraticCurveTo(rOut * 0.12, 0, 0, rOut * 0.16);
            ctx.quadraticCurveTo(-rOut * 0.12, 0, 0, -rOut * 0.18);
            ctx.fill();
            ctx.restore();
        }
    }, {
        size: 512, clipCircle: true, transparent: true, roughness: 0.42, metalness: 0.18,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.08,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_grove;
        if (matByName.mat_cloak_fabric) matByName.mat_cloak_fabric.color.set(p.cloak);
        if (matByName.mat_sylvan_leaf) matByName.mat_sylvan_leaf.color.set(p.leaf);
        if (matByName.mat_living_bark) matByName.mat_living_bark.color.set(p.wood);
        if (matByName.mat_sylvan_brass) matByName.mat_sylvan_brass.color.set(p.brass);
        if (matByName.mat_sylvan_ribbon) matByName.mat_sylvan_ribbon.color.set(p.ribbon);
        if (matByName.mat_nature_core) {
            matByName.mat_nature_core.color.set(p.core);
            setDayEmissive(matByName.mat_nature_core, p.core, 0.22);
            setNightEmissive(matByName.mat_nature_core, p.core, 1.45);
        }
        if (matByName.decal_world_tree) {
            setDayEmissive(matByName.decal_world_tree, p.core, 0.08);
            setNightEmissive(matByName.decal_world_tree, p.core, 0.55);
        }
    });

    // ---- 1. Rigid Sylvan Collar & Clasp Assembly (collar_clasp_pivot) ----
    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', animGroup, [0, L.collarY, L.backClearZ], {
        role: 'collar_clasp', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-5, 10] }
    }));

    // Back mounting pad + dual bridge struts anchored cleanly to host back-mount plane
    const mountPad = markNamedPart(makeMesh(
        'collar_mount_pad',
        makeRoundedBox(0.16 * S, 0.11 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matWood
    ));
    mountPad.position.set(0, -0.012 * S, -L.backClearZ + 0.016 * S);
    collarClaspPivot.add(mountPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        makeStrutBetween(
            `collar_bridge_strut_${tag}`,
            [sgn * 0.055 * S, -0.010 * S, -L.backClearZ + 0.018 * S],
            [sgn * 0.085 * S, 0.005 * S, 0.004 * S],
            [0.013 * S, 0.011 * S],
            matBrass,
            { embed: 0.014 * S, radialSeg: 8, parent: collarClaspPivot }
        );
    }

    // Sweeping living-wood collar arch clearing pauldrons (-X = anatomical Left, +X = anatomical Right)
    const archPts = [
        [-L.collarHalfW * 1.02, L.shoulderArchLiftY * 0.45, -0.032 * S],
        [-L.collarHalfW * 0.78, L.shoulderArchLiftY * 0.96, 0.004 * S],
        [-L.collarHalfW * 0.36, L.shoulderArchLiftY * 0.52, 0.024 * S],
        [0, 0.008 * S, 0.028 * S],
        [L.collarHalfW * 0.36, L.shoulderArchLiftY * 0.52, 0.024 * S],
        [L.collarHalfW * 0.78, L.shoulderArchLiftY * 0.96, 0.004 * S],
        [L.collarHalfW * 1.02, L.shoulderArchLiftY * 0.45, -0.032 * S]
    ];
    const archRadii = [0.020 * S, 0.028 * S, 0.032 * S, 0.036 * S, 0.032 * S, 0.028 * S, 0.020 * S];
    const collarYoke = markNamedPart(makeMesh(
        'collar_bark_yoke',
        makeTaperedTube(archPts, archRadii, 22, 10, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1] }),
        matWood
    ));
    collarClaspPivot.add(collarYoke);

    // Secondary braided brass trim band hugging the outer arch
    const trimPts = archPts.map(([x, y, z], i) => [x * 0.96, y + (i === 3 ? 0.020 * S : 0.014 * S), z + 0.022 * S]);
    const collarTrim = makeMesh(
        'collar_brass_trim',
        makeTaperedTube(trimPts, [0.008 * S, 0.011 * S, 0.012 * S, 0.014 * S, 0.012 * S, 0.011 * S, 0.008 * S], 20, 8),
        matBrass
    );
    collarClaspPivot.add(collarTrim);

    // Sculpted shoulder leaf caps (-X = Left, +X = Right) + chunky brass clasp studs
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const shLeaf = markNamedPart(makeMesh(
            `shoulder_leaf_cap_${tag}`,
            makeCurvedPatch(0.155 * S, 0.105 * S, 0.014 * S, 0.028 * S, 0.018 * S, { segX: 8, segY: 6, oval: 0.75 }),
            matLeaf
        ));
        shLeaf.position.set(sgn * L.collarHalfW * 0.74, L.shoulderArchLiftY * 0.92 + 0.014 * S, 0.016 * S);
        shLeaf.rotation.set(0.32, sgn * 0.24, -sgn * 0.34);
        collarClaspPivot.add(shLeaf);

        const shClasp = makeMesh(
            `shoulder_brass_clasp_${tag}`,
            makeRoundedBox(0.056 * S, 0.044 * S, 0.026 * S, 0.010 * S, 2, 2.5),
            matBrass
        );
        shClasp.position.set(sgn * L.collarHalfW * 0.56, L.shoulderArchLiftY * 0.72, 0.032 * S);
        shClasp.rotation.set(0.10, sgn * 0.18, -sgn * 0.28);
        collarClaspPivot.add(shClasp);

        const rivet = makeMesh(
            `shoulder_clasp_rivet_${tag}`,
            new THREE.SphereGeometry(L.rRivet, 8, 6),
            matCore,
            false
        );
        rivet.position.set(sgn * L.collarHalfW * 0.56, L.shoulderArchLiftY * 0.72, 0.044 * S);
        collarClaspPivot.add(rivet);
    }

    // Hero Asymmetry: Coiled Living Sprout Tendril & Miniature Acorn Charm on Left (-X) Shoulder
    const sproutPts = [
        [-L.collarHalfW * 0.80, L.shoulderArchLiftY * 0.94, 0.018 * S],
        [-L.collarHalfW * 0.96, L.shoulderArchLiftY * 1.18, 0.048 * S],
        [-L.collarHalfW * 0.88, L.shoulderArchLiftY * 1.38, 0.068 * S],
        [-L.collarHalfW * 0.74, L.shoulderArchLiftY * 1.30, 0.056 * S]
    ];
    const sproutMesh = markNamedPart(makeMesh(
        'shoulder_sprout_tendril_l',
        makeTaperedTube(sproutPts, [0.014 * S, 0.011 * S, 0.008 * S, 0.004 * S], 14, 8),
        matWood
    ));
    collarClaspPivot.add(sproutMesh);

    const acornCap = makeMesh(
        'shoulder_acorn_charm_l',
        makeLatheProfile([
            [0, -0.028 * S], [0.012 * S, -0.020 * S], [0.018 * S, -0.004 * S],
            [0.022 * S, 0.008 * S], [0.016 * S, 0.020 * S], [0, 0.026 * S]
        ], 10),
        matBrass
    );
    acornCap.position.set(-L.collarHalfW * 0.96, L.shoulderArchLiftY * 0.76, 0.036 * S);
    acornCap.rotation.set(0.12, 0, 0.22);
    collarClaspPivot.add(acornCap);

    // Central Living-Wood Bezel & Spinning Heart-of-the-Forest Core Crystal (core_pivot)
    const coreBezel = markNamedPart(makeMesh(
        'collar_core_bezel',
        makeLatheProfile([
            [0, -0.014 * S], [0.052 * S, -0.014 * S], [0.060 * S, 0.0],
            [0.052 * S, 0.018 * S], [0.034 * S, 0.022 * S], [0, 0.014 * S]
        ], 14),
        matBrass
    ));
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(0, 0.012 * S, 0.044 * S);
    collarClaspPivot.add(coreBezel);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', collarClaspPivot, [0, 0.012 * S, 0.066 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCrystal = markNamedPart(makeMesh(
        'forest_heart_crystal',
        makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)),
        matCore,
        false
    ));
    coreCrystal.scale.set(0.88, 1.25, 0.65);
    corePivot.add(coreCrystal);

    // ---- 2. Flowing Skinned Cloak (cape_pivot -> cape_billow_offset -> cape_1..3_bone) ----
    const capePivot = markNamedPart(mountPivotAtLocal('cape_pivot', collarClaspPivot, [0, -0.016 * S, 0.016 * S], {
        role: 'cape_root', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-10, 65], z: [-18, 18] }
    }));

    // Sink openAmount preview billow into capeOffset (negative X swings hanging cloak outward into +Z)
    const capeOffset = makeOffsetGroup(capePivot, 'cape_billow_offset', { rot: [-openAmount * 0.36, 0, 0] });

    const capeGeo = makeSubdividedSheet(L.capeTopW, L.capeLen, L.capeThick, {
        segX: 12, segY: 16, topWidthRatio: 1.0, bottomWidthRatio: 1.56,
        curveZ: 0.075 * S, slopeZ: 0.14 * S, wrapCurvX: 0.42,
        pleatAmp: 0.016 * S, pleatCount: 5, centered: false
    });
    const capeRig = bindAutoSkinByAxis('cloak_drape_mesh', capeGeo, matCloak, {
        boneCount: 3, bonePrefix: 'cape', axis: 'y', invert: true, pinRoot: true, parent: capeOffset
    });
    capeRig.mesh.receiveShadow = false;
    markNamedPart(capeRig.mesh);

    for (const bone of capeRig.bones) {
        K.registerJoint(bone, {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 75], z: [-20, 20] }
        });
    }

    // Sculpted Sylvan Heraldry Medallion mounted on upper spine bone (cape_1_bone) + Canvas Decal
    const emblemBacking = markNamedPart(makeMesh(
        'cloak_emblem_medallion',
        makeLatheProfile([
            [0, -0.010 * S], [L.rMedallion, -0.010 * S], [L.rMedallion * 1.06, 0.0],
            [L.rMedallion * 0.96, 0.010 * S], [0, 0.010 * S]
        ], 18),
        matBrass
    ));
    emblemBacking.rotation.x = Math.PI * 0.5;
    emblemBacking.position.set(0, -0.25 * S, 0.095 * S);
    capeRig.bones[0].add(emblemBacking);

    mountSurfaceDecal('cloak_world_tree_decal', emblemBacking, decalEmblemMat, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: emblemBacking
    });

    // Bifurcated Leaf-Frond Hem Lappets (-X = anatomical Left, +X = anatomical Right)
    const leafLappetShape = [
        [0, 0.05 * S], [0.068 * S, 0.01 * S], [0.082 * S, -0.09 * S],
        [0.044 * S, -0.17 * S], [0, -0.23 * S],
        [-0.044 * S, -0.17 * S], [-0.082 * S, -0.09 * S], [-0.068 * S, 0.01 * S]
    ];

    const capeMidBone = capeRig.bones[1];
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const hemBone = markNamedPart(makeBonePivot(`cape_hem_${tag}_bone`, capeMidBone, [
            sgn * L.capeTopW * 0.46, -L.capeLen * 0.28, 0.072 * S
        ], {
            role: 'cloth_hem', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 55], z: [-25, 25] }
        }));

        const lappetMesh = makeMesh(
            `cloak_hem_lappet_${tag}`,
            makeBeveledExtrude(leafLappetShape, 0.012 * S, 0.004 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 }),
            matLeaf
        );
        lappetMesh.rotation.set(-0.18, sgn * 0.14, sgn * 0.16);
        hemBone.add(lappetMesh);

        const hemWeight = makeMesh(
            `cloak_hem_weight_${tag}`,
            makeLatheProfile([
                [0, -0.022 * S], [0.014 * S, -0.006 * S], [0.010 * S, 0.014 * S], [0, 0.020 * S]
            ], 8),
            matBrass
        );
        hemWeight.position.set(sgn * 0.016 * S, -0.21 * S, 0.035 * S);
        hemBone.add(hemWeight);
    }

    // Center Tail-Leaf Finial on cape_3_bone
    const centerLeaf = markNamedPart(makeMesh(
        'cloak_center_tail_leaf',
        makeBeveledExtrude(leafLappetShape, 0.012 * S, 0.004 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 }),
        matLeaf
    ));
    centerLeaf.position.set(0, -0.24 * S, 0.072 * S);
    centerLeaf.rotation.set(-0.24, 0, 0);
    capeRig.bones[2].add(centerLeaf);

    // ---- 3. Optional Layered Botanical Vine Mantle (hasVineMantle) ----
    if (hasVineMantle) {
        const mantleAngles = [-0.62, -0.30, 0.0, 0.30, 0.62];
        const mantleLeafPts = [
            [0, 0.04 * S], [0.056 * S, 0.01 * S], [0.068 * S, -0.08 * S],
            [0.036 * S, -0.15 * S], [0, -0.19 * S],
            [-0.036 * S, -0.15 * S], [-0.068 * S, -0.08 * S], [-0.056 * S, 0.01 * S]
        ];

        for (let i = 0; i < mantleAngles.length; i++) {
            const ang = mantleAngles[i];
            const tierZ = (i % 2 === 0 ? 0.016 : 0.006) * S;
            const microTilt = (rand() - 0.5) * 0.09;
            const leafMesh = makeMesh(
                `mantle_frond_${i + 1}`,
                makeBeveledExtrude(mantleLeafPts, 0.010 * S, 0.0035 * S, { cornerRadius: 0.005 * S, bevelSegments: 2 }),
                matLeaf
            );
            leafMesh.position.set(Math.sin(ang) * L.capeTopW * 0.42, -0.018 * S - Math.abs(ang) * 0.025 * S, 0.046 * S + tierZ);
            leafMesh.rotation.set(-0.26 + microTilt, ang * 0.38, ang * 0.46 + microTilt);
            capeOffset.add(leafMesh);
        }

        // Twisted living vines draping across the upper mantle with glowing dewdrop buds
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const vinePts = [
                [sgn * L.collarHalfW * 0.65, 0.025 * S, 0.034 * S],
                [sgn * L.collarHalfW * 0.44, -0.055 * S, 0.072 * S],
                [sgn * L.collarHalfW * 0.22, -0.125 * S, 0.088 * S],
                [sgn * 0.055 * S, -0.165 * S, 0.092 * S]
            ];
            const vineMesh = markNamedPart(makeMesh(
                `mantle_vine_${tag}`,
                makeTaperedTube(vinePts, [0.013 * S, 0.011 * S, 0.009 * S, 0.006 * S], 14, 7),
                matWood
            ));
            capeOffset.add(vineMesh);

            for (let b = 1; b <= 2; b++) {
                const pt = vinePts[b];
                const bud = makeMesh(
                    `mantle_dew_bud_${tag}_${b}`,
                    makeFaceted(new THREE.OctahedronGeometry(L.rBud, 0)),
                    matCore,
                    false
                );
                bud.position.set(pt[0], pt[1] - 0.010 * S, pt[2] + 0.014 * S);
                bud.scale.set(0.85, 1.3, 0.85);
                capeOffset.add(bud);
            }
        }
    }

    // ---- 4. Optional Asymmetric Skinned Sylvan Ribbon Streamer (hasRibbon, Left -X) ----
    if (hasRibbon) {
        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_l_pivot', collarClaspPivot, [
            -L.collarHalfW * 0.58, L.shoulderArchLiftY * 0.60, 0.038 * S
        ], {
            role: 'cloth_ribbon', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-15, 65], z: [-25, 25] }
        }));
        const ribbonOffset = makeOffsetGroup(ribbonPivot, 'ribbon_l_offset', { rot: [-openAmount * 0.30, 0, 0] });
        const ribbonPts = [
            [0, 0, 0],
            [-0.045 * S, -0.18 * S, 0.055 * S],
            [-0.085 * S, -0.38 * S, 0.095 * S],
            [-0.060 * S, -0.56 * S, 0.145 * S]
        ];
        const ribbonRig = makeSkinnedTube('sylvan_ribbon_l', ribbonPts, [0.026 * S, 0.032 * S, 0.028 * S, 0.016 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'ribbon_l', profile: 'ribbon', aspect: 0.24,
            normalHint: [0, 0, 1], parent: ribbonOffset, pinRoot: true
        });
        ribbonRig.mesh.receiveShadow = false;
        markNamedPart(ribbonRig.mesh);

        for (const rBone of ribbonRig.bones) {
            K.registerJoint(rBone, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-15, 65], z: [-25, 25] }
            });
        }

        const ribbonCharm = makeMesh(
            'ribbon_leaf_charm_l',
            makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)),
            matBrass
        );
        ribbonCharm.position.set(...ribbonRig.tipLocalPos);
        ribbonCharm.scale.set(0.8, 1.5, 0.5);
        ribbonRig.tipBone.add(ribbonCharm);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });

    addCollider({
        name: 'col_collar_yoke', type: 'box', parentNode: collarClaspPivot,
        center: [0, L.shoulderArchLiftY * 0.55, 0.010 * S],
        halfExtents: [L.collarHalfW * 1.05, 0.075 * S, 0.065 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_upper', type: 'box', parentNode: capeRig.bones[0],
        center: [0, -L.capeLen * 0.24, 0.065 * S],
        halfExtents: [L.capeTopW * 0.55, L.capeLen * 0.25, 0.060 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_cape_lower', type: 'box', parentNode: capeRig.bones[2],
        center: [0, -L.capeLen * 0.14, 0.065 * S],
        halfExtents: [L.capeTopW * 0.72, L.capeLen * 0.18, 0.065 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}