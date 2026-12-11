// Asset: phoenix | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2C aquatic_flyer (Avian Phoenix · 3-Stage Z-Fold Plume Wings · Skinned Neck & Tail)
// Pivot: center (locked) | Rig: aquatic_flyer | Shading: hybrid

export const meta = {
    id: 'phoenix',
    name: 'Phoenix',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'mythic_guardian', 'flame_plumage'],
    sceneTags: ['phoenix', 'bird', 'mythic', 'fire', 'flyer', 'avian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_crimson', options: ['solar_crimson', 'astral_azure', 'jade_empress'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.88, max: 1.24, step: 0.06 },
        wingSpan: { type: 'number', group: 'proportion', default: 2.35, min: 1.90, max: 2.80, step: 0.15 },
        crestStyle: { type: 'select', group: 'structure', default: 'imperial_plume', options: ['imperial_plume', 'solar_halo', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Phoenix', values: { colorway: 'solar_crimson', accentColor: '', bodyLength: 1.05, wingSpan: 2.35, crestStyle: 'imperial_plume', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ember Fledgling', values: { colorway: 'solar_crimson', accentColor: '#FF9E2C', bodyLength: 0.88, wingSpan: 1.90, crestStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Celestial Sovereign', values: { colorway: 'jade_empress', accentColor: '', bodyLength: 1.24, wingSpan: 2.80, crestStyle: 'solar_halo', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Astral Rebirth', values: { colorway: 'astral_azure', accentColor: '#00E5FF', bodyLength: 1.05, wingSpan: 2.40, crestStyle: 'solar_halo', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Vermilion', values: { colorway: 'jade_empress', accentColor: '#FF3B6B', bodyLength: 1.12, wingSpan: 2.65, crestStyle: 'imperial_plume', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_eagle', 'fire_drake', 'celestial_crane', 'flame_griffin'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        buildCreatureTail, makeSculptedPawOrHoof, makeTaperedTube, makeCurvedPatch,
        makeLatheProfile, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_crimson', 'astral_azure', 'jade_empress'], 'solar_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.88, 1.24, 1.05);
    const wingSpanVal = clamp(options.wingSpan, 1.90, 2.80, 2.35);
    const crestStyle = pick(options.crestStyle, ['imperial_plume', 'solar_halo', 'none'], 'imperial_plume');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan: wingSpanVal, crestStyle, nightMode, scale: S });

    const PALETTES = {
        solar_crimson: { primary: '#C93B4B', secondary: '#E87A30', dark: '#54202C', gold: '#D4A24C', beak: '#3B2822', glow: '#FF9E2C' },
        astral_azure: { primary: '#2558B8', secondary: '#4FA8E8', dark: '#1D294D', gold: '#C8D8E8', beak: '#283142', glow: '#00E5FF' },
        jade_empress: { primary: '#2D8A68', secondary: '#E0A83E', dark: '#1C4036', gold: '#D9AE52', beak: '#362D24', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = wingSpanVal * 0.5 * S;
    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.21 * S,
        chestRy: 0.23 * S,
        zNeck: bodyLength * 0.5 * 0.80 * S,
        neckH: 0.34 * S,
        neckFwd: 0.22 * S,
        rNeckBase: 0.11 * S,
        rNeckMid: 0.082 * S,
        rNeckTip: 0.068 * S,
        headLen: 0.34 * S,
        craniumW: 0.19 * S,
        craniumH: 0.18 * S,
        snoutW: 0.10 * S,
        snoutH: 0.095 * S,
        wingSpan: wingSpanVal * S,
        humerusLen: halfSpan * 0.31,
        radiusLen: halfSpan * 0.34,
        manusLen: halfSpan * 0.27,
        tailLen: 0.92 * S
    });

    const matPrimary = makeMat('mat_phoenix_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.52, metalness: 0.06, microKind: 'cloth_fold'
    });
    const matSecondary = makeMat('mat_phoenix_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.46, metalness: 0.08, microKind: 'cloth_fold'
    });
    const matDark = makeMat('mat_phoenix_dark', 'cloth_accent', {
        color: pal.dark, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_phoenix_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86, microKind: 'scales'
    });
    const matBeak = makeMat('mat_phoenix_beak', 'organic_skin', {
        color: pal.beak, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone'
    });
    const matGlow = makeMat('mat_phoenix_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_phoenix_primary) matByName.mat_phoenix_primary.color.set(p.primary);
        if (matByName.mat_phoenix_secondary) matByName.mat_phoenix_secondary.color.set(p.secondary);
        if (matByName.mat_phoenix_dark) matByName.mat_phoenix_dark.color.set(p.dark);
        if (matByName.mat_phoenix_gold) matByName.mat_phoenix_gold.color.set(p.gold);
        if (matByName.mat_phoenix_beak) matByName.mat_phoenix_beak.color.set(p.beak);
        if (matByName.mat_phoenix_glow) {
            matByName.mat_phoenix_glow.color.set(g);
            setDayEmissive(matByName.mat_phoenix_glow, g, 0.42);
            setNightEmissive(matByName.mat_phoenix_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.26, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.54, 0.04 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.20, bellyFlat: 0.04
    });
    const torsoMesh = markNamedPart(makeMesh('phoenix_torso', torsoSpec.makeTorsoGeo(), matPrimary));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.34);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.48);

    const breastGeo = makeCurvedPatch(sFront.rx * 1.38, L.len * 0.52, 0.012 * S, 1 / (sFront.rx * 0.96), 0, { oval: 0.86 });
    const breastMesh = makeMesh('phoenix_breast_plumage', breastGeo, matSecondary);
    breastMesh.rotation.x = Math.PI * 0.5;
    breastMesh.position.set(0, sMid.botY + 0.008 * S, L.halfL * 0.12);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const chestGem = makeMesh('phoenix_sternal_gem', makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), matGlow, false);
    chestGem.scale.set(0.85, 1.25, 0.55);
    chestGem.position.set(0, sFront.botY + 0.018 * S, L.halfL * 0.52);
    bodyOffset.add(chestGem);

    for (let i = 0; i < 4; i++) {
        const zPos = L.halfL * (0.28 - i * 0.26);
        const sBack = torsoSpec.evalAtZ(zPos);
        const mantleGeo = makeFeatherGeo(0.24 * S, 0.11 * S, 0.010 * S, { droop: 0.025 * S, style: 'plume_phoenix' });
        const mantle = makeMesh(`phoenix_dorsal_mantle_${i + 1}`, mantleGeo, i % 2 === 0 ? matSecondary : matGold);
        mantle.position.set(0, sBack.topY - 0.010 * S, zPos);
        mantle.rotation.y = Math.PI;
        mantle.rotation.x = 0.12;
        bodyOffset.add(mantle);
        mantleGeo.dispose();
    }

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matPrimary, {
        scale: S, zNeck: L.zNeck, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.rNeckBase, rMid: L.rNeckMid, rTip: L.rNeckTip,
        craniumW: L.craniumW, craniumH: L.craniumH,
        boneCount: 3, name: 'phoenix_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);

    for (let i = 0; i < 4; i++) {
        const u = 0.22 + i * 0.20;
        const nDorsal = neckRes.evalNeckAt(u, -0.008 * S);
        const hackleGeo = makeFeatherGeo(0.15 * S, 0.062 * S, 0.008 * S, { droop: 0.02 * S, style: 'plume_phoenix' });
        const hackle = makeMesh(`phoenix_neck_hackle_${i + 1}`, hackleGeo, i % 2 === 0 ? matSecondary : matGold);
        hackle.position.set(nDorsal.localPos[0], nDorsal.localPos[1], nDorsal.localPos[2]);
        hackle.rotation.set(-0.35, Math.PI, 0);
        nDorsal.bone.add(hackle);
        hackleGeo.dispose();

        if (i < 3) {
            const nThroat = neckRes.evalNeckSurfaceAt(0.25 + i * 0.24, Math.PI, -0.006 * S);
            const ruffGeo = makeFeatherGeo(0.11 * S, 0.058 * S, 0.008 * S, { droop: 0.015 * S, style: 'avian_organic' });
            const ruff = makeMesh(`phoenix_throat_ruff_${i + 1}`, ruffGeo, matSecondary);
            ruff.position.set(nThroat.localPos[0], nThroat.localPos[1], nThroat.localPos[2]);
            ruff.rotation.set(nThroat.rotX + 0.55, Math.PI, 0);
            nThroat.bone.add(ruff);
            ruffGeo.dispose();
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-40, 40], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.snoutW, snoutH: L.snoutH, snoutDrop: 0.045 * S
    };
    const headMesh = markNamedPart(makeMesh('phoenix_head', makeCreatureHeadLoft(headSpec), matPrimary));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matPrimary, trim: matGold, horn: matBeak
    }, { archetypeRole: 'avian_raptor', irisColor: glowHex, pupilShape: 'round' });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 84, -0.008 * S);
        const tuftGeo = makeFeatherGeo(0.14 * S, 0.048 * S, 0.007 * S, { side, curveX: sgn * 0.025 * S, droop: 0.012 * S, style: 'plume_phoenix' });
        const tuft = makeMesh(`phoenix_cheek_plume_${side}`, tuftGeo, matSecondary);
        tuft.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        tuft.rotation.set(0.12, Math.PI + sgn * 0.38, sgn * 0.14);
        headPivot.add(tuft);
        tuftGeo.dispose();
    }

    if (crestStyle !== 'none') {
        const plumeCount = crestStyle === 'solar_halo' ? 3 : 5;
        for (let i = 0; i < plumeCount; i++) {
            const frac = plumeCount > 1 ? (i / (plumeCount - 1) - 0.5) * 2 : 0;
            const cPt = evalCreatureHeadPoint(headSpec, 0.38 + Math.abs(frac) * 0.12, frac * 28, -0.010 * S);
            const pLen = (0.30 - Math.abs(frac) * 0.08) * S;
            const crestGeo = makeFeatherGeo(pLen, 0.042 * S, 0.007 * S, { droop: -0.03 * S, curveX: frac * 0.02 * S, style: 'plume_phoenix' });
            const crestMesh = makeMesh(`phoenix_crest_plume_${i + 1}`, crestGeo, i === Math.floor(plumeCount / 2) ? matGlow : matGold);
            crestMesh.position.set(cPt[0], cPt[1], cPt[2]);
            crestMesh.rotation.set(0.46 - Math.abs(frac) * 0.14, Math.PI + frac * 0.24, frac * 0.12);
            headPivot.add(crestMesh);
            crestGeo.dispose();
        }

        const diademPt = evalCreatureHeadPoint(headSpec, 0.56, 8, 0.002 * S);
        const diademGem = makeMesh('phoenix_crown_gem', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matGlow, false);
        diademGem.position.set(diademPt[0], diademPt[1], diademPt[2]);
        diademGem.rotation.set(0.2, 0.15, -0.18);
        headPivot.add(diademGem);
    }

    if (crestStyle === 'solar_halo') {
        const napePt = evalCreatureHeadPoint(headSpec, 0.18, 0, -0.012 * S);
        const stemGeo = makeTaperedTube([napePt, [0, napePt[1] + 0.08 * S, napePt[2] - 0.06 * S]], [0.012 * S, 0.008 * S], 6, 6);
        headPivot.add(makeMesh('phoenix_halo_stem', stemGeo, matGold));
        stemGeo.dispose();

        const rHalo = 0.155 * S;
        const haloCenter = [0, napePt[1] + 0.19 * S, napePt[2] - 0.06 * S];
        const haloRingGeo = new THREE.TorusGeometry(rHalo, 0.012 * S, 8, 28);
        const haloRing = makeMesh('phoenix_solar_halo_ring', haloRingGeo, matGold);
        haloRing.position.set(haloCenter[0], haloCenter[1], haloCenter[2]);
        headPivot.add(haloRing);
        haloRingGeo.dispose();

        for (let i = 0; i < 5; i++) {
            const ang = (i - 2) * 0.56;
            const rayGeo = makeFaceted(new THREE.ConeGeometry(0.014 * S, 0.068 * S, 4));
            const ray = makeMesh(`phoenix_halo_ray_${i + 1}`, rayGeo, i === 2 ? matGlow : matGold, false);
            ray.position.set(
                haloCenter[0] + Math.sin(ang) * (rHalo + 0.024 * S),
                haloCenter[1] + Math.cos(ang) * (rHalo + 0.024 * S),
                haloCenter[2]
            );
            ray.rotation.z = -ang;
            headPivot.add(ray);
            rayGeo.dispose();
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * L.chestRx * 0.80, L.chestRy * 0.36, L.halfL * 0.26],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.08
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matSecondary,
            tip: matGlow,
            frame: matGold
        }, {
            scale: S,
            style: 'plume_phoenix',
            scapularCount: 5,
            secondaryCount: 7,
            primaryCount: 8,
            featherThickness: 0.012 * S
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matPrimary, {
        scale: S, style: 'ribbon_vertical', name: 'phoenix_tail_core',
        length: L.tailLen, rMid: 0.052 * S, rTip: 0.020 * S,
        boneCount: 4, bonePrefix: 'tail',
        limitsDeg: { x: [-28, 28], y: [-35, 35], z: [-18, 18] }
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 24], y: [-32, 32] } });
    }

    const tailFanSpecs = [
        { boneIdx: 1, yaw: -0.44, pitch: -0.06, len: 0.72 * S, w: 0.13 * S, mat: matSecondary },
        { boneIdx: 1, yaw: 0.44, pitch: -0.06, len: 0.72 * S, w: 0.13 * S, mat: matSecondary },
        { boneIdx: 2, yaw: -0.22, pitch: 0.02, len: 0.86 * S, w: 0.14 * S, mat: matPrimary },
        { boneIdx: 2, yaw: 0.22, pitch: 0.02, len: 0.86 * S, w: 0.14 * S, mat: matPrimary },
        { boneIdx: 3, yaw: 0.0, pitch: 0.05, len: 0.96 * S, w: 0.16 * S, mat: matPrimary }
    ];
    for (let i = 0; i < tailFanSpecs.length; i++) {
        const sp = tailFanSpecs[i];
        const hostBone = tailRes.bones[Math.min(sp.boneIdx, tailRes.bones.length - 1)];
        const fGeo = makeFeatherGeo(sp.len, sp.w, 0.010 * S, { droop: 0.06 * S, style: 'plume_phoenix' });
        const fMesh = makeMesh(`phoenix_tail_fan_${i + 1}`, fGeo, sp.mat);
        fMesh.position.set(0, 0.008 * S, 0.02 * S);
        fMesh.rotation.set(sp.pitch, Math.PI + sp.yaw, 0);
        hostBone.add(fMesh);
        fGeo.dispose();

        const ocellusGeo = makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0));
        const ocellus = makeMesh(`phoenix_tail_ocellus_${i + 1}`, ocellusGeo, matGlow, false);
        ocellus.scale.set(0.85, 0.35, 1.45);
        ocellus.position.set(-Math.sin(sp.yaw) * sp.len * 0.76, -0.03 * S, -Math.cos(sp.yaw) * sp.len * 0.76);
        ocellus.rotation.y = sp.yaw;
        hostBone.add(ocellus);
        ocellusGeo.dispose();
    }

    if (crestStyle !== 'none') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const streamPts = [
                [sgn * 0.03 * S, 0.01 * S, 0.02 * S],
                [sgn * 0.16 * S, -0.04 * S, -0.34 * S],
                [sgn * 0.10 * S, 0.03 * S, -0.78 * S],
                [sgn * 0.22 * S, -0.05 * S, -1.16 * S]
            ];
            const streamGeo = makeTaperedTube(streamPts, [0.020 * S, 0.018 * S, 0.014 * S, 0.008 * S], 14, 6, {
                profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0]
            });
            tailRes.bones[1].add(makeMesh(`phoenix_tail_streamer_${side}`, streamGeo, matGold));
            streamGeo.dispose();

            const tipGeo = makeFeatherGeo(0.22 * S, 0.082 * S, 0.009 * S, { style: 'plume_phoenix' });
            const tipPlume = makeMesh(`phoenix_streamer_tip_${side}`, tipGeo, matGlow, false);
            tipPlume.position.set(streamPts[3][0], streamPts[3][1], streamPts[3][2] + 0.02 * S);
            tipPlume.rotation.set(0.08, Math.PI + sgn * 0.18, 0);
            tailRes.bones[1].add(tipPlume);
            tipGeo.dispose();
        }
    }

    const drumstickProfile = [[0, 0], [0.042 * S, 0.02 * S], [0.064 * S, 0.09 * S], [0.054 * S, 0.15 * S], [0, 0.17 * S]];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.14, sgn * (142 * Math.PI / 180), -0.018 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, legPt, {
            role: 'tucked_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 25], z: [-15, 15] }
        }));

        const drumGeo = makeLatheProfile(drumstickProfile, 10);
        const drum = makeMesh(`phoenix_drumstick_${side}`, drumGeo, matDark);
        drum.rotation.x = -Math.PI * 0.72;
        legPivot.add(drum);
        drumGeo.dispose();

        const tarsusPts = [[0, -0.06 * S, -0.07 * S], [0, -0.14 * S, -0.15 * S], [0, -0.16 * S, -0.24 * S]];
        const tarsusGeo = makeTaperedTube(tarsusPts, [0.022 * S, 0.017 * S, 0.015 * S], 8, 6);
        legPivot.add(makeMesh(`phoenix_tarsus_${side}`, tarsusGeo, matGold));
        tarsusGeo.dispose();

        if (side === 'l') {
            const bandGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 14);
            const band = makeMesh('phoenix_talisman_band_l', bandGeo, matGlow, false);
            band.position.set(0, -0.145 * S, -0.185 * S);
            band.rotation.x = 0.55;
            legPivot.add(band);
            bandGeo.dispose();
        }

        const talonGrp = makeSculptedPawOrHoof(`phoenix_talon_${side}`, 'reptile_talon', {
            primary: matGold, claw: matBeak, pad: matDark
        }, { scale: S * 0.72 });
        talonGrp.position.set(0, -0.16 * S, -0.25 * S);
        talonGrp.rotation.x = 0.85;
        legPivot.add(talonGrp);
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.54, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('tail_fx', tailRes.tipBone, [0, 0, -0.10 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });

    addAutoCollider([torsoMesh], { name: 'col_phoenix_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider([wingChains.l.elbowPivot], { name: 'col_phoenix_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider([wingChains.r.elbowPivot], { name: 'col_phoenix_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}