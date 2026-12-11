// Asset: bull | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature
// Stylized vinyl charging bull with sweeping horns, dewlap folds, tufted tail, and tiered harness.

export const meta = {
    id: 'bull',
    name: 'Charging Bull',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['bull', 'ox', 'livestock', 'bovine', 'quadruped', 'animal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_toro', options: ['obsidian_toro', 'highland_rust', 'ivory_brahman'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.44, min: 1.28, max: 1.62, step: 0.06 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        harnessTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Toro', values: { colorway: 'obsidian_toro', accentColor: '', bodyLength: 1.44, hornScale: 1.0, harnessTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Yearling', values: { colorway: 'highland_rust', accentColor: '', bodyLength: 1.28, hornScale: 0.65, harnessTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'War Festival Bull', values: { colorway: 'obsidian_toro', accentColor: '#FF9E2C', bodyLength: 1.62, hornScale: 1.45, harnessTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Ember Toro', values: { colorway: 'obsidian_toro', accentColor: '#FF3B6B', bodyLength: 1.46, hornScale: 1.15, harnessTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ceremonial Brahman', values: { colorway: 'ivory_brahman', accentColor: '#00E5FF', bodyLength: 1.50, hornScale: 1.25, harnessTier: 2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wooden_pasture_fence', 'hay_bale_stack', 'farm_water_trough', 'rancher_vinyl_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        evalCreatureHeadPoint, blendSeamNormals,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_toro', 'highland_rust', 'ivory_brahman'], 'obsidian_toro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.28, 1.62, 1.44);
    const hornScale = clamp(options.hornScale, 0.65, 1.45, 1.0);
    const harnessTier = clampInt(options.harnessTier, 0, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, harnessTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_toro: {
            coat: '#2B2D34', belly: '#474A54', mane: '#1B1D22', muzzle: '#4A3A3A',
            horn: '#E8DEC8', hornTip: '#2A2520', hoof: '#23201E',
            leather: '#6B3E26', cloth: '#C93B4B', brass: '#D4A24C',
            iris: '#D97B29', core: '#FF9E2C'
        },
        highland_rust: {
            coat: '#8E4A28', belly: '#B87B50', mane: '#5C2C16', muzzle: '#593E36',
            horn: '#EFE5D1', hornTip: '#3B2E26', hoof: '#2C2520',
            leather: '#4E311E', cloth: '#3B8C5A', brass: '#D4A24C',
            iris: '#6E3B1A', core: '#FF9E2C'
        },
        ivory_brahman: {
            coat: '#DDD6C8', belly: '#EFEAE0', mane: '#8C8478', muzzle: '#5A4A48',
            horn: '#D4C6AA', hornTip: '#3A322A', hoof: '#332E2B',
            leather: '#6E4726', cloth: '#2F6FD6', brass: '#E2B454',
            iris: '#4E3828', core: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_toro;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.35 * S,
        chestRy: 0.40 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        neckH: 0.25 * S,
        neckFwd: 0.25 * S,
        headLen: 0.46 * S,
        craniumW: 0.27 * S,
        craniumH: 0.25 * S,
        snoutW: 0.185 * S,
        snoutH: 0.165 * S,
        hornScale,
        harnessTier
    });

    const matCoat = makeMat('mat_bull_coat', 'organic_skin', { color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_bull_belly', 'primary_surface', { color: pal.belly, roughness: 0.66, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matMane = makeMat('mat_bull_mane', 'cloth_accent', { color: pal.mane, roughness: 0.84, metalness: 0.01 });
    const matMuzzle = makeMat('mat_bull_muzzle', 'organic_skin', { color: pal.muzzle, roughness: 0.36, metalness: 0.04 });
    const matHorn = makeMat('mat_bull_horn', 'stone_mineral', { color: pal.horn, roughness: 0.42, metalness: 0.04, microKind: 'horn_bone' });
    const matHornTip = makeMat('mat_bull_horn_tip', 'secondary_trim', { color: pal.hornTip, roughness: 0.38, metalness: 0.05 });
    const matHoof = makeMat('mat_bull_hoof', 'secondary_trim', { color: pal.hoof, roughness: 0.38, metalness: 0.06 });
    const matLeather = makeMat('mat_bull_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_bull_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_bull_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCore = makeMat('mat_bull_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.15,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_bull_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#3B2418';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF2CC';
        ctx.lineWidth = w * 0.07;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.04, r * 0.44, Math.PI * 0.12, Math.PI * 0.88);
        ctx.stroke();
        ctx.fillStyle = '#E6B84C';
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.14, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_toro;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_bull_coat) matByName.mat_bull_coat.color.set(p.coat);
        if (matByName.mat_bull_belly) matByName.mat_bull_belly.color.set(p.belly);
        if (matByName.mat_bull_mane) matByName.mat_bull_mane.color.set(p.mane);
        if (matByName.mat_bull_muzzle) matByName.mat_bull_muzzle.color.set(p.muzzle);
        if (matByName.mat_bull_horn) matByName.mat_bull_horn.color.set(p.horn);
        if (matByName.mat_bull_horn_tip) matByName.mat_bull_horn_tip.color.set(p.hornTip);
        if (matByName.mat_bull_hoof) matByName.mat_bull_hoof.color.set(p.hoof);
        if (matByName.mat_bull_leather) matByName.mat_bull_leather.color.set(p.leather);
        if (matByName.mat_bull_cloth) matByName.mat_bull_cloth.color.set(p.cloth);
        if (matByName.mat_bull_brass) matByName.mat_bull_brass.color.set(p.brass);
        if (matByName.mat_bull_core) {
            matByName.mat_bull_core.color.set(cHex);
            setDayEmissive(matByName.mat_bull_core, cHex, 0.15);
            setNightEmissive(matByName.mat_bull_core, cHex, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.88, 0.03 * S, {
        dorsalRidge: 0.06, sternalKeel: 0.16, bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.22, ribFluting: 0.08, flankTuck: 0.14, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('bull_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const humpZ = L.halfL * 0.44;
    const sHump = torsoSpec.evalAtZ(humpZ);
    const humpGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 0.96, scaleY: 0.78, scaleZ: 1.32, seed: 11 });
    const humpMesh = markNamedPart(makeMesh('bull_shoulder_hump', humpGeo, matCoat));
    humpMesh.position.set(0, sHump.topY - 0.08 * S, humpZ);
    bodyPivot.add(humpMesh);
    blendSeamNormals(humpMesh, null, torsoMesh, null, 0.08 * S);

    const bellyLen = L.halfL * 1.05;
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.18, bellyLen, 0.018 * S, 1.35, 0.18, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('bull_ventral_belly', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.018 * S, -0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pecGeo = makeSmoothBlob(0.15 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.82, scaleY: 1.10, scaleZ: 1.15, seed: 21 + sgn });
        const pecMesh = makeMesh(`bull_pectoral_${side}`, pecGeo, matCoat);
        pecMesh.position.set(sgn * (sFront.rx * 0.58), sFront.cy - 0.04 * S, L.frontZ + 0.12 * S);
        bodyPivot.add(pecMesh);
        blendSeamNormals(pecMesh, null, torsoMesh, null, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.17 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.78, scaleY: 1.16, scaleZ: 1.18, seed: 31 + sgn });
        const haunchMesh = makeMesh(`bull_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.62), sRear.cy + 0.02 * S, L.rearZ - 0.04 * S);
        bodyPivot.add(haunchMesh);
        blendSeamNormals(haunchMesh, null, torsoMesh, null, 0.06 * S);
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.032 * S,
        browRidge: 0.034 * S,
        cheekboneFlare: 0.025 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'bull_neck',
        zNeck: L.halfL * 0.79,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.22 * S, rMid: 0.19 * S, rTip: 0.15 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH,
        boneCount: 3
    });

    for (let i = 0; i < 3; i++) {
        const u = 0.20 + i * 0.26;
        const info = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.012 * S);
        const flapGeo = makeSmoothBlob(0.085 * S * (1.15 - i * 0.16), { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.52, scaleY: 1.38, scaleZ: 1.10, seed: 41 + i });
        const flap = makeMesh(`bull_dewlap_${i + 1}`, flapGeo, matBelly);
        flap.position.set(...info.localPos);
        flap.rotation.set(info.rotX, 0, 0);
        info.bone.add(flap);
    }

    for (let i = 0; i < 2; i++) {
        const u = 0.26 + i * 0.30;
        const crestInfo = neckRes.evalNeckAt(u, 0.014 * S);
        const tuftGeo = makeSmoothBlob(0.072 * S * (1.12 - i * 0.14), { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.35, seed: 51 + i });
        const tuft = makeMesh(`bull_neck_tuft_${i + 1}`, tuftGeo, matMane);
        tuft.position.set(...crestInfo.localPos);
        tuft.rotation.z = (rand() - 0.5) * 0.08;
        crestInfo.bone.add(tuft);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-40, 40], z: [-18, 18] }
    }));
    const headPitchRad = 0.48;
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [headPitchRad, 0, 0], [0, 0, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('bull_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matMuzzle, horn: matHorn, nostril: matHoof
    }, {
        faceHost: headOffset, archetypeRole: 'equine_horse',
        pupilShape: 'horizontal', irisColor: pal.iris,
        browFierceness: 0.72, hasArticulatedJaw: false
    });

    const muzzlePt = evalCreatureHeadPoint(headSpec, 0.94, 0, 0.002 * S);
    const muzzleGeo = makeSmoothBlob(0.092 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.18, scaleY: 0.88, scaleZ: 0.72, seed: 61 });
    const muzzlePad = markNamedPart(makeMesh('bull_muzzle_pad', muzzleGeo, matMuzzle));
    muzzlePad.position.set(muzzlePt[0], muzzlePt[1] - 0.008 * S, muzzlePt[2] - 0.012 * S);
    headOffset.add(muzzlePad);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nostrilGeo = makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 6, scaleX: 0.75, scaleY: 1.15, scaleZ: 0.65 });
        const nostril = makeMesh(`bull_nostril_${side}`, nostrilGeo, matHoof);
        nostril.position.set(sgn * 0.056 * S, muzzlePt[1] + 0.006 * S, muzzlePt[2] + 0.036 * S);
        nostril.rotation.z = sgn * -0.25;
        headOffset.add(nostril);
    }

    const browPts = [
        [0, 0.010 * S, 0, 0.072 * S],
        [0.055 * S, 0.004 * S, -0.014 * S, 0.056 * S],
        [-0.052 * S, 0.006 * S, -0.010 * S, 0.058 * S]
    ];
    const pollAnchor = evalCreatureHeadPoint(headSpec, 0.20, 0, 0.008 * S);
    for (let i = 0; i < browPts.length; i++) {
        const [ox, oy, oz, rCurl] = browPts[i];
        const curlGeo = makeSmoothBlob(rCurl, { wSeg: 8, hSeg: 6, amp: 0.09, freq: 2.8, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 71 + i });
        const curl = makeMesh(`bull_forehead_curl_${i + 1}`, curlGeo, matMane);
        curl.position.set(pollAnchor[0] + ox, pollAnchor[1] + oy, pollAnchor[2] + oz);
        curl.rotation.y = (rand() - 0.5) * 0.25;
        headOffset.add(curl);
    }

    const rHornBase = 0.048 * S * Math.sqrt(L.hornScale);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.17, sgn * 56, -0.016 * S);
        const hs = L.hornScale * S;
        const hornPts = [
            [hRoot[0], hRoot[1], hRoot[2]],
            [hRoot[0] + sgn * 0.13 * hs, hRoot[1] + 0.04 * hs, hRoot[2] + 0.04 * hs],
            [hRoot[0] + sgn * 0.23 * hs, hRoot[1] + 0.11 * hs, hRoot[2] + 0.13 * hs],
            [hRoot[0] + sgn * 0.25 * hs, hRoot[1] + 0.20 * hs, hRoot[2] + 0.21 * hs]
        ];
        const hornGeo = makeTaperedTube(hornPts, [rHornBase, rHornBase * 0.76, rHornBase * 0.44, 0.010 * S], 12, 8, { capEnds: true });
        headOffset.add(markNamedPart(makeMesh(`bull_horn_${side}`, hornGeo, matHorn)));

        const tipPts = [
            [hRoot[0] + sgn * 0.215 * hs, hRoot[1] + 0.096 * hs, hRoot[2] + 0.115 * hs],
            [hRoot[0] + sgn * 0.252 * hs, hRoot[1] + 0.204 * hs, hRoot[2] + 0.214 * hs],
            [hRoot[0] + sgn * 0.242 * hs, hRoot[1] + 0.255 * hs, hRoot[2] + 0.248 * hs]
        ];
        const tipGeo = makeTaperedTube(tipPts, [rHornBase * 0.49, rHornBase * 0.22, 0.006 * S], 6, 8, { capEnds: true });
        headOffset.add(makeMesh(`bull_horn_tip_${side}`, tipGeo, matHornTip));

        const bossGeo = makeLatheProfile([[0, -0.02 * S], [rHornBase * 1.24, -0.015 * S], [rHornBase * 1.18, 0.022 * S], [0, 0.026 * S]], 10);
        const boss = makeMesh(`bull_horn_boss_${side}`, bossGeo, matMane);
        boss.position.set(hRoot[0] + sgn * 0.015 * S, hRoot[1] + 0.005 * S, hRoot[2]);
        boss.rotation.z = sgn * -Math.PI * 0.42;
        headOffset.add(boss);

        if ((side === 'l' && harnessTier >= 1) || (side === 'r' && harnessTier >= 3)) {
            const bandGeo = makeLatheProfile([[0, -0.018 * S], [rHornBase * 0.90, -0.018 * S], [rHornBase * 0.94, 0], [rHornBase * 0.86, 0.018 * S], [0, 0.018 * S]], 10);
            const band = makeMesh(`bull_horn_band_${side}`, bandGeo, matBrass);
            band.position.set(hRoot[0] + sgn * 0.11 * hs, hRoot[1] + 0.032 * hs, hRoot[2] + 0.032 * hs);
            band.rotation.z = sgn * -Math.PI * 0.38;
            band.rotation.y = sgn * -0.25;
            headOffset.add(band);
        }

        const earPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 84, -0.010 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_flick', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: sgn > 0 ? [-25, 20] : [-20, 25] }
        }));
        const earPts2D = [
            [0, -0.022 * S],
            [sgn * 0.075 * S, -0.036 * S],
            [sgn * 0.145 * S, -0.010 * S],
            [sgn * 0.132 * S, 0.028 * S],
            [sgn * 0.055 * S, 0.036 * S],
            [0, 0.022 * S]
        ];
        const earOuterGeo = makeBeveledExtrude(earPts2D, 0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S });
        const earOuter = makeMesh(`bull_ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.rotation.set(-headPitchRad * 0.65, sgn * -0.22, sgn * -0.18);
        earPivot.add(earOuter);

        const earInnerGeo = makeSmoothBlob(0.034 * S, { wSeg: 6, hSeg: 6, scaleX: 1.45, scaleY: 0.58, scaleZ: 0.35 });
        const earInner = makeMesh(`bull_ear_inner_${side}`, earInnerGeo, matMuzzle);
        earInner.position.set(sgn * 0.068 * S, -0.004 * S, 0.010 * S);
        earInner.rotation.set(-headPitchRad * 0.65, sgn * -0.22, sgn * -0.18);
        earPivot.add(earInner);
    }

    const deg = Math.PI / 180;
    const legSpecs = [['f', true, L.frontZ, sFront, 0.125 * S], ['r', false, L.rearZ, sRear, 0.132 * S]];
    for (const [prefix, isFront, zPos, sSlice, rTopLeg] of legSpecs) {
        const restX = isFront ? 10 : -18;
        const lowerX = isFront ? -14 : 36;
        const ankleX = isFront ? -4 : -18;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const originY = sSlice.cy - sSlice.ry * 0.24;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: rTopLeg, rJoint: 0.076 * S, rEnd: 0.058 * S, chubbyFlare: 0.18,
                profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sSlice.rx * 0.68), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHoof }, { scale: S * 1.06 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            const dewclawGeo = makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 6, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.10 });
            const dewclaw = makeMesh(`bull_dewclaw_${prefix}${side}`, dewclawGeo, matHoof);
            dewclaw.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.055 * S, leg.footLocalPos[2] - 0.045 * S);
            leg.ankleBone.add(dewclaw);
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'bull_tail',
        points: [[0, 0, 0], [0, -0.20 * S, -0.14 * S], [0, -0.46 * S, -0.12 * S]],
        radii: [0.036 * S, 0.024 * S, 0.016 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuftGeo = makeLatheProfile([
        [0, 0.02 * S], [0.024 * S, 0], [0.052 * S, -0.06 * S], [0.044 * S, -0.12 * S], [0.016 * S, -0.17 * S], [0, -0.19 * S]
    ], 10);
    const tailTuft = markNamedPart(makeMesh('bull_tail_tuft', tailTuftGeo, matMane));
    tailRes.tipBone.add(tailTuft);

    if (harnessTier >= 1) {
        const ringAnchor = [muzzlePt[0], muzzlePt[1] - 0.038 * S, muzzlePt[2] + 0.044 * S];
        const noseRingPivot = markNamedPart(makeBonePivot('nose_ring_pivot', headOffset, ringAnchor, {
            role: 'nose_ring_swing', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-35, 45], z: [-25, 25] }
        }));
        const rRing = 0.044 * S;
        const ringPts = [];
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ringPts.push([Math.cos(ang) * rRing, -rRing + Math.sin(ang) * rRing, 0]);
        }
        const noseRingMesh = markNamedPart(makeMesh('bull_nose_ring', makeTaperedTube(ringPts, 0.010 * S, 16, 8, { closed: true }), matBrass));
        noseRingPivot.add(noseRingMesh);

        const collarPts = [];
        const neckCollarInfo = neckRes.evalNeckSurfaceAt(0.35, Math.PI, 0.008 * S);
        const rCollarX = 0.215 * S, rCollarY = 0.245 * S;
        for (let i = 0; i < 14; i++) {
            const ang = (i / 14) * Math.PI * 2;
            collarPts.push([Math.cos(ang) * rCollarX, Math.sin(ang) * rCollarY, 0]);
        }
        const collarMesh = markNamedPart(makeMesh('bull_neck_collar', makeTaperedTube(collarPts, 0.022 * S, 18, 8, { closed: true, profile: 'strap', aspect: 1.4 }), matLeather));
        collarMesh.position.set(0, 0.03 * S, 0.02 * S);
        collarMesh.rotation.x = 0.35;
        neckRes.bones[0].add(collarMesh);

        const bellPivot = markNamedPart(makeBonePivot('bell_pivot', neckCollarInfo.bone, [0, neckCollarInfo.localPos[1] - 0.04 * S, neckCollarInfo.localPos[2] + 0.03 * S], {
            role: 'bell_swing', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-30, 30], z: [-30, 30] }
        }));
        const bellLoop = makeMesh('bull_bell_loop', makeRoundedBox(0.032 * S, 0.034 * S, 0.024 * S, 0.008 * S, 1, 2.4), matBrass);
        bellPivot.add(bellLoop);
        const bellGeo = makeLatheProfile([
            [0, 0], [0.028 * S, -0.004 * S], [0.042 * S, -0.036 * S], [0.056 * S, -0.092 * S], [0.062 * S, -0.108 * S], [0, -0.108 * S]
        ], 10);
        const bellMesh = markNamedPart(makeMesh('bull_cowbell', bellGeo, matBrass));
        bellMesh.position.set(0, -0.012 * S, 0);
        bellPivot.add(bellMesh);

        const bellGem = makeMesh('bull_bell_rune_core', makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.007 * S, 1, 2.4), matCore);
        bellGem.position.set(0, -0.062 * S, 0.048 * S);
        bellPivot.add(bellGem);
    }

    if (harnessTier >= 2) {
        const blanketMesh = markNamedPart(makeMesh(
            'bull_back_blanket',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.25 * S, L.saddleZ + 0.25 * S, { thickness: 0.020 * S, clearance: 0.008 * S, spanAngleDeg: 112 }),
            matCloth
        ));
        bodyPivot.add(blanketMesh);

        const girthPts = [];
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.04 * S, ang, 0.024 * S));
        }
        bodyPivot.add(makeMesh('bull_girth_strap', makeTaperedTube(girthPts, 0.018 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.5 }), matLeather));

        const satchelFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.08 * S, Math.PI * 0.48, 0.036 * S);
        const satchelMesh = markNamedPart(makeMesh('bull_flank_satchel_l', makeRoundedBox(0.068 * S, 0.145 * S, 0.175 * S, 0.018 * S, 2, 2.4), matLeather));
        satchelMesh.position.set(...satchelFrame.pos);
        satchelMesh.rotation.set(...satchelFrame.rotLongitudinal);
        bodyPivot.add(satchelMesh);

        const buckleFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.08 * S, Math.PI * 0.48, 0.072 * S);
        const medallionGeo = makeLatheProfile([[0, -0.008 * S], [0.052 * S, -0.008 * S], [0.052 * S, 0.008 * S], [0, 0.008 * S]], 16);
        const medallion = makeMesh('bull_crest_medallion_l', medallionGeo, matBrass);
        medallion.position.set(...buckleFrame.pos);
        medallion.rotation.set(0, 0, -Math.PI * 0.5);
        bodyPivot.add(medallion);
        mountSurfaceDecal('bull_crest_decal_l', medallion, matMedallionDecal, [0.092 * S, 0.092 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    if (harnessTier >= 3) {
        const chamfronMesh = markNamedPart(makeMesh(
            'bull_brass_chamfron',
            makeConformedHeadArmor(headSpec, { tStart: 0.22, tEnd: 0.72, clearance: 0.012 * S, thickness: 0.014 * S, spanAngleDeg: 70, crestHeight: 0.016 * S }),
            matBrass
        ));
        headOffset.add(chamfronMesh);

        const browRunePt = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.048 * S);
        const browRune = makeMesh('bull_brow_rune', makeRoundedBox(0.044 * S, 0.044 * S, 0.024 * S, 0.010 * S, 1, 2.4), matCore);
        browRune.position.set(...browRunePt);
        headOffset.add(browRune);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.03 * S, sgn * Math.PI * 0.44, 0.020 * S);
            const pauldronGeo = makeCurvedPatch(0.22 * S, 0.24 * S, 0.018 * S, 1.8, 0.9, { segX: 6, segY: 4, oval: 0.9 });
            const pauldron = makeMesh(`bull_shoulder_plate_${side}`, pauldronGeo, matBrass);
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(0, sgn * Math.PI * 0.5, 0);
            bodyPivot.add(pauldron);
        }

        buildSaddleBedroll('bull_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.24 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.032 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.14 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.05 * S, L.headLen * 0.86], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_bull_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_bull_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            frontLegLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            rearLegLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}