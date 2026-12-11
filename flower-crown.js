// Asset: flower_crown | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted braided-vine flower crown with layered blossoms, foliage, dewdrop cores, and dual skinned silk ribbons.
// Host-envelope aware headgear ('hat', hairOcclusion: 'none') with zeroed rest-pose pivots and 4 seasonal colorways.

export const meta = {
    id: 'flower_crown',
    name: 'Meadow Flower Crown',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.30,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'festive_circlet'],
    sceneTags: ['hat', 'crown', 'flower', 'wearable', 'nature', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'sakura_blush', 'autumn_harvest', 'moonlit_fae'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.96, max: 1.18, step: 0.02 },
        bloomCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasRibbon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Meadow', values: { colorway: 'spring_meadow', fitClearance: 1.04, bloomCount: 7, hasRibbon: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Sakura Circlet', values: { colorway: 'sakura_blush', fitClearance: 0.98, bloomCount: 5, hasRibbon: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Garland', values: { colorway: 'autumn_harvest', fitClearance: 1.14, bloomCount: 9, hasRibbon: true, openAmount: 0.5, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Fae Glow', values: { colorway: 'moonlit_fae', fitClearance: 1.06, bloomCount: 7, hasRibbon: true, openAmount: 0.25, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blooming Breeze', values: { colorway: 'sakura_blush', fitClearance: 1.10, bloomCount: 6, hasRibbon: false, openAmount: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['meadow_elf_hood', 'floral_back_ribbon', 'wildflower_bouquet_staff', 'botanical_backpack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spring_meadow', 'sakura_blush', 'autumn_harvest', 'moonlit_fae'], 'spring_meadow');
    const fitClearance = clamp(options.fitClearance, 0.96, 1.18, 1.04);
    const bloomCount = clampInt(options.bloomCount, 5, 9, 7);
    const hasRibbon = options.hasRibbon !== undefined ? Boolean(options.hasRibbon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, bloomCount, hasRibbon, openAmount, nightMode, scale: S });

    const PALETTES = {
        spring_meadow: {
            petalMain: '#FFF6E5', petalAlt: '#FF8A80', leaf: '#4E9E54', vine: '#735030',
            ribbon: '#E8B86D', berry: '#FF6B6B', brass: '#D4A24C', core: '#FFB833'
        },
        sakura_blush: {
            petalMain: '#FFD6E0', petalAlt: '#FFF4F7', leaf: '#5CA664', vine: '#6B4834',
            ribbon: '#F29CB0', berry: '#E85D75', brass: '#DFB668', core: '#FFE082'
        },
        autumn_harvest: {
            petalMain: '#E87A3E', petalAlt: '#F2C14E', leaf: '#7A8C3A', vine: '#5E3B22',
            ribbon: '#A8383B', berry: '#C93B4B', brass: '#C8923C', core: '#FF9E2C'
        },
        moonlit_fae: {
            petalMain: '#D8E6FF', petalAlt: '#A688FA', leaf: '#2E7D6E', vine: '#434A5E',
            ribbon: '#6B7FD7', berry: '#7CE8FF', brass: '#B8C4D0', core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spring_meadow;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.06
    });

    const rVine = 0.014 * S;
    const innerRx = Math.max(0.185, clr.innerRx || 0.205) * S;
    const innerRz = Math.max(0.195, clr.innerRz || 0.215) * S;

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        innerRx,
        innerRz,
        rx: innerRx + rVine * 1.45,
        rz: innerRz + rVine * 1.45,
        rVine,
        rTwine: 0.0045 * S,
        waveY: 0.011 * S,
        baseY: 0.018 * S,
        bloomCount,
        rBloomHero: 0.056 * S,
        rBloomStd: 0.042 * S,
        rCenter: 0.015 * S,
        rBerry: 0.010 * S,
        leafLen: 0.058 * S,
        leafW: 0.028 * S,
        ribbonLen: 0.28 * S,
        ribbonW: 0.026 * S
    });

    const matVine = makeMat('mat_crown_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.84, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_crown_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matPetalMain = makeMat('mat_petal_main', 'primary_surface', {
        color: pal.petalMain, roughness: 0.44, metalness: 0.03, aoMode: 'warm'
    });
    const matPetalAlt = makeMat('mat_petal_alt', 'secondary_trim', {
        color: pal.petalAlt, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_crown_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_crown_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBerry = makeMat('mat_crown_berry', 'secondary_trim', {
        color: pal.berry, roughness: 0.14, metalness: 0.10, surfaceFinish: 'glossy'
    });
    const matCore = makeMat('mat_bloom_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spring_meadow;
        if (matByName.mat_crown_vine) matByName.mat_crown_vine.color.set(p.vine);
        if (matByName.mat_crown_leaf) matByName.mat_crown_leaf.color.set(p.leaf);
        if (matByName.mat_petal_main) matByName.mat_petal_main.color.set(p.petalMain);
        if (matByName.mat_petal_alt) matByName.mat_petal_alt.color.set(p.petalAlt);
        if (matByName.mat_crown_ribbon) matByName.mat_crown_ribbon.color.set(p.ribbon);
        if (matByName.mat_crown_brass) matByName.mat_crown_brass.color.set(p.brass);
        if (matByName.mat_crown_berry) matByName.mat_crown_berry.color.set(p.berry);
        if (matByName.mat_bloom_core) {
            matByName.mat_bloom_core.color.set(p.core);
            setDayEmissive(matByName.mat_bloom_core, p.core, 0.18);
            setNightEmissive(matByName.mat_bloom_core, p.core, 1.35);
        }
    });

    const evalRingPos = (theta, dr = 0, dy = 0) => {
        const x = (L.rx + dr) * Math.sin(theta);
        const z = (L.rz + dr) * Math.cos(theta);
        const y = L.baseY + L.waveY * Math.cos(2 * theta) + dy;
        return [x, y, z];
    };

    const evalOutwardYaw = (theta) => Math.atan2(Math.sin(theta) / L.rx, Math.cos(theta) / L.rz);

    const buildVinePath = (samples, phase, ampR, ampY, turns) => {
        const pts = [];
        for (let i = 0; i < samples; i++) {
            const theta = (i / samples) * Math.PI * 2;
            const twist = theta * turns + phase;
            const dr = ampR * Math.cos(twist);
            const dy = ampY * Math.sin(twist);
            pts.push(evalRingPos(theta, dr, dy));
        }
        return pts;
    };

    const vineSamples = lodSeg(36, 20);
    const vinePtsA = buildVinePath(vineSamples, 0, L.rVine * 0.55, L.rVine * 0.55, 7);
    const vinePtsB = buildVinePath(vineSamples, Math.PI, L.rVine * 0.55, L.rVine * 0.55, 7);
    const twinePts = buildVinePath(vineSamples, Math.PI * 0.5, L.rVine * 1.12, L.rVine * 1.12, 11);

    const vineA = markNamedPart(makeMesh('vine_braid_a', makeTaperedTube(vinePtsA, L.rVine * 0.88, vineSamples, lodSeg(7, 5), { closed: true }), matVine));
    const vineB = markNamedPart(makeMesh('vine_braid_b', makeTaperedTube(vinePtsB, L.rVine * 0.82, vineSamples, lodSeg(7, 5), { closed: true }), matVine));
    const twineWrap = markNamedPart(makeMesh('vine_brass_twine', makeTaperedTube(twinePts, L.rTwine, vineSamples, lodSeg(5, 4), { closed: true }), matBrass));
    animGroup.add(vineA, vineB, twineWrap);

    const petalShape = (len, w) => [
        [0, 0],
        [w * 0.42, len * 0.24],
        [w * 0.52, len * 0.64],
        [w * 0.28, len * 0.94],
        [0, len],
        [-w * 0.28, len * 0.94],
        [-w * 0.52, len * 0.64],
        [-w * 0.42, len * 0.24]
    ];

    const leafShape = (len, w) => [
        [0, 0],
        [w * 0.46, len * 0.28],
        [w * 0.50, len * 0.62],
        [w * 0.24, len * 0.86],
        [0, len],
        [-w * 0.24, len * 0.86],
        [-w * 0.50, len * 0.62],
        [-w * 0.46, len * 0.28]
    ];

    const sepalCupGeo = makeLatheProfile([
        [0, -0.008 * S],
        [0.011 * S, -0.005 * S],
        [0.020 * S, 0.003 * S],
        [0.014 * S, 0.008 * S],
        [0, 0.006 * S]
    ], lodSeg(8, 6));

    const petalGeoHero = makeBeveledExtrude(petalShape(L.rBloomHero, L.rBloomHero * 0.72), 0.0065 * S, 0.0022 * S, {
        bevelSegments: 2, cornerRadius: 0.004 * S
    });
    const petalGeoStd = makeBeveledExtrude(petalShape(L.rBloomStd, L.rBloomStd * 0.70), 0.0055 * S, 0.0018 * S, {
        bevelSegments: 2, cornerRadius: 0.003 * S
    });
    const petalGeoInner = makeBeveledExtrude(petalShape(L.rBloomHero * 0.66, L.rBloomHero * 0.50), 0.005 * S, 0.0016 * S, {
        bevelSegments: 2, cornerRadius: 0.003 * S
    });
    const leafGeo = makeBeveledExtrude(leafShape(L.leafLen, L.leafW), 0.0048 * S, 0.0016 * S, {
        bevelSegments: 2, cornerRadius: 0.0025 * S
    });
    const centerGeo = makeSmoothBlob(L.rCenter, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.08, scaleY: 0.62, seed: 11 });
    const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: lodSeg(7, 5), hSeg: lodSeg(5, 4), amp: 0.05, seed: 23 });

    const populateBlossom = (host, prefix, isHero, petalMat, openLift) => {
        const cup = makeMesh(`${prefix}_sepal`, sepalCupGeo, matLeaf);
        cup.rotation.x = Math.PI * 0.5;
        host.add(cup);

        const pCount = isHero ? 6 : 5;
        const pGeo = isHero ? petalGeoHero : petalGeoStd;
        for (let p = 0; p < pCount; p++) {
            const ang = (p / pCount) * Math.PI * 2 + (isHero ? 0.15 : 0);
            const pPivot = makeGroup(`${prefix}_pwrap_${p}`);
            pPivot.rotation.z = ang;
            const petal = makeMesh(`${prefix}_petal_${p}`, pGeo, petalMat);
            const zStep = (p % 2 === 0 ? 0.005 : 0.009) * S;
            petal.position.set(0, 0.004 * S, zStep);
            petal.rotation.x = -0.34 - 0.16 * openLift;
            pPivot.add(petal);
            host.add(pPivot);
        }

        if (isHero) {
            for (let p = 0; p < 5; p++) {
                const ang = ((p + 0.5) / 5) * Math.PI * 2;
                const pPivot = makeGroup(`${prefix}_iwrap_${p}`);
                pPivot.rotation.z = ang;
                const petal = makeMesh(`${prefix}_inner_petal_${p}`, petalGeoInner, matPetalAlt);
                petal.position.set(0, 0.002 * S, 0.015 * S);
                petal.rotation.x = -0.58 - 0.18 * openLift;
                pPivot.add(petal);
                host.add(pPivot);
            }
        }

        const core = makeMesh(`${prefix}_core`, centerGeo, matCore, false);
        core.rotation.x = Math.PI * 0.5;
        core.position.set(0, 0, (isHero ? 0.020 : 0.013) * S);
        host.add(core);
    };

    const heroTheta = 0.46;
    const heroPos = evalRingPos(heroTheta, L.rVine * 0.45, 0.010 * S);
    const crestPivot = markNamedPart(mountPivotAtLocal('crest_bloom_pivot', animGroup, heroPos, {
        role: 'hero_bloom_crest', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-18, 18], z: [-18, 18] }
    }));
    const crestOffset = makeOffsetGroup(crestPivot, 'crest_bloom_offset', {
        rot: [-0.26 - 0.18 * openAmount, evalOutwardYaw(heroTheta), 0.08 * openAmount]
    });
    populateBlossom(crestOffset, 'hero_crest', true, matPetalMain, openAmount);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', crestOffset, [0, 0, 0.026 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const dewGem = makeMesh('crest_dew_gem', makeSmoothBlob(0.012 * S, { wSeg: 7, hSeg: 5, amp: 0.04, scaleZ: 0.72, seed: 37 }), matCore, false);
    corePivot.add(dewGem);

    const remainingBlooms = L.bloomCount - 1;
    for (let i = 0; i < remainingBlooms; i++) {
        const frac = (i + 1) / L.bloomCount;
        const theta = heroTheta + frac * Math.PI * 2;
        const pos = evalRingPos(theta, L.rVine * 0.42, (i % 2 === 0 ? 0.008 : -0.004) * S);
        const bGroup = markNamedPart(makeGroup(`bloom_cluster_${i + 1}`));
        bGroup.position.set(pos[0], pos[1], pos[2]);
        const yaw = evalOutwardYaw(theta);
        const microTilt = (rand() - 0.5) * 0.10;
        bGroup.rotation.set(-0.32 - 0.10 * openAmount + microTilt, yaw, (rand() - 0.5) * 0.12);
        const matPick = i % 2 === 0 ? matPetalAlt : matPetalMain;
        populateBlossom(bGroup, `bloom_${i + 1}`, false, matPick, openAmount * 0.6);
        animGroup.add(bGroup);
    }

    const leafPairs = L.bloomCount + 2;
    for (let i = 0; i < leafPairs; i++) {
        const theta = (i / leafPairs) * Math.PI * 2 + 0.22;
        const pos = evalRingPos(theta, L.rVine * 0.28, 0.003 * S);
        const yaw = evalOutwardYaw(theta);
        for (const side of [-1, 1]) {
            const lf = makeMesh(`crown_leaf_${i}_${side > 0 ? 'u' : 'd'}`, leafGeo, matLeaf);
            lf.position.set(pos[0], pos[1], pos[2]);
            const pitch = side > 0 ? -0.55 - 0.12 * openAmount : 0.42;
            const roll = side * (0.52 + (rand() - 0.5) * 0.14);
            lf.rotation.set(pitch, yaw + side * 0.24, roll);
            animGroup.add(lf);
        }
    }

    const berrySlots = L.bloomCount + 1;
    for (let i = 0; i < berrySlots; i++) {
        const theta = ((i + 0.5) / berrySlots) * Math.PI * 2 + 0.12;
        const basePos = evalRingPos(theta, L.rVine * 0.65, 0.009 * S);
        const bMain = makeMesh(`berry_bud_${i}_a`, berryGeo, matBerry);
        bMain.position.set(basePos[0], basePos[1], basePos[2]);
        const subPos = evalRingPos(theta + 0.07, L.rVine * 0.52, -0.005 * S);
        const bSub = makeMesh(`berry_bud_${i}_b`, berryGeo, matBrass);
        bSub.scale.setScalar(0.76);
        bSub.position.set(subPos[0], subPos[1], subPos[2]);
        animGroup.add(bMain, bSub);
    }

    if (hasRibbon) {
        const rearZ = -L.rz - L.rVine * 0.55;
        const rearY = L.baseY + L.waveY;
        const bowKnot = markNamedPart(makeMesh('ribbon_bow_knot', makeRoundedBox(0.036 * S, 0.028 * S, 0.026 * S, 0.009 * S, 2, 2.4), matRibbon));
        bowKnot.position.set(0, rearY, rearZ);
        const bowClasp = makeMesh('ribbon_brass_clasp', makeRoundedBox(0.020 * S, 0.020 * S, 0.012 * S, 0.005 * S, 2, 2.5), matBrass);
        bowClasp.position.set(0, rearY, rearZ - 0.012 * S);
        animGroup.add(bowKnot, bowClasp);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const asym = side === 'l' ? 1.06 : 0.94;
            const loopPts = [
                [0, 0, 0],
                [sgn * 0.048 * S * asym, 0.024 * S, -0.018 * S],
                [sgn * 0.074 * S * asym, 0.004 * S, -0.028 * S],
                [sgn * 0.046 * S * asym, -0.022 * S, -0.016 * S]
            ];
            const loopMesh = markNamedPart(makeMesh(
                `ribbon_bow_loop_${side}`,
                makeTaperedTube(loopPts, 0.013 * S, lodSeg(14, 10), lodSeg(6, 5), { closed: true, profile: 'ribbon', aspect: 0.34, normalHint: [0, 0, -1] }),
                matRibbon
            ));
            loopMesh.position.set(0, rearY, rearZ - 0.004 * S);
            animGroup.add(loopMesh);

            const tasselPivot = markNamedPart(mountPivotAtLocal(`tassel_${side}_pivot`, animGroup, [sgn * 0.014 * S, rearY - 0.008 * S, rearZ - 0.006 * S], {
                role: 'cloth_ribbon', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-12, 42], z: [-22, 22] }
            }));
            const tasselOffset = makeOffsetGroup(tasselPivot, `tassel_${side}_offset`, {
                rot: [0.24 * openAmount, 0, sgn * 0.08 * openAmount]
            });

            const tailPts = [
                [0, 0, 0],
                [sgn * 0.026 * S * asym, -L.ribbonLen * 0.34, -0.024 * S],
                [sgn * 0.018 * S * asym, -L.ribbonLen * 0.68, -0.046 * S],
                [sgn * 0.036 * S * asym, -L.ribbonLen * asym, -0.064 * S]
            ];
            const tailRadii = [L.ribbonW * 0.44, L.ribbonW * 0.52, L.ribbonW * 0.58, L.ribbonW * 0.48];
            const tailRig = makeSkinnedTube(`ribbon_tail_${side}`, tailPts, tailRadii, matRibbon, {
                boneCount: 3,
                bonePrefix: `tassel_${side}`,
                pinRoot: true,
                parent: tasselOffset,
                profile: 'ribbon',
                aspect: 0.22,
                normalHint: [0, 0, -1],
                tubularSeg: lodSeg(14, 10),
                radialSeg: lodSeg(6, 5)
            });
            if (tailRig && tailRig.mesh) tailRig.mesh.receiveShadow = false;
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_flower_crown_ring',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.baseY + 0.012 * S, 0],
        halfExtents: [L.rx + L.rBloomHero * 0.85, 0.055 * S, L.rz + L.rBloomHero * 0.85],
        layer: 'equipment'
    });

    if (hasRibbon) {
        addCollider({
            name: 'col_ribbon_tails',
            type: 'box',
            parentNode: animGroup,
            center: [0, L.baseY - L.ribbonLen * 0.48, -L.rz - 0.045 * S],
            halfExtents: [0.065 * S, L.ribbonLen * 0.52, 0.045 * S],
            layer: 'equipment'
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