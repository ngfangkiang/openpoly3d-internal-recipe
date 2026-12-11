// Asset: jungle_hanging_vine | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi mossy jungle bough with skinned swaying liana, braided vines, tropical leaves & optional orchids

export const meta = {
    id: 'jungle_hanging_vine',
    name: 'Jungle Hanging Vine',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'ceiling', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_sway', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['jungle', 'vine', 'liana', 'tropical', 'foliage', 'hanging', 'rainforest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_rainforest', options: ['emerald_rainforest', 'autumn_canopy', 'biolum_twilight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        vineLength: { type: 'number', group: 'proportion', default: 2.4, min: 1.6, max: 3.2, step: 0.2 },
        strandDensity: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasOrchidBlooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rainforest Cascade',
            values: { colorway: 'emerald_rainforest', accentColor: '', vineLength: 2.4, strandDensity: 3, hasOrchidBlooms: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Short Canopy Sprig',
            values: { colorway: 'emerald_rainforest', accentColor: '', vineLength: 1.6, strandDensity: 2, hasOrchidBlooms: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Ancient Jungle Curtain',
            values: { colorway: 'emerald_rainforest', accentColor: '#FF5E8E', vineLength: 3.2, strandDensity: 4, hasOrchidBlooms: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Twilight',
            values: { colorway: 'biolum_twilight', accentColor: '#00E5FF', vineLength: 2.6, strandDensity: 3, hasOrchidBlooms: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Autumn Bare Liana',
            values: { colorway: 'autumn_canopy', accentColor: '#FF9E2C', vineLength: 2.2, strandDensity: 4, hasOrchidBlooms: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tropical_palm_tree', 'mossy_jungle_ruin_arch', 'jungle_fern_cluster', 'glowing_rainforest_mushroom'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeTaperedTube, makeSmoothBlob, makeBeveledExtrude,
        makeLatheProfile, makeRoundedBox, makeSkinnedTube, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerJoint, registerStyleUpdater, registerMaterialEffect,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, inferWorldTerrainRoleProfile,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_rainforest', 'autumn_canopy', 'biolum_twilight'], 'emerald_rainforest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const vineLength = clamp(options.vineLength, 1.6, 3.2, 2.4);
    const strandDensity = clampInt(options.strandDensity, 2, 4, 3);
    const hasOrchidBlooms = options.hasOrchidBlooms !== undefined ? Boolean(options.hasOrchidBlooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, vineLength, strandDensity, hasOrchidBlooms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_rainforest: {
            bark: '#6E4A2E', moss: '#4C9A42', vine: '#3B7A3E',
            leafMain: '#2F8A47', leafYoung: '#6BC44E', blossom: '#FF5E8E',
            fungi: '#D69E5C', totem: '#8C5B32', glow: '#FFE066'
        },
        autumn_canopy: {
            bark: '#63412B', moss: '#7B8A3A', vine: '#5E6E32',
            leafMain: '#C96A2E', leafYoung: '#E8A838', blossom: '#E0483E',
            fungi: '#C98A4B', totem: '#7D4E2B', glow: '#FF9E2C'
        },
        biolum_twilight: {
            bark: '#4B3E54', moss: '#2E7D6E', vine: '#28646B',
            leafMain: '#1E6B6E', leafYoung: '#3CA89B', blossom: '#B85CFF',
            fungi: '#6E79A8', totem: '#5A4A66', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_rainforest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        vineDrop: vineLength * S,
        boughY: vineLength * S,
        boughHalfW: 0.92 * S,
        rBough: 0.135 * S,
        rVineMain: 0.056 * S,
        rVineSub: 0.036 * S,
        rTendril: 0.015 * S,
        leafW: 0.24 * S,
        leafL: 0.34 * S,
        leafThick: 0.024 * S,
        rBead: 0.095 * S,
        strandDensity,
        hasOrchidBlooms: hasOrchidBlooms ? 1 : 0
    });

    const matBark = makeMat('mat_vine_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark',
        weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_vine_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', aoBottom: 0.64
    });
    const matVineMain = makeMat('mat_vine_stem', 'wood_natural', {
        color: pal.vine, roughness: 0.72, metalness: 0.03, microKind: 'bark', aoBottom: 0.72
    });
    const matLeafPrimary = makeMat('mat_vine_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.44, metalness: 0.04, aoBottom: 0.76
    });
    const matLeafYoung = makeMat('mat_vine_leaf_young', 'secondary_trim', {
        color: pal.leafYoung, roughness: 0.38, metalness: 0.04, aoBottom: 0.78
    });
    const matBlossom = makeMat('mat_vine_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.46, metalness: 0.04, aoBottom: 0.80
    });
    const matFungi = makeMat('mat_vine_fungi', 'secondary_trim', {
        color: pal.fungi, roughness: 0.74, metalness: 0.02, aoBottom: 0.72
    });
    const matTotem = makeMat('mat_vine_totem', 'wood_natural', {
        color: pal.totem, roughness: 0.66, metalness: 0.04, microKind: 'wood'
    });
    const matGlow = makeMat('mat_vine_glow_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.25] });

    const decalTotemMat = makeCanvasDecal('mat_vine_totem_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.totem, primaryColor: '#E8C56E', accentColor: pal.leafYoung
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_rainforest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vine_bark) matByName.mat_vine_bark.color.set(p.bark);
        if (matByName.mat_vine_moss) matByName.mat_vine_moss.color.set(p.moss);
        if (matByName.mat_vine_stem) matByName.mat_vine_stem.color.set(p.vine);
        if (matByName.mat_vine_leaf_main) matByName.mat_vine_leaf_main.color.set(p.leafMain);
        if (matByName.mat_vine_leaf_young) matByName.mat_vine_leaf_young.color.set(p.leafYoung);
        if (matByName.mat_vine_blossom) matByName.mat_vine_blossom.color.set(p.blossom);
        if (matByName.mat_vine_fungi) matByName.mat_vine_fungi.color.set(p.fungi);
        if (matByName.mat_vine_totem) matByName.mat_vine_totem.color.set(p.totem);
        if (matByName.mat_vine_glow_core) {
            matByName.mat_vine_glow_core.color.set(g);
            setDayEmissive(matByName.mat_vine_glow_core, g, 0.20);
            setNightEmissive(matByName.mat_vine_glow_core, g, 1.55);
        }
    });

    const evalBoughPoint = (u) => {
        const x = (u - 0.5) * 2 * L.boughHalfW;
        const arch = Math.sin(u * Math.PI) * 0.11 * S - (u - 0.35) * 0.04 * S;
        const z = Math.sin(u * Math.PI * 1.35) * 0.09 * S;
        return [x, L.boughY + arch, z];
    };

    const boughPts = [];
    const boughRadii = [];
    const boughSteps = 10;
    for (let i = 0; i <= boughSteps; i++) {
        const u = i / boughSteps;
        boughPts.push(evalBoughPoint(u));
        const knotBump = (i === 2 || i === 7) ? 1.14 : 1.0;
        const rAt = L.rBough * (1.16 - 0.30 * u) * knotBump;
        boughRadii.push(rAt);
    }
    const boughGeo = bakeConvexEdgeHighlight(makeTaperedTube(boughPts, boughRadii, lodSeg(20, 12), lodSeg(10, 7), { capEnds: true }));
    const boughMesh = markNamedPart(makeMesh('jungle_bough_trunk', boughGeo, matBark));
    animGroup.add(boughMesh);

    const endKnotGeo = makeSmoothBlob(L.rBough * 1.18, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.72, scaleY: 1.05, scaleZ: 1.02, seed: 11 });
    const leftEndPt = evalBoughPoint(0.02);
    const leftKnot = makeMesh('bough_knot_left', endKnotGeo, matBark);
    leftKnot.position.set(leftEndPt[0], leftEndPt[1], leftEndPt[2]);
    animGroup.add(leftKnot);
    endKnotGeo.dispose();

    const twigStubGeo = makeTaperedTube([[0, 0, 0], [0.16 * S, 0.14 * S, 0.08 * S], [0.28 * S, 0.22 * S, 0.11 * S]], [0.052 * S, 0.036 * S, 0.018 * S], 8, 7, { capEnds: true });
    const twigAnchor = evalBoughPoint(0.84);
    const twigStub = makeMesh('bough_side_twig', twigStubGeo, matBark);
    twigStub.position.set(twigAnchor[0], twigAnchor[1], twigAnchor[2]);
    animGroup.add(twigStub);

    const mossSpecs = [
        { u: 0.18, r: 0.16 * S, sx: 1.45, sy: 0.62, sz: 1.18, dz: 0.02 * S, seed: 21 },
        { u: 0.44, r: 0.19 * S, sx: 1.65, sy: 0.58, sz: 1.24, dz: -0.01 * S, seed: 22 },
        { u: 0.68, r: 0.15 * S, sx: 1.38, sy: 0.60, sz: 1.12, dz: 0.03 * S, seed: 23 },
        { u: 0.88, r: 0.11 * S, sx: 1.25, sy: 0.56, sz: 1.05, dz: 0.0, seed: 24 }
    ];
    for (let mi = 0; mi < mossSpecs.length; mi++) {
        const ms = mossSpecs[mi];
        const bp = evalBoughPoint(ms.u);
        const mGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: ms.seed });
        const mMesh = markNamedPart(makeMesh(`bough_moss_puff_${mi + 1}`, mGeo, matMoss));
        mMesh.position.set(bp[0], bp[1] + L.rBough * 0.62, bp[2] + ms.dz);
        mMesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.10);
        animGroup.add(mMesh);
    }

    const fungiPairs = [
        [0, 0], [0.045 * S, 0.004 * S], [0.095 * S, 0.018 * S],
        [0.105 * S, 0.036 * S], [0.062 * S, 0.052 * S], [0, 0.056 * S]
    ];
    const fungiGeo = makeLatheProfile(fungiPairs, lodSeg(12, 8), [1.15, 0.85, 0.92]);
    for (let fi = 0; fi < 2; fi++) {
        const fp = evalBoughPoint(0.24 + fi * 0.08);
        const fMesh = makeMesh(`bough_shelf_fungi_${fi + 1}`, fungiGeo, matFungi);
        fMesh.position.set(fp[0], fp[1] - 0.01 * S + fi * 0.042 * S, fp[2] + L.rBough * 0.82);
        fMesh.scale.setScalar(1.0 - fi * 0.24);
        fMesh.rotation.set(0.14, 0.18 - fi * 0.25, -0.08);
        animGroup.add(fMesh);
    }
    fungiGeo.dispose();

    const makeHeartLeafGeo = (w, len, thick) => {
        const pts = [
            [0, -0.015 * S],
            [w * 0.34, len * 0.10],
            [w * 0.52, len * 0.34],
            [w * 0.44, len * 0.66],
            [w * 0.18, len * 0.88],
            [0, len],
            [-w * 0.18, len * 0.88],
            [-w * 0.44, len * 0.66],
            [-w * 0.52, len * 0.34],
            [-w * 0.34, len * 0.10]
        ];
        return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, thick, thick * 0.32, {
            axis: 'z', cornerRadius: w * 0.08, cornerSegments: 2, bevelSegments: 2
        }));
    };
    const leafGeoMain = makeHeartLeafGeo(L.leafW, L.leafL, L.leafThick);
    const leafGeoSmall = makeHeartLeafGeo(L.leafW * 0.72, L.leafL * 0.74, L.leafThick * 0.85);

    const petalGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 1.38, scaleZ: 0.36, seed: 31 });
    const stamenGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.85, seed: 32 });
    const berryPairs = [
        [0, 0], [0.022 * S, 0.012 * S], [0.036 * S, 0.038 * S],
        [0.032 * S, 0.072 * S], [0.012 * S, 0.102 * S], [0, 0.115 * S]
    ];
    const berryGeo = makeLatheProfile(berryPairs, lodSeg(10, 8));

    const mountOrchidAt = (namePrefix, parentNode, pos, aimYaw, aimPitch, flowerScale = 1.0) => {
        const grp = new THREE.Group();
        grp.name = `${namePrefix}_grp`;
        grp.position.set(pos[0], pos[1], pos[2]);
        grp.rotation.set(aimPitch, aimYaw, 0);
        const core = makeMesh(`${namePrefix}_core`, stamenGeo, matGlow, false);
        core.scale.setScalar(flowerScale);
        core.position.set(0, 0, 0.012 * S * flowerScale);
        grp.add(core);
        for (let pi = 0; pi < 5; pi++) {
            const ang = (pi / 5) * Math.PI * 2 + 0.18;
            const pet = makeMesh(`${namePrefix}_petal_${pi + 1}`, petalGeo, matBlossom);
            pet.scale.setScalar(flowerScale);
            pet.position.set(Math.cos(ang) * 0.046 * S * flowerScale, Math.sin(ang) * 0.046 * S * flowerScale, 0);
            pet.rotation.set(0.28, 0, ang - Math.PI * 0.5);
            grp.add(pet);
        }
        parentNode.add(grp);
    };

    const mountBerryAt = (namePrefix, parentNode, pos, dropLen = 0.08 * S) => {
        const stemGeo = makeTaperedTube([[0, 0.014 * S, 0], [0, -dropLen, 0]], [0.010 * S, 0.008 * S], 5, 6, { capEnds: true });
        const stem = makeMesh(`${namePrefix}_stem`, stemGeo, matVineMain);
        stem.position.set(pos[0], pos[1], pos[2]);
        const berry = makeMesh(`${namePrefix}_pod`, berryGeo, matGlow, false);
        berry.position.set(pos[0], pos[1] - dropLen - 0.095 * S, pos[2]);
        parentNode.add(stem, berry);
    };

    const mainAnchor = evalBoughPoint(0.50);
    const vineMainPivot = mountPivotAtLocal('vine_main_pivot', animGroup, [mainAnchor[0], mainAnchor[1], mainAnchor[2]], {
        role: 'foliage_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-20, 20], z: [-20, 20] },
        idleMotion: { swayAmpDeg: 4.5, swayHz: 0.45 }
    });

    const mainPts = [];
    const mainRadii = [];
    const mainSamples = 12;
    for (let i = 0; i <= mainSamples; i++) {
        const t = i / mainSamples;
        const y = 0.04 * S - t * (L.vineDrop + 0.04 * S);
        const x = Math.sin(t * Math.PI * 2.15) * 0.15 * S * Math.pow(t, 0.75);
        const z = Math.cos(t * Math.PI * 1.65) * 0.09 * S * Math.pow(t, 0.85) + (t > 0.85 ? (t - 0.85) * 0.35 * S : 0);
        mainPts.push([x, y, z]);
        mainRadii.push(L.rVineMain * (1.12 - 0.62 * t));
    }
    const vineMainRig = makeSkinnedTube('vine_main_stem', mainPts, mainRadii, matVineMain, {
        boneCount: 4,
        bonePrefix: 'vine_main',
        parent: vineMainPivot,
        pinRoot: true,
        tubularSeg: lodSeg(24, 14),
        radialSeg: lodSeg(9, 7)
    });
    markNamedPart(vineMainRig.mesh);

    const boneCumPos = [];
    let bcx = 0, bcy = 0, bcz = 0;
    for (let bi = 0; bi < vineMainRig.bones.length; bi++) {
        const b = vineMainRig.bones[bi];
        bcx += b.position.x;
        bcy += b.position.y;
        bcz += b.position.z;
        boneCumPos.push([bcx, bcy, bcz]);
        registerJoint(b, {
            role: 'foliage_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-18, 18], z: [-18, 18] }
        });
    }

    const evalMainCurve = (t) => {
        const f = t * mainSamples;
        const i0 = Math.min(mainSamples - 1, Math.floor(f));
        const frac = f - i0;
        const a = mainPts[i0], b = mainPts[i0 + 1];
        return [
            a[0] + (b[0] - a[0]) * frac,
            a[1] + (b[1] - a[1]) * frac,
            a[2] + (b[2] - a[2]) * frac
        ];
    };

    const findNearestBoneIdx = (pt) => {
        let best = 0, bestD = Infinity;
        for (let bi = 0; bi < boneCumPos.length; bi++) {
            const dx = pt[0] - boneCumPos[bi][0];
            const dy = pt[1] - boneCumPos[bi][1];
            const dz = pt[2] - boneCumPos[bi][2];
            const d2 = dx * dx + dy * dy + dz * dz;
            if (d2 < bestD) { bestD = d2; best = bi; }
        }
        return best;
    };

    const mainLeafCount = 8;
    for (let li = 0; li < mainLeafCount; li++) {
        const t = 0.14 + (li / (mainLeafCount - 1)) * 0.78;
        const pt = evalMainCurve(t);
        const bi = findNearestBoneIdx(pt);
        const localPt = [pt[0] - boneCumPos[bi][0], pt[1] - boneCumPos[bi][1], pt[2] - boneCumPos[bi][2]];
        const yaw = li * 2.25 + 0.35;
        const isYoung = li % 3 === 2 || li === mainLeafCount - 1;
        const lMesh = makeMesh(`vine_main_leaf_${li + 1}`, isYoung ? leafGeoSmall : leafGeoMain, isYoung ? matLeafYoung : matLeafPrimary);
        lMesh.position.set(localPt[0], localPt[1], localPt[2]);
        lMesh.rotation.set(1.18 + (rand() - 0.5) * 0.18, yaw, (rand() - 0.5) * 0.22);
        const sc = 1.08 - t * 0.32;
        lMesh.scale.setScalar(sc);
        vineMainRig.bones[bi].add(lMesh);
    }

    if (hasOrchidBlooms) {
        for (const [oi, ot, oyaw] of [[1, 0.34, 0.55], [2, 0.68, -0.72]]) {
            const pt = evalMainCurve(ot);
            const bi = findNearestBoneIdx(pt);
            const localPt = [pt[0] - boneCumPos[bi][0], pt[1] - boneCumPos[bi][1], pt[2] - boneCumPos[bi][2]];
            mountOrchidAt(`vine_main_orchid_${oi}`, vineMainRig.bones[bi], [
                localPt[0] + Math.sin(oyaw) * 0.035 * S,
                localPt[1],
                localPt[2] + Math.cos(oyaw) * 0.035 * S
            ], oyaw, 0.18, 1.05 - oi * 0.10);
        }
        const bPt = evalMainCurve(0.84);
        const bBi = findNearestBoneIdx(bPt);
        mountBerryAt('vine_main_berry_1', vineMainRig.bones[bBi], [
            bPt[0] - boneCumPos[bBi][0],
            bPt[1] - boneCumPos[bBi][1],
            bPt[2] - boneCumPos[bBi][2]
        ], 0.09 * S);
    }

    const secondaryConfigs = [
        { id: 'left', u: 0.22, dropFrac: 0.78, phase: 0.4, swayX: -0.14 * S, swayZ: -0.10 * S, leaves: 6 },
        { id: 'right', u: 0.78, dropFrac: 0.86, phase: 2.1, swayX: 0.15 * S, swayZ: 0.12 * S, leaves: 6 },
        { id: 'mid_left', u: 0.35, dropFrac: 0.62, phase: 1.3, swayX: -0.09 * S, swayZ: 0.14 * S, leaves: 5 },
        { id: 'far_right', u: 0.66, dropFrac: 0.90, phase: 3.6, swayX: 0.12 * S, swayZ: -0.13 * S, leaves: 6 }
    ];

    const activeStrands = secondaryConfigs.slice(0, strandDensity);
    for (let si = 0; si < activeStrands.length; si++) {
        const cfg = activeStrands[si];
        const anc = evalBoughPoint(cfg.u);
        const sDrop = L.vineDrop * cfg.dropFrac;
        const sPts = [];
        const sRadii = [];
        const steps = 10;
        for (let k = 0; k <= steps; k++) {
            const t = k / steps;
            const px = anc[0] + Math.sin(t * Math.PI * 1.9 + cfg.phase) * 0.11 * S * t + cfg.swayX * t;
            const py = anc[1] + 0.03 * S - t * (sDrop + 0.03 * S);
            const pz = anc[2] + Math.cos(t * Math.PI * 1.7 + cfg.phase) * 0.09 * S * t + cfg.swayZ * t;
            sPts.push([px, py, pz]);
            sRadii.push(L.rVineSub * (1.10 - 0.58 * t));
        }
        const sGeo = makeTaperedTube(sPts, sRadii, lodSeg(18, 12), lodSeg(8, 6), { capEnds: true });
        const sMesh = markNamedPart(makeMesh(`vine_strand_${cfg.id}`, sGeo, matVineMain));
        animGroup.add(sMesh);

        for (let li = 0; li < cfg.leaves; li++) {
            const idxF = (0.16 + (li / (cfg.leaves - 1)) * 0.76) * steps;
            const i0 = Math.min(steps - 1, Math.floor(idxF));
            const frac = idxF - i0;
            const lp = [
                sPts[i0][0] + (sPts[i0 + 1][0] - sPts[i0][0]) * frac,
                sPts[i0][1] + (sPts[i0 + 1][1] - sPts[i0][1]) * frac,
                sPts[i0][2] + (sPts[i0 + 1][2] - sPts[i0][2]) * frac
            ];
            const isSmall = (li + si) % 2 === 1;
            const leaf = makeMesh(`strand_${cfg.id}_leaf_${li + 1}`, isSmall ? leafGeoSmall : leafGeoMain, isSmall ? matLeafYoung : matLeafPrimary);
            leaf.position.set(lp[0], lp[1], lp[2]);
            leaf.rotation.set(1.12 + (rand() - 0.5) * 0.22, li * 2.35 + cfg.phase, (rand() - 0.5) * 0.24);
            leaf.scale.setScalar(0.96 - (idxF / steps) * 0.26);
            animGroup.add(leaf);
        }

        if (si === 0) {
            const beadPt = sPts[3];
            const beadGeo = makeRoundedBox(L.rBead * 1.65, L.rBead * 1.65, L.rBead * 1.15, L.rBead * 0.36, 2, 2.45);
            const beadMesh = markNamedPart(makeMesh('vine_totem_bead', beadGeo, matTotem));
            beadMesh.position.set(beadPt[0], beadPt[1], beadPt[2]);
            beadMesh.rotation.set(0.08, 0.22, -0.06);
            animGroup.add(beadMesh);
            mountSurfaceDecal('vine_totem_emblem', beadMesh, decalTotemMat, [L.rBead * 1.15, L.rBead * 1.15], {
                face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: beadMesh
            });
        }

        if (hasOrchidBlooms && si < 2) {
            const op = sPts[4];
            const oyaw = si === 0 ? -0.45 : 0.65;
            mountOrchidAt(`strand_${cfg.id}_orchid`, animGroup, [
                op[0] + Math.sin(oyaw) * 0.025 * S,
                op[1],
                op[2] + Math.cos(oyaw) * 0.025 * S
            ], oyaw, 0.14, 0.92);
            mountBerryAt(`strand_${cfg.id}_berry`, animGroup, sPts[8], 0.075 * S);
        }
    }

    const festoonPts = [];
    const festoonSteps = 10;
    const fStart = evalBoughPoint(0.14);
    const fEnd = evalBoughPoint(0.62);
    for (let i = 0; i <= festoonSteps; i++) {
        const t = i / festoonSteps;
        const x = fStart[0] + (fEnd[0] - fStart[0]) * t;
        const sag = Math.sin(t * Math.PI) * 0.42 * S;
        const y = fStart[1] + (fEnd[1] - fStart[1]) * t - sag;
        const z = fStart[2] + (fEnd[2] - fStart[2]) * t + Math.sin(t * Math.PI) * 0.16 * S;
        festoonPts.push([x, y, z]);
    }
    const festoonGeo = makeTaperedTube(festoonPts, L.rVineSub * 0.85, lodSeg(16, 10), lodSeg(7, 6), { capEnds: true });
    const festoonMesh = markNamedPart(makeMesh('vine_festoon_drape', festoonGeo, matVineMain));
    animGroup.add(festoonMesh);

    const tendrilAnchors = [
        { pt: festoonPts[5], dirX: -0.05 * S, dirZ: 0.08 * S, len: 0.28 * S },
        { pt: evalBoughPoint(0.88), dirX: 0.09 * S, dirZ: 0.04 * S, len: 0.34 * S },
        { pt: evalBoughPoint(0.10), dirX: -0.08 * S, dirZ: -0.05 * S, len: 0.30 * S }
    ];
    for (let ti = 0; ti < tendrilAnchors.length; ti++) {
        const ta = tendrilAnchors[ti];
        const tPts = [];
        const tRad = [];
        for (let k = 0; k <= 10; k++) {
            const u = k / 10;
            const ang = u * Math.PI * 3.4;
            const coilR = (0.022 + 0.028 * u) * S;
            tPts.push([
                ta.pt[0] + ta.dirX * u + Math.cos(ang) * coilR,
                ta.pt[1] + 0.02 * S - u * ta.len,
                ta.pt[2] + ta.dirZ * u + Math.sin(ang) * coilR
            ]);
            tRad.push(L.rTendril * (1.15 - 0.65 * u));
        }
        const tGeo = makeTaperedTube(tPts, tRad, 14, 6, { capEnds: true });
        const tMesh = makeMesh(`vine_tendril_${ti + 1}`, tGeo, matLeafYoung);
        animGroup.add(tMesh);
    }

    if (hasOrchidBlooms) {
        const boughOrchidPt = evalBoughPoint(0.42);
        mountOrchidAt('bough_crown_orchid', animGroup, [
            boughOrchidPt[0], boughOrchidPt[1] + L.rBough * 0.96, boughOrchidPt[2] + 0.08 * S
        ], 0.15, -0.35, 1.15);
    }

    leafGeoMain.dispose();
    leafGeoSmall.dispose();
    petalGeo.dispose();
    stamenGeo.dispose();
    berryGeo.dispose();

    const topCenter = evalBoughPoint(0.50);
    const leftSnap = evalBoughPoint(0.0);
    const rightSnap = evalBoughPoint(1.0);
    addSocket('roof_mount', animGroup, [topCenter[0], topCenter[1] + L.rBough * 1.1, topCenter[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0.25 * S, 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [leftSnap[0], leftSnap[1], leftSnap[2]], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [rightSnap[0], rightSnap[1], rightSnap[2]], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider([boughMesh, leftKnot, twigStub], { name: 'col_vine_bough', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(animGroup, { name: 'col_vine_curtain', type: 'box', parentNode: animGroup, layer: 'foliage' });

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