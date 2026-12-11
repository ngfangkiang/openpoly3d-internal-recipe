// Asset: chili_pepper | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'chili_pepper',
    name: 'Chili Pepper',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['chili', 'pepper', 'food', 'spice', 'produce', 'kitchen', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'crimson_cayenne', options: ['crimson_cayenne', 'golden_habanero', 'emerald_jalapeno', 'obsidian_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podCurve: { type: 'number', group: 'proportion', default: 0.65, min: 0.25, max: 1.0, step: 0.15 },
        hasCluster: { type: 'boolean', group: 'structure', default: true },
        hasServingBoard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fiery Red Chili', values: { variety: 'crimson_cayenne', accentColor: '', podCurve: 0.65, hasCluster: true, hasServingBoard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Petite Chili', values: { variety: 'emerald_jalapeno', accentColor: '', podCurve: 0.30, hasCluster: false, hasServingBoard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Harvest Platter', values: { variety: 'golden_habanero', accentColor: '', podCurve: 0.95, hasCluster: true, hasServingBoard: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Ember Ghost Chili', values: { variety: 'obsidian_ghost', accentColor: '#FF5A1F', podCurve: 0.80, hasCluster: true, hasServingBoard: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twine-Tied Chili Duo', values: { variety: 'crimson_cayenne', accentColor: '#E83B28', podCurve: 0.50, hasCluster: true, hasServingBoard: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['garlic_bulb', 'wooden_mortar_pestle', 'spicy_ramen_bowl', 'herb_spice_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['crimson_cayenne', 'golden_habanero', 'emerald_jalapeno', 'obsidian_ghost'], 'crimson_cayenne');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podCurve = clamp(options.podCurve, 0.25, 1.0, 0.65);
    const hasCluster = options.hasCluster !== undefined ? Boolean(options.hasCluster) : true;
    const hasServingBoard = options.hasServingBoard !== undefined ? Boolean(options.hasServingBoard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, podCurve, hasCluster, hasServingBoard, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson_cayenne: { pod: '#D92626', subPod: '#E84424', calyx: '#3B8C4A', stem: '#4B6E36', ember: '#FF6B1A', board: '#9C6B3F', seed: '#E6C27A' },
        golden_habanero: { pod: '#F29F18', subPod: '#E66C14', calyx: '#469648', stem: '#547338', ember: '#FFD038', board: '#8B5E36', seed: '#F2D89B' },
        emerald_jalapeno: { pod: '#2F8F46', subPod: '#46A84C', calyx: '#2B6E3A', stem: '#4E6B3A', ember: '#7CFF4F', board: '#A6784B', seed: '#E8D292' },
        obsidian_ghost: { pod: '#4A1B24', subPod: '#78222B', calyx: '#2D593A', stem: '#3B4D32', ember: '#FF451C', board: '#5E4230', seed: '#D9A762' }
    };
    const pal = PALETTES[variety] || PALETTES.crimson_cayenne;
    const podHex = resolveHex(accentColor, pal.pod);
    const emberHex = resolveHex(accentColor, pal.ember);

    const boardH = hasServingBoard ? 0.028 * S : 0;
    const L = strictLayout({
        S,
        podCurve,
        boardW: 0.42 * S,
        boardH,
        boardD: 0.30 * S,
        handleL: 0.095 * S,
        handleW: 0.092 * S,
        baseY: hasServingBoard ? boardH - 0.004 * S : 0,
        rPodMax: 0.062 * S,
        podSpanX: 0.32 * S,
        rSubMax: 0.043 * S,
        subSpanX: 0.23 * S,
        centerY: (hasServingBoard ? boardH : 0) + 0.075 * S
    });

    const matPod = makeMat('mat_chili_skin', 'organic_skin', {
        color: podHex, roughness: 0.22, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.14, hdrClearcoat: 0.88,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matSubPod = makeMat('mat_chili_sub_skin', 'organic_skin', {
        color: pal.subPod, roughness: 0.24, metalness: 0.04,
        clearcoat: 0.58, clearcoatRoughness: 0.16, hdrClearcoat: 0.82,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matCalyx = makeMat('mat_chili_calyx', 'cloth_accent', {
        color: pal.calyx, roughness: 0.64, metalness: 0.02, aoMode: 'warm'
    });
    const matStem = makeMat('mat_chili_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.84, metalness: 0.0, microKind: 'bark'
    });
    const matTwine = makeMat('mat_hemp_twine', 'cloth_accent', {
        color: '#C7A67B', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matBoard = makeMat('mat_serving_board', 'wood_natural', {
        color: pal.board, roughness: 0.74, metalness: 0.02, microKind: 'wood',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matHardware = makeMat('mat_board_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSeed = makeMat('mat_chili_seed', 'secondary_trim', {
        color: pal.seed, roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });
    const matDew = makeMat('mat_chili_dew', 'glass_clear', {
        color: '#E8FAFF', roughness: 0.08, metalness: 0.08,
        transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
    });
    const matEmber = makeMat('mat_chili_ember', 'emissive_core', {
        color: emberHex, roughness: 0.20, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matStampDecal = makeCanvasDecal('mat_scoville_stamp', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = 'rgba(78, 46, 24, 0.16)';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#4A2B16';
        ctx.lineWidth = w * 0.042;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.90, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.74, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3E2210';
        ctx.font = `900 ${Math.round(w * 0.20)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HOT', cx, cy - h * 0.07, w * 0.62);
        ctx.font = `700 ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('100K SHU', cx, cy + h * 0.15, w * 0.66);
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.crimson_cayenne;
        const nextPod = rHex(applied.accentColor, p.pod);
        const nextEmber = rHex(applied.accentColor, p.ember);
        if (matByName.mat_chili_skin) matByName.mat_chili_skin.color.set(nextPod);
        if (matByName.mat_chili_sub_skin) matByName.mat_chili_sub_skin.color.set(p.subPod);
        if (matByName.mat_chili_calyx) matByName.mat_chili_calyx.color.set(p.calyx);
        if (matByName.mat_chili_stem) matByName.mat_chili_stem.color.set(p.stem);
        if (matByName.mat_serving_board) matByName.mat_serving_board.color.set(p.board);
        if (matByName.mat_chili_seed) matByName.mat_chili_seed.color.set(p.seed);
        if (matByName.mat_chili_ember) {
            matByName.mat_chili_ember.color.set(nextEmber);
            setDayEmissive(matByName.mat_chili_ember, nextEmber, 0.16);
            setNightEmissive(matByName.mat_chili_ember, nextEmber, 1.35);
        }
    });

    const evalPodRadius = (t, rMax) => {
        if (t <= 0.0) return rMax * 0.14;
        if (t < 0.12) return rMax * (0.14 + 0.78 * Math.sin((t / 0.12) * Math.PI * 0.5));
        if (t < 0.32) return rMax * (0.92 + 0.08 * Math.sin(((t - 0.12) / 0.20) * Math.PI * 0.5));
        const u = (t - 0.32) / 0.68;
        return Math.max(rMax * 0.055, rMax * Math.pow(1 - u, 1.28));
    };

    const evalHeroCenter = (t) => {
        const rHere = evalPodRadius(t, L.rPodMax);
        const x = -0.145 * S + t * L.podSpanX - 0.032 * S * podCurve * Math.pow(t, 2.2);
        const z = 0.024 * S + Math.sin(t * Math.PI) * (0.044 + 0.026 * podCurve) * S - 0.022 * S * podCurve * Math.pow(t, 1.8);
        const bellyFloorY = L.baseY + rHere;
        const shoulderLift = Math.pow(Math.max(0, 1 - t / 0.35), 1.8) * 0.024 * S;
        const tipLift = Math.pow(Math.max(0, (t - 0.38) / 0.62), 1.75) * (0.072 + 0.068 * podCurve) * S;
        const y = bellyFloorY + shoulderLift + tipLift;
        return [x, y, z];
    };

    const heroPts = [];
    const heroRadii = [];
    const nSeg = 14;
    for (let i = 0; i <= nSeg; i++) {
        const t = i / nSeg;
        heroPts.push(evalHeroCenter(t));
        heroRadii.push(evalPodRadius(t, L.rPodMax));
    }

    const heroPodGeo = makeTaperedTube(heroPts, heroRadii, 22, 16, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('chili_hero_pod', heroPodGeo, matPod)));
    heroPodGeo.dispose();

    const p0 = new THREE.Vector3(...evalHeroCenter(0.02));
    const p1 = new THREE.Vector3(...evalHeroCenter(0.10));
    const podDir = new THREE.Vector3().subVectors(p1, p0).normalize();
    const outDir = podDir.clone().negate();
    const worldUp = new THREE.Vector3(0, 1, 0);
    const sideDir = new THREE.Vector3().crossVectors(worldUp, outDir).normalize();
    const upDir = new THREE.Vector3().crossVectors(outDir, sideDir).normalize();

    const shoulderCenter = new THREE.Vector3(...evalHeroCenter(0.11));
    const rShoulder = evalPodRadius(0.11, L.rPodMax);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + 0.35;
        const radialVec = sideDir.clone().multiplyScalar(Math.cos(ang)).addScaledVector(upDir, Math.sin(ang));
        const lobeGeo = makeSmoothBlob(rShoulder * 0.56, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.12, seed: 11 + i });
        const lobe = makeMesh(`chili_shoulder_lobe_${i + 1}`, lobeGeo, matPod);
        const lobePos = shoulderCenter.clone().addScaledVector(radialVec, rShoulder * 0.44).addScaledVector(podDir, 0.008 * S);
        lobe.position.copy(lobePos);
        animGroup.add(lobe);
        lobeGeo.dispose();
    }

    const calyxOrigin = new THREE.Vector3(...evalHeroCenter(0.035));
    const calyxQuat = new THREE.Quaternion().setFromUnitVectors(worldUp, outDir);
    const calyxBaseGeo = makeLatheProfile([
        [0, -0.012 * S], [rShoulder * 0.72, -0.008 * S], [rShoulder * 0.64, 0.012 * S],
        [rShoulder * 0.34, 0.026 * S], [0, 0.028 * S]
    ], 14);
    const calyxBase = markNamedPart(makeMesh('chili_calyx_base', calyxBaseGeo, matCalyx));
    calyxBase.position.copy(calyxOrigin);
    calyxBase.quaternion.copy(calyxQuat);
    animGroup.add(calyxBase);
    calyxBaseGeo.dispose();

    const sepalCount = 6;
    for (let i = 0; i < sepalCount; i++) {
        const ang = (i / sepalCount) * Math.PI * 2 + (rand() - 0.5) * 0.14;
        const rVec = sideDir.clone().multiplyScalar(Math.cos(ang)).addScaledVector(upDir, Math.sin(ang));
        const sA = calyxOrigin.clone().addScaledVector(outDir, 0.010 * S).addScaledVector(rVec, rShoulder * 0.24);
        const sB = calyxOrigin.clone().addScaledVector(podDir, 0.016 * S).addScaledVector(rVec, rShoulder * 0.88);
        const sC = calyxOrigin.clone().addScaledVector(podDir, 0.044 * S).addScaledVector(rVec, rShoulder * 1.04);
        const sD = calyxOrigin.clone().addScaledVector(podDir, 0.064 * S).addScaledVector(rVec, rShoulder * 0.94);
        const sepalGeo = makeTaperedTube(
            [sA.toArray(), sB.toArray(), sC.toArray(), sD.toArray()],
            [0.011 * S, 0.013 * S, 0.009 * S, 0.0025 * S],
            8, 6, { profile: 'ribbon', aspect: 0.32, normalHint: rVec.toArray(), capEnds: true }
        );
        animGroup.add(makeMesh(`chili_calyx_sepal_${i + 1}`, sepalGeo, matCalyx));
        sepalGeo.dispose();
    }

    const stemPts = [
        calyxOrigin.clone().addScaledVector(podDir, 0.008 * S).toArray(),
        calyxOrigin.clone().addScaledVector(outDir, 0.024 * S).addScaledVector(worldUp, 0.012 * S).toArray(),
        calyxOrigin.clone().addScaledVector(outDir, 0.056 * S).addScaledVector(worldUp, 0.036 * S).addScaledVector(sideDir, 0.010 * S).toArray(),
        calyxOrigin.clone().addScaledVector(outDir, 0.078 * S).addScaledVector(worldUp, 0.068 * S).addScaledVector(sideDir, 0.018 * S).toArray()
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.014 * S, 0.0115 * S, 0.009 * S, 0.0105 * S], 12, 8, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('chili_stem_main', stemGeo, matStem)));
    stemGeo.dispose();

    const stemEndA = new THREE.Vector3(...stemPts[2]);
    const stemEndB = new THREE.Vector3(...stemPts[3]);
    const stemDir = new THREE.Vector3().subVectors(stemEndB, stemEndA).normalize();
    const stemTipGeo = makeLatheProfile([
        [0, -0.004 * S], [0.011 * S, -0.004 * S], [0.0135 * S, 0.006 * S], [0.009 * S, 0.011 * S], [0, 0.011 * S]
    ], 10);
    const stemTip = makeMesh('chili_stem_tip', stemTipGeo, matStem);
    stemTip.position.copy(stemEndB);
    stemTip.quaternion.setFromUnitVectors(worldUp, stemDir);
    animGroup.add(stemTip);
    stemTipGeo.dispose();

    const tipPtA = new THREE.Vector3(...evalHeroCenter(0.86));
    const tipPtB = new THREE.Vector3(...evalHeroCenter(1.0));
    const emberTipGeo = makeTaperedTube(
        [tipPtA.toArray(), evalHeroCenter(0.93), tipPtB.toArray()],
        [evalPodRadius(0.86, L.rPodMax) * 1.06, evalPodRadius(0.93, L.rPodMax) * 1.09, 0.0045 * S],
        8, 10, { profile: 'round', capEnds: true }
    );
    animGroup.add(markNamedPart(makeMesh('chili_ember_tip', emberTipGeo, matEmber, false)));
    emberTipGeo.dispose();

    const dewSpecs = [
        [0.24, 0.35, 0.0085],
        [0.42, 0.95, 0.0072],
        [0.58, -0.45, 0.0064],
        [0.32, -0.85, 0.0058]
    ];
    for (let i = 0; i < dewSpecs.length; i++) {
        const [uDew, angDew, rDewBase] = dewSpecs[i];
        const rDew = rDewBase * S;
        const cA = new THREE.Vector3(...evalHeroCenter(uDew));
        const cB = new THREE.Vector3(...evalHeroCenter(Math.min(1, uDew + 0.04)));
        const tLocal = new THREE.Vector3().subVectors(cB, cA).normalize();
        const sLocal = new THREE.Vector3().crossVectors(worldUp, tLocal).normalize();
        const uLocal = new THREE.Vector3().crossVectors(tLocal, sLocal).normalize();
        const nSurf = uLocal.clone().multiplyScalar(Math.cos(angDew)).addScaledVector(sLocal, Math.sin(angDew)).normalize();
        const rPodHere = evalPodRadius(uDew, L.rPodMax);
        const dewGeo = makeSmoothBlob(rDew, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.18, seed: 31 + i });
        const dew = makeMesh(`chili_dewdrop_${i + 1}`, dewGeo, matDew, false);
        dew.position.copy(cA).addScaledVector(nSurf, rPodHere - rDew * 0.18);
        dew.quaternion.setFromUnitVectors(worldUp, nSurf);
        animGroup.add(dew);
        dewGeo.dispose();
    }

    if (hasCluster) {
        const evalSubCenter = (t) => {
            const rHere = evalPodRadius(t, L.rSubMax);
            const x = -0.135 * S + t * L.subSpanX - 0.022 * S * podCurve * Math.pow(t, 2.0);
            const z = -0.068 * S - Math.sin(t * Math.PI) * 0.026 * S + 0.015 * S * t;
            const y = L.baseY + rHere + Math.pow(Math.max(0, 1 - t / 0.35), 1.7) * 0.018 * S
                + Math.pow(Math.max(0, (t - 0.40) / 0.60), 1.7) * (0.045 + 0.042 * podCurve) * S;
            return [x, y, z];
        };

        const subPts = [];
        const subRadii = [];
        for (let i = 0; i <= 12; i++) {
            const t = i / 12;
            subPts.push(evalSubCenter(t));
            subRadii.push(evalPodRadius(t, L.rSubMax));
        }
        const subPodGeo = makeTaperedTube(subPts, subRadii, 18, 14, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('chili_companion_pod', subPodGeo, matSubPod)));
        subPodGeo.dispose();

        const sp0 = new THREE.Vector3(...evalSubCenter(0.02));
        const sp1 = new THREE.Vector3(...evalSubCenter(0.11));
        const sPodDir = new THREE.Vector3().subVectors(sp1, sp0).normalize();
        const sOutDir = sPodDir.clone().negate();
        const sSide = new THREE.Vector3().crossVectors(worldUp, sOutDir).normalize();
        const sUp = new THREE.Vector3().crossVectors(sOutDir, sSide).normalize();
        const sCalyxOrigin = new THREE.Vector3(...evalSubCenter(0.04));
        const rSubShoulder = evalPodRadius(0.11, L.rSubMax);

        const sCalyxGeo = makeLatheProfile([
            [0, -0.009 * S], [rSubShoulder * 0.72, -0.006 * S], [rSubShoulder * 0.62, 0.009 * S],
            [rSubShoulder * 0.32, 0.020 * S], [0, 0.022 * S]
        ], 12);
        const sCalyx = makeMesh('chili_companion_calyx', sCalyxGeo, matCalyx);
        sCalyx.position.copy(sCalyxOrigin);
        sCalyx.quaternion.setFromUnitVectors(worldUp, sOutDir);
        animGroup.add(sCalyx);
        sCalyxGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2 + 0.2;
            const rVec = sSide.clone().multiplyScalar(Math.cos(ang)).addScaledVector(sUp, Math.sin(ang));
            const pA = sCalyxOrigin.clone().addScaledVector(sOutDir, 0.008 * S).addScaledVector(rVec, rSubShoulder * 0.25);
            const pB = sCalyxOrigin.clone().addScaledVector(sPodDir, 0.018 * S).addScaledVector(rVec, rSubShoulder * 0.94);
            const pC = sCalyxOrigin.clone().addScaledVector(sPodDir, 0.044 * S).addScaledVector(rVec, rSubShoulder * 0.92);
            const sSepGeo = makeTaperedTube(
                [pA.toArray(), pB.toArray(), pC.toArray()],
                [0.008 * S, 0.009 * S, 0.002 * S],
                6, 6, { profile: 'ribbon', aspect: 0.30, normalHint: rVec.toArray(), capEnds: true }
            );
            animGroup.add(makeMesh(`chili_companion_sepal_${i + 1}`, sSepGeo, matCalyx));
            sSepGeo.dispose();
        }

        const subStemPts = [
            sCalyxOrigin.clone().addScaledVector(sPodDir, 0.006 * S).toArray(),
            sCalyxOrigin.clone().addScaledVector(sOutDir, 0.020 * S).addScaledVector(worldUp, 0.015 * S).toArray(),
            calyxOrigin.clone().addScaledVector(outDir, 0.042 * S).addScaledVector(worldUp, 0.026 * S).addScaledVector(sideDir, -0.018 * S).toArray(),
            calyxOrigin.clone().addScaledVector(outDir, 0.068 * S).addScaledVector(worldUp, 0.056 * S).addScaledVector(sideDir, -0.024 * S).toArray()
        ];
        const subStemGeo = makeTaperedTube(subStemPts, [0.0105 * S, 0.0085 * S, 0.0075 * S, 0.008 * S], 10, 8, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh('chili_companion_stem', subStemGeo, matStem));
        subStemGeo.dispose();

        const knotCenter = new THREE.Vector3(...stemPts[2]).lerp(new THREE.Vector3(...subStemPts[2]), 0.5);
        const twinePts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 4;
            const rWrap = 0.022 * S;
            twinePts.push([
                knotCenter.x + Math.cos(a) * rWrap * 0.55,
                knotCenter.y + Math.sin(a) * rWrap * 0.72 + (i / 16 - 0.5) * 0.012 * S,
                knotCenter.z + Math.cos(a + 0.8) * rWrap * 1.15
            ]);
        }
        const twineGeo = makeTaperedTube(twinePts, 0.0048 * S, 18, 6, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('chili_hemp_twine', twineGeo, matTwine)));
        twineGeo.dispose();

        const knotGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.2, seed: 47 });
        const knotMesh = makeMesh('chili_twine_knot', knotGeo, matTwine);
        knotMesh.position.set(knotCenter.x - 0.010 * S, knotCenter.y + 0.012 * S, knotCenter.z + 0.012 * S);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        for (const [li, dirX, dirZ, liftY, lenLeaf] of [
            [1, -0.055, 0.048, 0.032, 0.085],
            [2, -0.048, -0.062, 0.024, 0.072]
        ]) {
            const lPts = [
                knotCenter.toArray(),
                [knotCenter.x + dirX * 0.45 * S, knotCenter.y + liftY * 0.85 * S, knotCenter.z + dirZ * 0.45 * S],
                [knotCenter.x + dirX * S, knotCenter.y + liftY * S, knotCenter.z + dirZ * S],
                [knotCenter.x + dirX * 1.38 * S, knotCenter.y + (liftY - 0.014) * S, knotCenter.z + dirZ * 1.38 * S]
            ];
            const leafGeo = makeTaperedTube(lPts, [0.004 * S, 0.018 * S, 0.015 * S, 0.002 * S], 10, 6, {
                profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0], capEnds: true
            });
            animGroup.add(makeMesh(`chili_sprig_leaf_${li}`, leafGeo, matCalyx));
            leafGeo.dispose();
        }
    }

    if (hasServingBoard) {
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, 2, 2.3));
        const boardMesh = markNamedPart(makeMesh('chili_serving_board', boardGeo, matBoard));
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleL, L.boardH * 0.78, L.handleW, 0.008 * S, 2, 2.4));
        const handleMesh = makeMesh('chili_board_handle', handleGeo, matBoard);
        handleMesh.position.set(-L.boardW * 0.5 - L.handleL * 0.36, L.boardH * 0.5, 0);
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.010 * S, 0], [0.019 * S, 0], [0.019 * S, L.boardH * 0.86], [0.010 * S, L.boardH * 0.86]
        ], 14));
        const grommetMesh = makeMesh('chili_handle_grommet', grommetGeo, matHardware);
        grommetMesh.position.set(-L.boardW * 0.5 - L.handleL * 0.54, L.boardH * 0.07, 0);
        animGroup.add(grommetMesh);
        grommetGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (const [ri, rx, rz] of [
            [1, -L.boardW * 0.44, L.boardD * 0.40],
            [2, -L.boardW * 0.44, -L.boardD * 0.40]
        ]) {
            const riv = makeMesh(`chili_board_rivet_${ri}`, rivetGeo, matHardware);
            riv.position.set(rx, L.boardH + 0.001 * S, rz);
            riv.scale.set(1, 0.55, 1);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        mountSurfaceDecal('chili_scoville_decal', boardMesh, matStampDecal, [0.082 * S, 0.082 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0.145 * S, -0.092 * S], conformToSurface: 'auto'
        });

        const seedPositions = [
            [0.065, 0.105, 0.4],
            [0.095, 0.118, 1.3],
            [0.042, 0.122, -0.7],
            [0.145, -0.078, 0.9],
            [0.168, -0.056, -1.1]
        ];
        for (let i = 0; i < seedPositions.length; i++) {
            const [sx, sz, sRot] = seedPositions[i];
            const seedGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.25, scaleY: 0.42, scaleZ: 0.92, seed: 61 + i });
            const seedMesh = makeMesh(`chili_spice_seed_${i + 1}`, seedGeo, matSeed);
            seedMesh.position.set(sx * S, L.boardH + 0.0022 * S, sz * S);
            seedMesh.rotation.y = sRot;
            animGroup.add(seedMesh);
            seedGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chili_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}