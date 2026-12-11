// Asset: coconut_palm | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Stylized vinyl_chibi coastal coconut palm with curved ringed trunk, sculpted 3D fronds, coconut cluster & hanging shell lantern.

export const meta = {
    id: 'coconut_palm',
    name: 'Tropical Coconut Palm',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_tree', 'tropical_flora', 'night_accents', 'equippable_sockets'],
    sceneTags: ['tree', 'palm', 'coconut', 'tropical', 'beach', 'island', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lush_island', options: ['lush_island', 'sunset_atoll', 'golden_lagoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.4, step: 0.4 },
        frondCount: { type: 'integer', group: 'structure', default: 9, min: 7, max: 11, step: 1 },
        hasCoconutsAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Lush Island Palm', values: { colorway: 'lush_island', accentColor: '', trunkHeight: 4.8, frondCount: 9, hasCoconutsAndRocks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Shore Palm', values: { colorway: 'lush_island', accentColor: '', trunkHeight: 3.6, frondCount: 7, hasCoconutsAndRocks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Lagoon Palm', values: { colorway: 'golden_lagoon', accentColor: '', trunkHeight: 6.4, frondCount: 11, hasCoconutsAndRocks: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Sunset Lantern Palm', values: { colorway: 'sunset_atoll', accentColor: '#FF9E2C', trunkHeight: 5.2, frondCount: 9, hasCoconutsAndRocks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Windswept Palm', values: { colorway: 'sunset_atoll', accentColor: '#FF9E2C', trunkHeight: 5.6, frondCount: 8, hasCoconutsAndRocks: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['beach_tiki_torch', 'tropical_sand_mound', 'driftwood_bench', 'hibiscus_bush_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lush_island', 'sunset_atoll', 'golden_lagoon'], 'lush_island');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 3.6, 6.4, 4.8);
    const frondCount = clampInt(options.frondCount, 7, 11, 9);
    const hasCoconutsAndRocks = options.hasCoconutsAndRocks !== undefined ? Boolean(options.hasCoconutsAndRocks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, frondCount, hasCoconutsAndRocks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        lush_island: {
            sand: '#E4C688', rock: '#7C858F', bark: '#9C6B3F', barkDark: '#6E4726',
            frond: '#45A646', frondLight: '#76C948', coconut: '#6B4224', starfish: '#EC6B5A', glow: '#FF9E2C'
        },
        sunset_atoll: {
            sand: '#E6B982', rock: '#767582', bark: '#8E5A36', barkDark: '#5E3820',
            frond: '#3E8F4E', frondLight: '#82BE4A', coconut: '#5C371E', starfish: '#FF7D54', glow: '#FF8A2B'
        },
        golden_lagoon: {
            sand: '#ECDA9C', rock: '#858E94', bark: '#A87848', barkDark: '#754F2B',
            frond: '#52B24C', frondLight: '#94D44E', coconut: '#754A28', starfish: '#F26B7A', glow: '#FFB838'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lush_island;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.34 * S,
        rPlinth: 1.28 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.31 * S,
        rTrunkTop: 0.145 * S,
        leanX: 0.56 * S,
        leanZ: 0.36 * S,
        frondLen: (1.72 + (trunkHeight - 3.6) * 0.14) * S,
        frondHalfW: 0.35 * S,
        rCrown: 0.24 * S,
        rCoco: 0.145 * S,
        rLantern: 0.11 * S,
        frondCount,
        ringCount: Math.max(8, Math.round(trunkHeight * 2.1))
    });

    const matSand = makeMat('mat_palm_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_palm_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matBark = makeMat('mat_palm_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matBarkDark = makeMat('mat_palm_bark_dark', 'wood_natural', {
        color: pal.barkDark, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matFrond = makeMat('mat_palm_frond', 'primary_surface', {
        color: pal.frond, roughness: 0.56, metalness: 0.02, surfaceFinish: 'satin'
    });
    const matFrondLight = makeMat('mat_palm_frond_light', 'secondary_trim', {
        color: pal.frondLight, roughness: 0.50, metalness: 0.02, surfaceFinish: 'satin'
    });
    const matCoconut = makeMat('mat_palm_coconut', 'organic_skin', {
        color: pal.coconut, roughness: 0.62, metalness: 0.02, microKind: 'cork'
    });
    const matStarfish = makeMat('mat_palm_starfish', 'cloth_accent', {
        color: pal.starfish, roughness: 0.44, metalness: 0.04
    });
    const matBrass = makeMat('mat_palm_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_palm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lush_island;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_palm_sand) matByName.mat_palm_sand.color.set(p.sand);
        if (matByName.mat_palm_rock) matByName.mat_palm_rock.color.set(p.rock);
        if (matByName.mat_palm_bark) matByName.mat_palm_bark.color.set(p.bark);
        if (matByName.mat_palm_bark_dark) matByName.mat_palm_bark_dark.color.set(p.barkDark);
        if (matByName.mat_palm_frond) matByName.mat_palm_frond.color.set(p.frond);
        if (matByName.mat_palm_frond_light) matByName.mat_palm_frond_light.color.set(p.frondLight);
        if (matByName.mat_palm_coconut) matByName.mat_palm_coconut.color.set(p.coconut);
        if (matByName.mat_palm_starfish) matByName.mat_palm_starfish.color.set(p.starfish);
        if (matByName.mat_palm_glow) {
            matByName.mat_palm_glow.color.set(g);
            setDayEmissive(matByName.mat_palm_glow, g, 0.18);
            setNightEmissive(matByName.mat_palm_glow, g, 1.65);
        }
    });

    const evalTrunkPt = (u) => {
        const y = L.plinthH * 0.78 + u * L.trunkH;
        const curveS = Math.sin(u * Math.PI * 0.85) * 0.42 + u * u * 0.65;
        const x = L.leanX * curveS;
        const z = L.leanZ * (Math.pow(u, 1.35) * 0.92 + Math.sin(u * Math.PI) * 0.18);
        return [x, y, z];
    };

    const evalTrunkRadius = (u) => {
        const rootFlare = Math.pow(Math.max(0, 1 - u * 4.2), 2.0) * 0.18 * S;
        return L.rTrunkBase * (1 - u * 0.53) + rootFlare;
    };

    // 1. Grounded Miniature Sand Mound Plinth
    const moundProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.22],
        [L.rPlinth * 0.92, L.plinthH * 0.56],
        [L.rPlinth * 0.68, L.plinthH * 0.86],
        [L.rPlinth * 0.34, L.plinthH * 0.98],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('palm_sand_plinth', makeLatheProfile(moundProfile, 22, [1.06, 1.0, 0.96]), matSand));
    animGroup.add(plinthMesh);

    const moundTrimProfile = [
        [0, 0],
        [L.rPlinth * 1.05, 0],
        [L.rPlinth * 1.07, 0.055 * S],
        [L.rPlinth * 1.01, 0.105 * S],
        [0, 0.105 * S]
    ];
    const plinthRim = makeMesh('palm_sand_rim', makeLatheProfile(moundTrimProfile, 22, [1.06, 1.0, 0.96]), matSand);
    plinthRim.position.y = 0.004 * S;
    animGroup.add(plinthRim);

    // 2. Curved Palm Trunk Core, Chunky Bark Rings & 1.6x Flared Roots
    const trunkPts = [];
    const trunkRadii = [];
    const trunkSamples = 14;
    for (let i = 0; i <= trunkSamples; i++) {
        const u = i / trunkSamples;
        trunkPts.push(evalTrunkPt(u));
        trunkRadii.push(evalTrunkRadius(u));
    }
    const trunkMesh = markNamedPart(makeMesh('palm_trunk_core', makeTaperedTube(trunkPts, trunkRadii, 18, 12, { capEnds: true }), matBark));
    animGroup.add(trunkMesh);

    const upVec = new THREE.Vector3(0, 1, 0);
    const tangentVec = new THREE.Vector3();
    const ringQuat = new THREE.Quaternion();
    for (let i = 1; i < L.ringCount; i++) {
        const u = 0.08 + (i / L.ringCount) * 0.86;
        const p0 = evalTrunkPt(Math.max(0, u - 0.03));
        const p1 = evalTrunkPt(Math.min(1, u + 0.03));
        const pc = evalTrunkPt(u);
        const rCur = evalTrunkRadius(u);
        const ringH = (L.trunkH / L.ringCount) * 0.44;
        const ringGeo = makeLatheProfile([
            [0, -ringH * 0.5],
            [rCur * 1.08, -ringH * 0.48],
            [rCur * 1.18, -ringH * 0.12],
            [rCur * 1.13, ringH * 0.34],
            [rCur * 0.96, ringH * 0.5],
            [0, ringH * 0.5]
        ], 12);
        const ringMesh = makeMesh(`palm_bark_ring_${i}`, ringGeo, i % 2 === 0 ? matBarkDark : matBark);
        ringMesh.position.set(pc[0], pc[1], pc[2]);
        tangentVec.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        ringQuat.setFromUnitVectors(upVec, tangentVec);
        ringMesh.quaternion.copy(ringQuat);
        ringMesh.rotateX((rand() - 0.5) * 0.07);
        ringMesh.rotateZ((rand() - 0.5) * 0.07);
        animGroup.add(ringMesh);
    }

    const basePt = evalTrunkPt(0.04);
    for (let r = 0; r < 5; r++) {
        const ang = (r / 5) * Math.PI * 2 + 0.25 + (rand() - 0.5) * 0.22;
        const rootLen = (0.48 + rand() * 0.14) * S;
        const rootPts = [
            [basePt[0] + Math.cos(ang) * L.rTrunkBase * 0.55, basePt[1] + 0.22 * S, basePt[2] + Math.sin(ang) * L.rTrunkBase * 0.55],
            [basePt[0] + Math.cos(ang) * (L.rTrunkBase + rootLen * 0.46), L.plinthH * 0.92, basePt[2] + Math.sin(ang) * (L.rTrunkBase + rootLen * 0.46)],
            [basePt[0] + Math.cos(ang) * (L.rTrunkBase + rootLen), L.plinthH * 0.46, basePt[2] + Math.sin(ang) * (L.rTrunkBase + rootLen)]
        ];
        const rootMesh = makeMesh(`palm_root_flare_${r + 1}`, makeTaperedTube(rootPts, [0.13 * S, 0.095 * S, 0.045 * S], 8, 8, { capEnds: true }), r % 2 === 0 ? matBarkDark : matBark);
        animGroup.add(rootMesh);
    }

    // 3. Crown Pivot, Fibrous Crown Heart & Sculpted 3D Palm Fronds
    const crownPos = evalTrunkPt(1.0);
    const canopyPivot = mountPivotAtLocal('canopy_pivot', animGroup, crownPos, {
        role: 'foliage_sway', kind: 'rigid_pivot', order: 'YXZ',
        axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-8, 8] },
        idleMotion: { swayAmpDeg: 2.8, swayHz: 0.42 }
    });

    const crownHeart = markNamedPart(makeMesh('palm_crown_heart', makeSmoothBlob(L.rCrown, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.08, scaleY: 1.18, scaleZ: 1.08 }), matBarkDark));
    crownHeart.position.set(0, 0.04 * S, 0);
    canopyPivot.add(crownHeart);

    const frondProfile = [
        [0, 0.042],
        [0.44, 0.064],
        [1.0, -0.015],
        [0.46, -0.032],
        [0, -0.046],
        [-0.46, -0.032],
        [-1.0, -0.015],
        [-0.44, 0.064]
    ];

    const buildFrond = (idx, yawRad, lenScale, archRise, droopDrop, pitchBias, isUpper) => {
        const frondGrp = makeGroup(`palm_frond_grp_${idx}`);
        frondGrp.position.set(0, isUpper ? 0.14 * S : 0.05 * S, 0);
        frondGrp.rotation.set(pitchBias, yawRad, (rand() - 0.5) * 0.14);
        canopyPivot.add(frondGrp);

        const fLen = L.frondLen * lenScale;
        const archPts = [];
        const stemRadii = [];
        const segs = 10;
        for (let k = 0; k <= segs; k++) {
            const t = k / segs;
            const z = t * fLen;
            const y = Math.sin(t * Math.PI * 0.78) * archRise - Math.pow(t, 2.25) * droopDrop;
            archPts.push([0, y, z]);
            stemRadii.push((0.042 * (1 - t * 0.76)) * S);
        }

        const stations = [];
        const widthCurve = [0.14, 0.48, 0.84, 1.0, 0.94, 0.98, 0.86, 0.72, 0.52, 0.28, 0.05];
        for (let k = 0; k <= segs; k++) {
            const t = k / segs;
            const wScale = L.frondHalfW * widthCurve[k] * (isUpper ? 0.88 : 1.04);
            const tScale = (0.75 + (1 - t) * 0.45) * S;
            stations.push({ t, profile: frondProfile, scaleX: wScale, scaleY: tScale });
        }

        const bladeGeo = makeLoftSurface(archPts, stations, {
            tubularSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
        const bladeMesh = markNamedPart(makeMesh(`palm_frond_blade_${idx}`, bladeGeo, isUpper ? matFrondLight : matFrond));
        frondGrp.add(bladeMesh);

        const stemMesh = makeMesh(`palm_frond_rachis_${idx}`, makeTaperedTube(archPts, stemRadii, 10, 6, { capEnds: true }), isUpper ? matFrond : matBark);
        stemMesh.position.y = 0.012 * S;
        frondGrp.add(stemMesh);
    };

    const lowerCount = Math.ceil(L.frondCount * 0.6);
    const upperCount = L.frondCount - lowerCount;
    for (let i = 0; i < lowerCount; i++) {
        const yaw = (i / lowerCount) * Math.PI * 2 + 0.18 + (rand() - 0.5) * 0.18;
        buildFrond(i + 1, yaw, 0.96 + rand() * 0.12, 0.56 * S, 0.96 * S, 0.08 + (rand() - 0.5) * 0.08, false);
    }
    for (let j = 0; j < upperCount; j++) {
        const yaw = ((j + 0.5) / upperCount) * Math.PI * 2 + 0.52 + (rand() - 0.5) * 0.22;
        buildFrond(lowerCount + j + 1, yaw, 0.74 + rand() * 0.10, 0.76 * S, 0.62 * S, -0.14 + (rand() - 0.5) * 0.08, true);
    }

    // Young central crown shoots for top-down fullness
    for (let s = 0; s < 3; s++) {
        const sAng = (s / 3) * Math.PI * 2 + 0.4;
        const shootPts = [
            [0, 0.10 * S, 0],
            [Math.cos(sAng) * 0.10 * S, 0.44 * S, Math.sin(sAng) * 0.10 * S],
            [Math.cos(sAng) * 0.26 * S, 0.68 * S, Math.sin(sAng) * 0.26 * S]
        ];
        const shoot = makeMesh(`palm_crown_shoot_${s + 1}`, makeTaperedTube(shootPts, [0.052 * S, 0.036 * S, 0.012 * S], 8, 6, { capEnds: true }), matFrondLight);
        canopyPivot.add(shoot);
    }

    // 4. Asymmetric Hanging Shell Lantern (Localized Night Accent <= 3%)
    const lantAng = 0.72;
    const lantAnchor = [Math.cos(lantAng) * 0.30 * S, -0.02 * S, Math.sin(lantAng) * 0.30 * S];
    const lantPos = [Math.cos(lantAng) * 0.46 * S, -0.48 * S, Math.sin(lantAng) * 0.46 * S];
    makeStrutBetween('palm_lantern_rope', lantAnchor, [lantPos[0], lantPos[1] + L.rLantern * 1.15, lantPos[2]], 0.014 * S, matBarkDark, { parent: canopyPivot, embed: 0.02 * S });

    const lantCap = makeMesh('palm_lantern_cap', makeLatheProfile([
        [0, 0], [L.rLantern * 1.25, 0], [L.rLantern * 0.92, 0.055 * S], [L.rLantern * 0.32, 0.095 * S], [0, 0.10 * S]
    ], 12), matBrass);
    lantCap.position.set(lantPos[0], lantPos[1] + L.rLantern * 0.78, lantPos[2]);
    canopyPivot.add(lantCap);

    const lantCore = markNamedPart(makeMesh('palm_lantern_core', makeLatheProfile([
        [0, -L.rLantern * 0.95], [L.rLantern * 0.72, -L.rLantern * 0.82],
        [L.rLantern, 0], [L.rLantern * 0.76, L.rLantern * 0.82], [0, L.rLantern * 0.95]
    ], 12), matGlow, false));
    lantCore.position.set(lantPos[0], lantPos[1], lantPos[2]);
    canopyPivot.add(lantCore);

    const lantBase = makeMesh('palm_lantern_base', makeLatheProfile([
        [0, -0.045 * S], [L.rLantern * 0.45, -0.04 * S], [L.rLantern * 0.88, 0.01 * S], [0, 0.02 * S]
    ], 12), matBrass);
    lantBase.position.set(lantPos[0], lantPos[1] - L.rLantern * 0.86, lantPos[2]);
    canopyPivot.add(lantBase);

    // 5. Driftwood Island Marker Plaque with 512px Maritime Compass Decal
    const signGroup = makeGroup('palm_sign_group');
    signGroup.position.set(-0.62 * S, L.plinthH * 0.72, 0.56 * S);
    signGroup.rotation.set(0.06, 0.38, -0.08);
    animGroup.add(signGroup);

    const signPost = makeMesh('palm_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.68 * S, 0.09 * S, 0.02 * S, 1, 2.5)), matBarkDark);
    signPost.position.set(0, 0.28 * S, 0);
    signGroup.add(signPost);

    const signBoard = markNamedPart(makeMesh('palm_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.38 * S, 0.08 * S, 0.02 * S, 2, 2.5)), matBark));
    signBoard.position.set(0, 0.56 * S, 0.04 * S);
    signGroup.add(signBoard);

    const compassMat = makeCanvasDecal('mat_palm_compass_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
            bgColor: pal.barkDark, primaryColor: '#F3D078', accentColor: pal.frondLight
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14, clipCircle: true });
    mountSurfaceDecal('palm_sign_compass', signBoard, compassMat, [0.30 * S, 0.30 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: signGroup
    });

    // 6. Coconuts, Coastal Stones, Starfish & Beach Grass (Structure Toggle)
    const cocoGeo = makeLatheProfile([
        [0, -L.rCoco * 1.12],
        [L.rCoco * 0.78, -L.rCoco * 0.88],
        [L.rCoco, -L.rCoco * 0.12],
        [L.rCoco * 0.86, L.rCoco * 0.72],
        [L.rCoco * 0.42, L.rCoco * 1.06],
        [0, L.rCoco * 1.12]
    ], 12);

    if (hasCoconutsAndRocks) {
        const cocoConfigs = [
            [0.24 * S, -0.14 * S, 0.12 * S, 0.24, 0.1, -0.3],
            [-0.22 * S, -0.16 * S, 0.15 * S, 0.18, 0.4, 0.28],
            [0.02 * S, -0.18 * S, -0.24 * S, -0.28, 0.0, 0.12],
            [-0.14 * S, -0.26 * S, -0.12 * S, -0.15, 0.2, 0.22],
            [0.14 * S, -0.28 * S, -0.06 * S, 0.12, -0.3, -0.18]
        ];
        for (let c = 0; c < cocoConfigs.length; c++) {
            const [cx, cy, cz, rx, ry, rz] = cocoConfigs[c];
            const coco = markNamedPart(makeMesh(`palm_coconut_${c + 1}`, cocoGeo, matCoconut));
            coco.position.set(cx, cy, cz);
            coco.rotation.set(rx, ry, rz);
            canopyPivot.add(coco);
            makeStrutBetween(`palm_coconut_stem_${c + 1}`, [cx * 0.35, 0.02 * S, cz * 0.35], [cx, cy + L.rCoco * 0.85, cz], 0.018 * S, matBarkDark, { parent: canopyPivot, embed: 0.02 * S });
        }

        // Fallen coconut nestled on sand mound
        const fallenCoco = makeMesh('palm_fallen_coconut', cocoGeo, matCoconut);
        fallenCoco.position.set(0.56 * S, L.plinthH * 0.86, 0.44 * S);
        fallenCoco.rotation.set(1.18, 0.42, 0.65);
        animGroup.add(fallenCoco);

        // 3 Smooth Coastal Boulders clamped inside plinth footprint
        const rockSpecs = [
            [0.74 * S, L.plinthH * 0.62, -0.28 * S, 0.28 * S, 1.25, 0.72, 1.05, 0.3],
            [0.52 * S, L.plinthH * 0.72, -0.56 * S, 0.20 * S, 1.15, 0.78, 0.95, 1.1],
            [-0.70 * S, L.plinthH * 0.62, -0.36 * S, 0.24 * S, 1.20, 0.75, 1.10, -0.6]
        ];
        for (let rk = 0; rk < rockSpecs.length; rk++) {
            const [rx, ry, rz, rad, sx, sy, sz, rotY] = rockSpecs[rk];
            const rockMesh = makeMesh(`palm_coastal_rock_${rk + 1}`, makeSmoothBlob(rad, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz }), matRock);
            rockMesh.position.set(rx, ry, rz);
            rockMesh.rotation.y = rotY;
            animGroup.add(rockMesh);
        }

        // Vinyl 5-Point Starfish resting on front-right sand slope
        const starPts = [];
        for (let p = 0; p < 10; p++) {
            const a = (p / 10) * Math.PI * 2;
            const rStar = (p % 2 === 0 ? 0.16 : 0.068) * S;
            starPts.push([Math.cos(a) * rStar, Math.sin(a) * rStar]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.042 * S, 0.014 * S, { axis: 'y', cornerRadius: 0.016 * S });
        const starfish = markNamedPart(makeMesh('palm_beach_starfish', starGeo, matStarfish));
        starfish.position.set(0.18 * S, L.plinthH * 0.86, 0.74 * S);
        starfish.rotation.set(0.24, 0.45, -0.06);
        animGroup.add(starfish);
    }
    cocoGeo.dispose();

    // Grounded Beach Grass Tufts around trunk base (always active for 4-view richness)
    const tuftConfigs = [
        [-0.36 * S, L.plinthH * 0.84, 0.42 * S, 0.4],
        [0.44 * S, L.plinthH * 0.84, 0.14 * S, 1.8],
        [-0.18 * S, L.plinthH * 0.84, -0.58 * S, 3.2],
        [0.22 * S, L.plinthH * 0.86, -0.44 * S, 4.7]
    ];
    for (let t = 0; t < tuftConfigs.length; t++) {
        const [tx, ty, tz, baseYaw] = tuftConfigs[t];
        for (let b = 0; b < 3; b++) {
            const bAng = baseYaw + (b / 3) * Math.PI * 2 + (rand() - 0.5) * 0.35;
            const bladePts = [
                [tx, ty - 0.04 * S, tz],
                [tx + Math.cos(bAng) * 0.11 * S, ty + 0.18 * S, tz + Math.sin(bAng) * 0.11 * S],
                [tx + Math.cos(bAng) * 0.26 * S, ty + 0.24 * S, tz + Math.sin(bAng) * 0.26 * S]
            ];
            const blade = makeMesh(`palm_grass_blade_${t + 1}_${b + 1}`, makeTaperedTube(bladePts, [0.036 * S, 0.026 * S, 0.008 * S], 6, 5, { capEnds: true }), b % 2 === 0 ? matFrond : matFrondLight);
            animGroup.add(blade);
        }
    }

    // 7. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', canopyPivot, [0, 0.24 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, trunkMesh], { name: 'col_palm_trunk', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyPivot, { name: 'col_palm_canopy', type: 'sphere', parentNode: canopyPivot, layer: 'foliage' });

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