// Asset: cerberus | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Three-headed mythological guardian hound with triple skinned necks, articulated snarling jaws,
// forged iron collars, asymmetric broken chain, and tiered underworld barding.

export const meta = {
    id: 'cerberus',
    name: 'Cerberus Hellhound',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_guardian', 'equippable_sockets', 'rideable_mount'],
    sceneTags: ['cerberus', 'hellhound', 'mythology', 'underworld', 'three_headed', 'quadruped', 'beast'],
    region: ['greco_roman'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_hellhound', options: ['obsidian_hellhound', 'ashen_phantom', 'crimson_tartarus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.34, min: 1.18, max: 1.52, step: 0.04 },
        hornOrCrestScale: { type: 'number', group: 'structure', default: 1.0, min: 0.0, max: 1.4, step: 0.2 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tartarus Guardian', values: { colorway: 'obsidian_hellhound', accentColor: '', bodyLength: 1.34, hornOrCrestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Feral Underhound', values: { colorway: 'obsidian_hellhound', accentColor: '', bodyLength: 1.18, hornOrCrestScale: 0.0, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Hades Juggernaut', values: { colorway: 'crimson_tartarus', accentColor: '', bodyLength: 1.50, hornOrCrestScale: 1.4, armorTier: 3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Hellfire Sentinel', values: { colorway: 'obsidian_hellhound', accentColor: '#FF5500', bodyLength: 1.38, hornOrCrestScale: 1.2, armorTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ashen Stalker', values: { colorway: 'ashen_phantom', accentColor: '#00E5FF', bodyLength: 1.42, hornOrCrestScale: 0.8, armorTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['underworld_gate_arch', 'hades_bident_staff', 'tartarus_brazier_stand', 'olympian_bronze_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        makeSkinnedLimb, makeSkinnedTube, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_hellhound', 'ashen_phantom', 'crimson_tartarus'], 'obsidian_hellhound');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.52, 1.34);
    const hornOrCrestScale = clamp(options.hornOrCrestScale, 0.0, 1.4, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornOrCrestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_hellhound: {
            coat: '#262933', belly: '#484B59', ruff: '#1A1C24',
            iron: '#3A414A', bronze: '#C78E44', leather: '#4B2E20',
            bone: '#DDD2BC', gum: '#5A2229', ember: '#FF6A1A'
        },
        ashen_phantom: {
            coat: '#565E6E', belly: '#8D96A6', ruff: '#363C48',
            iron: '#454F5E', bronze: '#9FB0C4', leather: '#3C363B',
            bone: '#E6E1D6', gum: '#4E2A38', ember: '#00E5FF'
        },
        crimson_tartarus: {
            coat: '#4A1E24', belly: '#753B38', ruff: '#2B1115',
            iron: '#33363E', bronze: '#D4A24C', leather: '#3D2218',
            bone: '#E2D4B7', gum: '#5C1B22', ember: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_hellhound;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.32 * S,
        hipY: 0.72 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.01 * S,
        headLen: 0.38 * S,
        craniumW: 0.195 * S,
        craniumH: 0.185 * S,
        snoutW: 0.105 * S,
        snoutH: 0.098 * S,
        neckH: 0.38 * S,
        neckFwd: 0.28 * S,
        hornScale: hornOrCrestScale
    });

    const matCoat = makeMat('mat_cerberus_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_cerberus_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matRuff = makeMat('mat_cerberus_ruff', 'cloth_accent', {
        color: pal.ruff, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_cerberus_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBronze = makeMat('mat_cerberus_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_cerberus_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBone = makeMat('mat_cerberus_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.52, metalness: 0.03, microKind: 'horn_bone'
    });
    const matGum = makeMat('mat_cerberus_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.42, metalness: 0.02
    });
    const matEmber = makeMat('mat_cerberus_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.12,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_cerberus_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252932';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = emberHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.5, h * 0.80);
        ctx.moveTo(w * 0.30, h * 0.34);
        ctx.lineTo(w * 0.5, h * 0.54);
        ctx.lineTo(w * 0.70, h * 0.34);
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.24, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.15,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_hellhound;
        const em = rHex(applied.accentColor, p.ember);
        if (matByName.mat_cerberus_coat) matByName.mat_cerberus_coat.color.set(p.coat);
        if (matByName.mat_cerberus_belly) matByName.mat_cerberus_belly.color.set(p.belly);
        if (matByName.mat_cerberus_ruff) matByName.mat_cerberus_ruff.color.set(p.ruff);
        if (matByName.mat_cerberus_iron) matByName.mat_cerberus_iron.color.set(p.iron);
        if (matByName.mat_cerberus_bronze) matByName.mat_cerberus_bronze.color.set(p.bronze);
        if (matByName.mat_cerberus_leather) matByName.mat_cerberus_leather.color.set(p.leather);
        if (matByName.mat_cerberus_bone) matByName.mat_cerberus_bone.color.set(p.bone);
        if (matByName.mat_cerberus_ember) {
            matByName.mat_cerberus_ember.color.set(em);
            setDayEmissive(matByName.mat_cerberus_ember, em, 0.32);
            setNightEmissive(matByName.mat_cerberus_ember, em, 1.45);
        }
        if (matByName.mat_cerberus_sigil) {
            setDayEmissive(matByName.mat_cerberus_sigil, em, 0.15);
            setNightEmissive(matByName.mat_cerberus_sigil, em, 0.95);
        }
    });

    // ---- 1. Root & Anatomical Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.88, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.07,
        sternalKeel: 0.16,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.08, flankTuck: 0.16, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('cerberus_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershading undercoat panels strictly within torso Z bounds
    const bellyZList = [-0.42, -0.14, 0.14, 0.42];
    for (const [idx, zFrac] of bellyZList.entries()) {
        const zVal = zFrac * L.halfL;
        const sl = torsoSpec.evalAtZ(zVal);
        const bellyGeo = makeCurvedPatch(sl.rx * 1.12, L.halfL * 0.34, 0.018 * S, 1.65 / S, 0.35 / S, { segX: 6, segY: 3, oval: 0.72 });
        const bellyPatch = makeMesh(`cerberus_belly_patch_${idx}`, bellyGeo, matBelly);
        bellyPatch.position.set(0, sl.botY + 0.010 * S, zVal);
        bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(bellyPatch);
    }

    // Muscular scapula & haunch transition masses blended into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.68, scaleY: 1.05, scaleZ: 1.15, seed: 11 + sgn });
        const scap = makeMesh(`cerberus_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.74), sFront.cy + 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.72, scaleY: 1.08, scaleZ: 1.18, seed: 23 + sgn });
        const haunch = makeMesh(`cerberus_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.72), sRear.cy + 0.01 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.06 * S);
    }

    // Chest & shoulder hackle mane tufts (frames the 3 necks organically)
    const ruffPlacements = [
        [0, 0.62, 0.14], [-0.48, 0.56, 0.13], [0.48, 0.56, 0.13],
        [-0.82, 0.44, 0.115], [0.82, 0.44, 0.115], [0, 0.48, 0.125]
    ];
    for (const [idx, [angFrac, zFrac, rSize]] of ruffPlacements.entries()) {
        const pt = torsoSpec.evalSurfaceAt(L.halfL * zFrac, angFrac * Math.PI * 0.48, -0.020 * S);
        const tuftGeo = makeSmoothBlob(rSize * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.1, scaleX: 0.85, scaleY: 0.75, scaleZ: 1.25, seed: 41 + idx * 7 });
        const tuft = makeMesh(`cerberus_ruff_${idx}`, tuftGeo, matRuff);
        tuft.position.set(pt[0], pt[1], pt[2]);
        tuft.rotation.set(-0.22 + (rand() - 0.5) * 0.12, angFrac * 0.35, (rand() - 0.5) * 0.14);
        bodyPivot.add(tuft);
    }

    // Dorsal ridge spikes (strictly outside |z - L.saddleZ| <= 0.14 * S to preserve rider_seat clearance)
    if (L.hornScale > 0.05) {
        const spikeZList = [0.22, 0.36, 0.50, -0.22, -0.38, -0.54, -0.68];
        for (const [idx, zFrac] of spikeZList.entries()) {
            const zPos = zFrac * L.halfL;
            if (Math.abs(zPos - L.saddleZ) <= 0.15 * S) continue;
            const sPt = torsoSpec.evalSurfaceAt(zPos, 0, -0.015 * S);
            const hSpike = (0.075 + (zFrac > 0 ? 0.025 : 0.01) * (1 - Math.abs(zFrac))) * S * L.hornScale;
            const rSpike = 0.022 * S * (0.7 + 0.3 * L.hornScale);
            const spGeo = makeLatheProfile([[0, 0], [rSpike, 0.01 * S], [rSpike * 0.65, hSpike * 0.55], [0, hSpike]], 7);
            const spMesh = makeMesh(`cerberus_dorsal_spike_${idx}`, spGeo, matBone);
            spMesh.position.set(sPt[0], sPt[1], sPt[2]);
            spMesh.rotation.set(-0.42, 0, (rand() - 0.5) * 0.06);
            bodyPivot.add(spMesh);
        }
    }

    // ---- 2. Triple Necks & Three Heads (Center + Left + Right) ----
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.018 * S,
        browRidge: 0.022 * S,
        cheekboneFlare: 0.024 * S
    };

    const decorateHead = (tag, headOffset, headPivot, headMesh, jawOpen, hasNotchedEar, addChamfron) => {
        const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
            skin: matCoat, primary: matCoat, trim: matRuff,
            horn: matBone, trimDark: matIron, gum: matGum, teeth: matBone, tongue: matEmber
        }, {
            faceHost: headOffset,
            archetypeRole: 'canine_fox',
            irisColor: emberHex,
            pupilShape: 'slit',
            browFierceness: 0.88,
            jawOpenRatio: jawOpen,
            hasArticulatedJaw: true,
            fangPairs: 2
        });

        // Cupped canine ears mounted accurately on cranium
        for (const eSide of ['l', 'r']) {
            const eSgn = eSide === 'l' ? 1 : -1;
            const ePos = evalCreatureHeadPoint(headSpec, 0.14, eSgn * 48, -0.010 * S);
            const isScarred = hasNotchedEar && eSide === 'r';
            const earH = (isScarred ? 0.105 : 0.135) * S;
            const earGeo = makeCurvedPatch(0.068 * S, earH, 0.014 * S, 2.6 / S, 0.8 / S, { segX: 6, segY: 5, oval: 0.85 });
            const earMesh = makeMesh(`cerberus_ear_${tag}_${eSide}`, earGeo, matCoat);
            earMesh.position.set(ePos[0], ePos[1] + earH * 0.36, ePos[2] - 0.01 * S);
            earMesh.rotation.set(-0.22, eSgn * 0.42, -eSgn * (isScarred ? 0.36 : 0.18));
            headOffset.add(earMesh);

            const innerEarGeo = makeCurvedPatch(0.042 * S, earH * 0.72, 0.008 * S, 2.2 / S, 0.6 / S, { segX: 4, segY: 3, oval: 0.85 });
            const innerEar = makeMesh(`cerberus_ear_in_${tag}_${eSide}`, innerEarGeo, matBelly);
            innerEar.position.set(0, -0.006 * S, 0.006 * S);
            earMesh.add(innerEar);
        }

        // Swept brow horns (scaled by hornOrCrestScale; right horn broken on right head for asymmetry)
        if (L.hornScale > 0.05) {
            for (const hSide of ['l', 'r']) {
                const hSgn = hSide === 'l' ? 1 : -1;
                const isBroken = hasNotchedEar && hSide === 'r';
                const hPos = evalCreatureHeadPoint(headSpec, 0.28, hSgn * 34, -0.012 * S);
                const hLen = (isBroken ? 0.085 : 0.155) * S * L.hornScale;
                const hPts = [
                    [0, 0, 0],
                    [hSgn * 0.032 * S * L.hornScale, hLen * 0.45, -hLen * 0.45],
                    [hSgn * 0.055 * S * L.hornScale, hLen * 0.82, -hLen * 0.92]
                ];
                const hRadii = [0.022 * S * (0.7 + 0.3 * L.hornScale), 0.015 * S, isBroken ? 0.011 * S : 0.004 * S];
                const hornMesh = makeMesh(`cerberus_horn_${tag}_${hSide}`, makeTaperedTube(hPts, hRadii, 8, 7), matBone);
                hornMesh.position.set(hPos[0], hPos[1], hPos[2]);
                headOffset.add(hornMesh);
            }
        }

        // Conformed bronze-and-iron chamfron armor
        if (addChamfron) {
            const chamGeo = makeConformedHeadArmor(headSpec, {
                tStart: 0.14, tEnd: 0.72, clearance: 0.011 * S, thickness: 0.012 * S, spanAngleDeg: 72, crestHeight: 0.014 * S
            });
            headOffset.add(makeMesh(`cerberus_chamfron_${tag}`, chamGeo, matIron));
            const gemPos = evalCreatureHeadPoint(headSpec, 0.36, 0, 0.038 * S);
            const gemGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.016 * S, 0.006 * S, 1, 2.3);
            const gemMesh = makeMesh(`cerberus_brow_ember_${tag}`, gemGeo, matEmber);
            gemMesh.position.set(gemPos[0], gemPos[1], gemPos[2]);
            headOffset.add(gemMesh);
        }

        return faceRes;
    };

    const addSpikedCollar = (tag, hostBone, localPos, rotXYZ, rCollar) => {
        const collarGrp = makeBoneOffset(hostBone, `collar_${tag}_grp`, rotXYZ, localPos, { isPreview: false });
        const bandPts = [];
        const segs = 12;
        for (let i = 0; i <= segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            bandPts.push([Math.cos(a) * rCollar, 0, Math.sin(a) * rCollar]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.024 * S, 14, 7, { closed: true, profile: 'rect', squareness: 0.55 });
        collarGrp.add(makeMesh(`cerberus_collar_${tag}`, bandGeo, matIron));

        const spikeCount = 6;
        for (let i = 0; i < spikeCount; i++) {
            const a = (i / spikeCount) * Math.PI * 2 + 0.26;
            const spGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.004 * S], [0, 0.044 * S]], 6);
            const sp = makeMesh(`cerberus_collar_spike_${tag}_${i}`, spGeo, matBronze);
            sp.position.set(Math.cos(a) * (rCollar + 0.014 * S), 0, Math.sin(a) * (rCollar + 0.014 * S));
            sp.rotation.set(0, -a, -Math.PI * 0.5);
            collarGrp.add(sp);
        }
        return collarGrp;
    };

    // Center Neck & Primary Head (canonical neck_pivot -> head_pivot -> jaw_pivot)
    const centerNeck = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'cerberus_neck_c', pivotName: 'neck_pivot', bonePrefix: 'neck',
        zNeck: L.halfL * 0.80, neckH: L.neckH * 1.15, neckFwd: L.neckFwd * 1.02,
        rBase: 0.155 * S, rMid: 0.122 * S, rTip: 0.090 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', centerNeck.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_c_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMeshC = markNamedPart(makeMesh('cerberus_head_c', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMeshC);
    const centerFace = decorateHead('c', headOffset, headPivot, headMeshC, 0.28, false, armorTier >= 2);

    // Center collar via evalNeckAt
    const cCollarInfo = centerNeck.evalNeckAt(0.45, 0);
    const cCollarGrp = addSpikedCollar('c', cCollarInfo.bone, [0, 0, 0], [0.52, 0, 0], 0.128 * S);

    // Glowing underworld sigil medallion hanging from center collar
    const medGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.060 * S, 0.008 * S], [0.054 * S, 0.018 * S], [0, 0.018 * S]], 12);
    const medMesh = markNamedPart(makeMesh('cerberus_medallion', medGeo, matBronze));
    medMesh.position.set(0, -0.025 * S, 0.138 * S);
    medMesh.rotation.set(Math.PI * 0.5, 0, 0);
    cCollarGrp.add(medMesh);
    mountSurfaceDecal('cerberus_medallion_sigil', medMesh, matMedallion, [0.092 * S, 0.092 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Left & Right Flanking Necks & Heads (zero-collision pyramidal triad)
    const sNeckRoot = torsoSpec.evalAtZ(L.halfL * 0.68);
    const sideFaces = {};
    const sideHeadOffsets = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sideNeckPivot = markNamedPart(makeBonePivot(`neck_${side}_pivot`, bodyPivot, [
            sgn * (sNeckRoot.rx * 0.58),
            sNeckRoot.cy + sNeckRoot.ry * 0.18,
            L.halfL * 0.68
        ], {
            role: 'neck_secondary', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 30], y: [-35, 35], z: [-18, 18] }
        }));

        const sideNeckPts = [
            [-sgn * 0.055 * S, -0.045 * S, -0.075 * S],
            [sgn * 0.115 * S, L.neckH * 0.34, L.neckFwd * 0.44],
            [sgn * 0.235 * S, L.neckH * 0.72, L.neckFwd * 0.86]
        ];
        const sideNeckRig = makeSkinnedTube(`cerberus_neck_${side}`, sideNeckPts, [0.140 * S, 0.112 * S, 0.086 * S], matCoat, {
            boneCount: 2, bonePrefix: `neck_${side}`, parent: sideNeckPivot, tubularSeg: 14, radialSeg: 12
        });
        for (const nb of sideNeckRig.bones) {
            registerJoint(nb, { role: 'neck_bend', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-30, 30] } });
        }

        const sideHeadPivot = markNamedPart(makeBonePivot(`head_${side}_pivot`, sideNeckRig.tipBone, sideNeckRig.tipLocalPos, {
            role: 'head_secondary', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 30], y: [-40, 40], z: [-18, 18] }
        }));
        const sideHeadOffset = makeBoneOffset(
            sideHeadPivot,
            `head_${side}_offset`,
            [side === 'l' ? 0.18 : 0.08, sgn * 0.40, -sgn * 0.08],
            [0, 0, 0],
            { isPreview: false }
        );
        const sideHeadMesh = markNamedPart(makeMesh(`cerberus_head_${side}`, makeCreatureHeadLoft(headSpec), matCoat));
        sideHeadOffset.add(sideHeadMesh);

        sideFaces[side] = decorateHead(
            side,
            sideHeadOffset,
            sideHeadPivot,
            sideHeadMesh,
            side === 'l' ? 0.16 : 0.42,
            side === 'r',
            armorTier >= 3
        );
        sideHeadOffsets[side] = sideHeadOffset;

        // Flanking spiked collar on lower neck bone
        const sCollar = addSpikedCollar(side, sideNeckRig.bones[0], [sgn * 0.085 * S, L.neckH * 0.25, L.neckFwd * 0.34], [0.56, sgn * 0.35, -sgn * 0.22], 0.118 * S);

        // Hero Asymmetry: Broken iron chain dangling from the left collar onto the chest
        if (side === 'l') {
            for (let k = 0; k < 4; k++) {
                const linkGeo = makeRoundedBox(0.036 * S, 0.058 * S, 0.018 * S, 0.008 * S, 1, 2.2);
                const link = makeMesh(`cerberus_broken_chain_${k}`, linkGeo, matIron);
                link.position.set(0.01 * S, -0.042 * S - k * 0.046 * S, 0.118 * S - k * 0.012 * S);
                link.rotation.set(-0.22 + k * 0.06, (k % 2) * Math.PI * 0.5, 0.12);
                sCollar.add(link);
            }
        }
    }

    // ---- 3. Quadruped Digitigrade Legs & Sculpted Canine Paws (+X Sign Law) ----
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY;
    let rearLegLen = L.hipY;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.052 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.112 : 0.118) * S,
                rJoint: 0.070 * S,
                rEnd: 0.052 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matCoat, claw: matBone, pad: matRuff
            }, { scale: S * 1.12 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`cerberus_greave_${prefix}${side}`, greaveGeo, matIron));
            }
        }
    }

    // ---- 4. Tiered Underworld Harness & Barding (armorTier 1..3) ----
    if (armorTier >= 1) {
        const harnessGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.24 * S, L.saddleZ + 0.28 * S, {
            thickness: 0.018 * S, clearance: 0.008 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('cerberus_harness', harnessGeo, matLeather)));

        // Forged bronze chest cinch plates on flanks
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const frame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.14 * S, sgn * 1.05, 0.006 * S);
            const plateGeo = makeRoundedBox(0.024 * S, 0.11 * S, 0.18 * S, 0.008 * S, 1, 2.3);
            const plate = makeMesh(`cerberus_harness_plate_${side}`, plateGeo, matBronze);
            plate.position.set(...frame.pos);
            plate.rotation.set(...frame.rotLongitudinal);
            bodyPivot.add(plate);
        }
    }

    if (armorTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.16 * S, sgn * 0.92, 0.010 * S);
            const bardGeo = makeRoundedBox(0.026 * S, 0.15 * S, 0.26 * S, 0.010 * S, 1, 2.2);
            const bard = makeMesh(`cerberus_flank_barding_${side}`, bardGeo, matIron);
            bard.position.set(...bFrame.pos);
            bard.rotation.set(...bFrame.rotLongitudinal);
            bodyPivot.add(bard);

            const trimGeo = makeRoundedBox(0.014 * S, 0.032 * S, 0.22 * S, 0.005 * S, 1, 2.2);
            const trim = makeMesh(`cerberus_flank_trim_${side}`, trimGeo, matBronze);
            trim.position.set(sgn * 0.014 * S, 0, 0);
            bard.add(trim);
        }
    }

    if (armorTier >= 3) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.08 * S, sgn * 0.72, 0.014 * S);
            const podGeo = makeLatheProfile([
                [0, 0], [0.048 * S, 0.006 * S], [0.062 * S, 0.055 * S], [0.050 * S, 0.095 * S], [0, 0.095 * S]
            ], 8);
            const pod = makeMesh(`cerberus_censor_${side}`, podGeo, matIron);
            pod.position.set(...cFrame.pos);
            pod.rotation.set(-0.18, 0, -sgn * 0.35);
            bodyPivot.add(pod);

            const coreGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.12, seed: 88 + sgn });
            const core = makeMesh(`cerberus_censor_ember_${side}`, coreGeo, matEmber);
            core.position.set(0, 0.092 * S, 0);
            pod.add(core);
        }
    }

    // ---- 5. Underworld Whip-Spade Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'cerberus_tail',
        points: [
            [0, 0, 0],
            [0, 0.05 * S, -0.22 * S],
            [0, 0.16 * S, -0.44 * S],
            [0, 0.09 * S, -0.66 * S]
        ],
        radii: [0.064 * S, 0.048 * S, 0.032 * S, 0.018 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const tb of tailRes.bones) {
        registerJoint(tb, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'y'], limitsDeg: { x: [-28, 32], y: [-42, 42] }
        });
    }
    const spadeGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0.035 * S], [0.024 * S, 0.095 * S], [0, 0.155 * S]
    ], 6, [1.25, 1, 0.55]);
    const spadeMesh = makeMesh('cerberus_tail_spade', spadeGeo, matBone);
    spadeMesh.rotation.set(-Math.PI * 0.5, 0, 0);
    tailRes.tipBone.add(spadeMesh);

    // ---- 6. Mandatory Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.12 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });

    const centerJawHost = (centerFace && centerFace.jawPivot) ? centerFace.jawPivot : headOffset;
    const centerMouthPos = (centerFace && centerFace.jawMouthAnchorLocal) ? centerFace.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78];
    addSocket('mouth_fx', centerJawHost, centerMouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    for (const side of ['l', 'r']) {
        const sf = sideFaces[side];
        const jHost = (sf && sf.jawPivot) ? sf.jawPivot : sideHeadOffsets[side];
        const mPos = (sf && sf.jawMouthAnchorLocal) ? sf.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78];
        addSocket(`mouth_fx_${side}`, jHost, mPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    }

    addAutoCollider(animGroup, { name: 'col_cerberus_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            stridePhaseCount: 4
        }
    });
}