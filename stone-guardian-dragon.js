// Asset: stone_guardian_dragon | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02b_quadruped_mount) | Rig: quadruped_creature | Pivot: bottom-center
// Ancient carved monolith guardian dragon with articulated bat-dragon wings, rune core, and asymmetric temple relics.

export const meta = {
    id: 'stone_guardian_dragon',
    name: 'Stone Guardian Dragon',
    pack: 'mecha_kaiju',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'boss_guardian'],
    sceneTags: ['dragon', 'stone', 'guardian', 'kaiju', 'fantasy', 'quadruped', 'winged'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ancient_granite', options: ['ancient_granite', 'obsidian_basalt', 'jade_temple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.92, min: 1.70, max: 2.20, step: 0.10 },
        wingFold: { type: 'number', group: 'proportion', default: 0.15, min: 0.0, max: 0.85, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ancient Granite Guardian', values: { colorway: 'ancient_granite', accentColor: '', bodyLength: 1.92, wingFold: 0.15, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Stone Drake', values: { colorway: 'ancient_granite', accentColor: '', bodyLength: 1.70, wingFold: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Awakened Obsidian Titan', values: { colorway: 'obsidian_basalt', accentColor: '', bodyLength: 2.20, wingFold: 0.05, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Runic Night Sentinel', values: { colorway: 'obsidian_basalt', accentColor: '#00E5FF', bodyLength: 1.98, wingFold: 0.10, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Temple Warden', values: { colorway: 'jade_temple', accentColor: '#FF9E2C', bodyLength: 2.04, wingFold: 0.45, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ancient_rune_pedestal', 'temple_guardian_golem', 'dragon_breath_vfx', 'stone_archway_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeStrutBetween, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeCurvedPatch,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, blendSeamNormals,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, makeBackMountWingChain, makeSkinnedWingMembrane,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ancient_granite', 'obsidian_basalt', 'jade_temple'], 'ancient_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.70, 2.20, 1.92);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.15);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingFold, armorTier, nightMode, scale: S });

    const PALETTES = {
        ancient_granite: { stone: '#7A828E', darkStone: '#4D5460', belly: '#ACA696', membrane: '#4A505C', metal: '#C89B4B', horn: '#363C46', rune: '#00E5FF' },
        obsidian_basalt: { stone: '#3A404C', darkStone: '#232832', belly: '#626874', membrane: '#2D323D', metal: '#B8C4D0', horn: '#1E222A', rune: '#FF9E2C' },
        jade_temple: { stone: '#5F7C70', darkStone: '#3B5249', belly: '#AEB8A4', membrane: '#445952', metal: '#D4A24C', horn: '#2E3B36', rune: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ancient_granite;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.38 * S,
        chestRy: 0.42 * S,
        hipY: 1.02 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        riderSeatZ: -0.06 * S,
        wingShoulderZ: bodyLength * 0.25 * S,
        headLen: 0.62 * S,
        neckH: 0.62 * S,
        neckFwd: 0.44 * S,
        humerusLen: 0.56 * S,
        radiusLen: 0.72 * S,
        manusLen: 0.68 * S
    });

    const matStone = makeMat('mat_dragon_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matDarkStone = makeMat('mat_dragon_dark_stone', 'secondary_trim', {
        color: pal.darkStone, roughness: 0.82, metalness: 0.04, microKind: 'scales', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMembrane = makeMat('mat_dragon_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.72, metalness: 0.04, microKind: 'leather', side: THREE.DoubleSide
    });
    const matMetal = makeMat('mat_dragon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matHorn = makeMat('mat_dragon_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.52, metalness: 0.08, microKind: 'horn_bone'
    });
    const matRune = makeMat('mat_dragon_rune', 'emissive_core', {
        color: runeHex, roughness: 0.12, metalness: 0.15,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.35,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matChestDecal = makeCanvasDecal('mat_dragon_chest_seal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A303A';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rOuter * 0.64;
            const py = cy + Math.sin(a) * rOuter * 0.64;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.28, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        emissive: runeHex, emissiveIntensity: nightMode ? 0.95 : 0.20,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
        nightEmissive: runeHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ancient_granite;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_dragon_stone) matByName.mat_dragon_stone.color.set(p.stone);
        if (matByName.mat_dragon_dark_stone) matByName.mat_dragon_dark_stone.color.set(p.darkStone);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_metal) matByName.mat_dragon_metal.color.set(p.metal);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_rune) {
            matByName.mat_dragon_rune.color.set(g);
            setDayEmissive(matByName.mat_dragon_rune, g, 0.35);
            setNightEmissive(matByName.mat_dragon_rune, g, 1.55);
        }
        if (matByName.mat_dragon_chest_seal) {
            setDayEmissive(matByName.mat_dragon_chest_seal, g, 0.20);
            setNightEmissive(matByName.mat_dragon_chest_seal, g, 0.95);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.92, 0.05 * S, {
        proportionMode: 'heroic_steed', dorsalRidge: 0.06, sternalKeel: 0.14, bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.06, flankTuck: 0.08, haunchFlare: 0.10 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matStone));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.riderSeatZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingShoulderZ);

    for (const [tag, sSlice, zPos, rMass] of [['scapula', sFront, L.frontZ, 0.21 * S], ['haunch', sRear, L.rearZ, 0.23 * S]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const massGeo = makeSmoothBlob(rMass, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.72, scaleY: 1.08, scaleZ: 1.12, seed: sgn > 0 ? 17 : 29 });
            const massMesh = makeMesh(`dragon_${tag}_${side}`, massGeo, matStone);
            massMesh.position.set(sgn * (sSlice.rx * 0.78), sSlice.cy - sSlice.ry * 0.10, zPos);
            bodyPivot.add(massMesh);
            massMesh.updateMatrixWorld(true);
            torsoMesh.updateMatrixWorld(true);
            blendSeamNormals(massMesh, massMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.08 * S);
        }
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyPivot, [0, sFront.cy - 0.04 * S, L.halfL * 0.82], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const rBoss = 0.125 * S;
    const bossGeo = makeLatheProfile([[0, -0.025 * S], [rBoss, -0.025 * S], [rBoss * 0.96, 0.028 * S], [rBoss * 0.84, 0.042 * S], [0, 0.042 * S]], 16);
    bossGeo.rotateX(Math.PI * 0.5);
    const chestBoss = markNamedPart(makeMesh('dragon_chest_boss', bossGeo, matDarkStone));
    corePivot.add(chestBoss);

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.068 * S, 0.088 * S, 0.044 * S, 0.012 * S, 1, 2.2)));
    const coreCrystal = makeMesh('dragon_rune_core', coreCrystalGeo, matRune);
    coreCrystal.position.set(0, 0, 0.036 * S);
    coreCrystal.rotation.z = Math.PI * 0.25;
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    if (armorTier >= 2) {
        mountSurfaceDecal('dragon_chest_rune_decal', chestBoss, matChestDecal, [rBoss * 1.66, rBoss * 1.66], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: corePivot
        });
    }

    if (armorTier >= 1) {
        const bellyZs = [-0.62, -0.34, -0.06, 0.22, 0.50];
        for (let i = 0; i < bellyZs.length; i++) {
            const zVal = L.halfL * bellyZs[i];
            const sB = torsoSpec.evalAtZ(zVal);
            const scuteGeo = makeCurvedPatch(sB.rx * 1.18, 0.20 * S, 0.024 * S, 1.35, 0.25, { segX: 6, segY: 3, oval: 0.25 });
            const scute = makeMesh(`dragon_belly_scute_${i}`, scuteGeo, matBelly);
            scute.position.set(0, sB.botY + 0.012 * S, zVal);
            scute.rotation.x = Math.PI * 0.5;
            bodyPivot.add(scute);
        }

        const dorsalZs = [0.62, 0.42, -0.30, -0.52, -0.72];
        for (let i = 0; i < dorsalZs.length; i++) {
            const zVal = L.halfL * dorsalZs[i];
            if (Math.abs(zVal - L.riderSeatZ) <= 0.18 * S) continue;
            const frame = torsoSpec.evalSurfaceFrameAt(zVal, 0, -0.014 * S);
            const ridgeH = (0.14 - i * 0.012) * S;
            const spineGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.056 * S, ridgeH, 0.14 * S, 0.014 * S, 1, 2.2, 0.52)));
            const spine = makeMesh(`dragon_dorsal_spine_${i}`, spineGeo, matDarkStone);
            spine.position.set(frame.pos[0], frame.pos[1] + ridgeH * 0.34, frame.pos[2]);
            spine.rotation.x = -0.26 + (rand() - 0.5) * 0.06;
            bodyPivot.add(spine);
            spineGeo.dispose();
        }
    }

    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.30 * S,
        craniumH: 0.27 * S,
        snoutW: 0.19 * S,
        snoutH: 0.16 * S,
        snoutDrop: 0.028 * S,
        browRidge: 0.18,
        orbitIndent: 0.14,
        cheekboneFlare: 0.14
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matStone, {
        scale: S, name: 'dragon_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.21 * S, rMid: 0.165 * S, rTip: 0.135 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    if (armorTier >= 1) {
        for (let i = 0; i < 3; i++) {
            const uNeck = 0.20 + i * 0.24;
            const dInfo = neckRes.evalNeckAt(uNeck, 0.012 * S);
            const crestH = (0.115 - i * 0.012) * S;
            const crestGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044 * S, crestH, 0.105 * S, 0.010 * S, 1, 2.2, 0.55)));
            const crest = makeMesh(`dragon_neck_crest_${i}`, crestGeo, matDarkStone);
            crest.position.set(dInfo.localPos[0], dInfo.localPos[1], dInfo.localPos[2]);
            crest.rotation.x = -0.35;
            dInfo.bone.add(crest);
            crestGeo.dispose();

            const vInfo = neckRes.evalNeckSurfaceAt(uNeck + 0.04, Math.PI, -0.008 * S);
            const throatGeo = makeCurvedPatch(0.16 * S, 0.11 * S, 0.018 * S, 1.4, 0.2, { segX: 6, segY: 3 });
            const throat = makeMesh(`dragon_throat_scute_${i}`, throatGeo, matBelly);
            throat.position.set(vInfo.localPos[0], vInfo.localPos[1], vInfo.localPos[2]);
            throat.rotation.x = vInfo.rotX;
            vInfo.bone.add(throat);
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pose_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matStone));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matStone, primary: matStone, trim: matDarkStone, horn: matHorn, teeth: matBelly, gum: matDarkStone
    }, {
        faceHost: headOffset, archetypeRole: 'draconic', irisColor: runeHex, pupilShape: 'slit',
        hasArticulatedJaw: true, jawOpenRatio: nightMode ? 0.22 : 0.06, fangPairs: 2
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 36, -0.018 * S);
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.09 * S, hRoot[1] + 0.11 * S, hRoot[2] - 0.14 * S],
            [hRoot[0] + sgn * 0.15 * S, hRoot[1] + 0.22 * S, hRoot[2] - 0.32 * S],
            [hRoot[0] + sgn * 0.13 * S, hRoot[1] + 0.30 * S, hRoot[2] - 0.46 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.048 * S, 0.036 * S, 0.022 * S, 0.008 * S], 12, 8, { profile: 'd_trim' });
        headOffset.add(markNamedPart(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn)));

        if (side === 'r') {
            const bandGeo = makeLatheProfile([[0, -0.018 * S], [0.052 * S, -0.018 * S], [0.052 * S, 0.018 * S], [0, 0.018 * S]], 10);
            const band = makeMesh('dragon_horn_repair_band_r', bandGeo, matMetal);
            band.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
            band.rotation.set(-0.72, 0, sgn * 0.36);
            headOffset.add(band);
        }

        const cRoot = evalCreatureHeadPoint(headSpec, 0.36, sgn * 88, -0.014 * S);
        const cheekGeo = makeTaperedTube([
            cRoot,
            [cRoot[0] + sgn * 0.075 * S, cRoot[1] - 0.015 * S, cRoot[2] - 0.12 * S]
        ], [0.028 * S, 0.007 * S], 6, 7);
        headOffset.add(makeMesh(`dragon_cheek_spike_${side}`, cheekGeo, matHorn));

        if (armorTier >= 3) {
            const tRoot = evalCreatureHeadPoint(headSpec, 0.28, sgn * 62, -0.014 * S);
            const subHornGeo = makeTaperedTube([
                tRoot,
                [tRoot[0] + sgn * 0.09 * S, tRoot[1] + 0.04 * S, tRoot[2] - 0.16 * S],
                [tRoot[0] + sgn * 0.11 * S, tRoot[1] + 0.07 * S, tRoot[2] - 0.28 * S]
            ], [0.026 * S, 0.018 * S, 0.006 * S], 8, 7);
            headOffset.add(makeMesh(`dragon_temple_horn_${side}`, subHornGeo, matHorn));
        }
    }

    if (armorTier >= 2) {
        const crownGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.68, clearance: 0.012 * S, spanAngleDeg: 74, thickness: 0.018 * S, crestHeight: 0.024 * S
        });
        headOffset.add(markNamedPart(makeMesh('dragon_brow_crown', crownGeo, matDarkStone)));

        const gemPt = evalCreatureHeadPoint(headSpec, 0.38, 0, 0.058 * S);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.044 * S, 0.044 * S, 0.026 * S, 0.008 * S, 1, 2.2)));
        const browGem = makeMesh('dragon_brow_rune', gemGeo, matRune);
        browGem.position.set(gemPt[0], gemPt[1], gemPt[2]);
        browGem.rotation.z = Math.PI * 0.25;
        headOffset.add(browGem);
        gemGeo.dispose();
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? -2 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.068 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop; else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matStone, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.145 : 0.155) * S,
                rJoint: 0.095 * S,
                rEnd: 0.072 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.76), originY, zPos],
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

            const talon = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matStone, claw: matHorn, pad: matDarkStone
            }, { scale: S * 1.18 });
            talon.position.set(...leg.footLocalPos);
            talon.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(talon);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
                    clearance: 0.012 * S, flareTop: 0.014 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                leg.lowerAttachFrame.add(makeMesh(`dragon_greave_${prefix}${side}`, greaveGeo, matDarkStone));
            }
        }
    }

    let maxWingX = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.80), sWing.cy + sWing.ry * 0.44, L.wingShoulderZ],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });

        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.056 * S, 0.044 * S], matDarkStone, {
            embed: 0.02 * S, radialSeg: 8, parent: chain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.044 * S, 0.034 * S], matDarkStone, {
            embed: 0.018 * S, radialSeg: 8, parent: chain.elbowHost
        });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.032 * S, 0.014 * S], matDarkStone, {
            embed: 0.015 * S, radialSeg: 7, parent: chain.wristHost
        });

        const thumbClaw = makeMesh(`wing_thumb_claw_${side}`, makeTaperedTube([[0, 0, 0], [sgn * 0.03 * S, 0.09 * S, 0.07 * S]], [0.022 * S, 0.006 * S], 6, 7), matHorn);
        chain.wristHost.add(thumbClaw);

        for (let fi = 0; fi < chain.fingerSparsInWrist.length; fi++) {
            const spar = chain.fingerSparsInWrist[fi];
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`wing_finger_${side}_${fi}`, spar.start, spar.end, [0.020 * S, 0.008 * S], matHorn, {
                embed: 0.012 * S, radialSeg: 6, parent: chain.wristHost
            });
        }

        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            scallopDepth: 0.22, camber: 0.036, billow: 0.024,
            curvesInRootBoneSpace: true, parent: chain.shoulderPivot, receiveShadow: false
        });

        if (armorTier >= 3) {
            const bracerGeo = makeRoundedBox(0.088 * S, 0.076 * S, 0.088 * S, 0.016 * S, 1, 2.4);
            chain.wristHost.add(makeMesh(`wing_bracer_${side}`, bracerGeo, matMetal));
            bracerGeo.dispose();
        }

        const tipPt = chain.jointPositionsInHub[3];
        if (tipPt) maxWingX = Math.max(maxWingX, Math.abs(tipPt[0]));
    }

    if (armorTier >= 2) {
        const lFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, 0.72, -0.016 * S);
        const pauldronGroup = makeGroup('dragon_relic_pauldron_l');
        pauldronGroup.position.set(...lFrame.pos);
        pauldronGroup.rotation.set(0.18, 0.24, -0.58);
        const plateGeo = bakeConvexEdgeHighlight(makeFaceted(makeCurvedPatch(0.28 * S, 0.24 * S, 0.034 * S, 1.35, 0.65, { segX: 6, segY: 4, oval: 0.3 })));
        pauldronGroup.add(markNamedPart(makeMesh('dragon_pauldron_plate_l', plateGeo, matDarkStone)));
        const trimGeo = makeRoundedBox(0.26 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.2);
        const trimMesh = makeMesh('dragon_pauldron_trim_l', trimGeo, matMetal);
        trimMesh.position.set(0, 0.08 * S, 0.016 * S);
        pauldronGroup.add(trimMesh);
        trimGeo.dispose();
        const relicGemGeo = makeRoundedBox(0.046 * S, 0.062 * S, 0.028 * S, 0.009 * S, 1, 2.2);
        const relicGem = makeMesh('dragon_pauldron_rune_l', relicGemGeo, matRune);
        relicGem.position.set(0, 0, 0.024 * S);
        relicGem.rotation.z = Math.PI * 0.25;
        pauldronGroup.add(relicGem);
        relicGemGeo.dispose();
        bodyPivot.add(pauldronGroup);

        const rFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.08 * S, -1.05, -0.012 * S);
        const shackleGroup = makeGroup('dragon_broken_shackle_r');
        shackleGroup.position.set(...rFrame.pos);
        shackleGroup.rotation.set(...rFrame.rotLongitudinal);
        const cuffGeo = makeRoundedBox(0.068 * S, 0.14 * S, 0.16 * S, 0.014 * S, 1, 2.2);
        shackleGroup.add(makeMesh('dragon_shackle_anchor_r', cuffGeo, matMetal));
        cuffGeo.dispose();
        for (let lk = 0; lk < 3; lk++) {
            const linkGeo = makeRoundedBox(0.028 * S, 0.072 * S, 0.046 * S, 0.008 * S, 1, 2.2);
            const link = makeMesh(`dragon_chain_link_r_${lk}`, linkGeo, matMetal);
            link.position.set(-0.024 * S, -0.075 * S - lk * 0.056 * S, 0);
            link.rotation.y = (lk % 2) * Math.PI * 0.5;
            shackleGroup.add(link);
            linkGeo.dispose();
        }
        bodyPivot.add(shackleGroup);
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matStone, {
        scale: S,
        style: 'terrestrial',
        name: 'dragon_tail',
        zAttach: -L.halfL * 0.82,
        length: 1.48 * S,
        droopY: -0.16 * S,
        rBase: 0.155 * S,
        rMid: 0.095 * S,
        rTip: 0.042 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-24, 28], y: [-38, 38] } });
    }

    const tailTipGeo = armorTier >= 3
        ? bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.18 * S, 0.15 * S, 0.24 * S, 0.032 * S, 1, 2.2, 0.72)))
        : bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.14 * S, 0.075 * S, 0.22 * S, 0.018 * S, 1, 2.2, 0.45)));
    const tailTip = markNamedPart(makeMesh('dragon_tail_tip', tailTipGeo, matDarkStone));
    tailTip.position.set(0, 0, -0.08 * S);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    if (armorTier >= 3) {
        const maceRuneGeo = makeRoundedBox(0.195 * S, 0.042 * S, 0.052 * S, 0.008 * S, 1, 2.2);
        const maceRune = makeMesh('dragon_tail_mace_rune', maceRuneGeo, matRune);
        maceRune.position.set(0, 0, -0.08 * S);
        tailRes.tipBone.add(maceRune);
        maceRuneGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.riderSeatZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.18 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) ? faceRes.jawHost : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.80];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_dragon_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_dragon_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

    const avgLegLen = (frontLegLen + rearLegLen) * 0.5;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            wingSpan: Number((maxWingX * 2).toFixed(4))
        }
    });
}