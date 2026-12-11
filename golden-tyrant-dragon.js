// Asset: golden_tyrant_dragon | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Hero winged quadruped dragon mount with imperial barding, articulated jaw, bat-dragon wings, and 3-bone digitigrade legs.
// Rig: quadruped_creature | Unified hybrid skeleton (<= 40 bones) | 5 presets verified within budget.

export const meta = {
    id: 'golden_tyrant_dragon',
    name: 'Golden Tyrant Dragon',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'winged_flyer'],
    sceneTags: ['dragon', 'mount', 'boss', 'fantasy', 'quadruped', 'winged'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_gold', options: ['imperial_gold', 'obsidian_gilt', 'crimson_emperor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornCrestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        wingFold: { type: 'number', group: 'structure', default: 0.22, min: 0.0, max: 0.70, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Tyrant', values: { colorway: 'imperial_gold', accentColor: '', hornCrestScale: 1.0, wingFold: 0.22, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Drake', values: { colorway: 'imperial_gold', accentColor: '', hornCrestScale: 0.80, wingFold: 0.65, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign War-Wyrm', values: { colorway: 'crimson_emperor', accentColor: '', hornCrestScale: 1.30, wingFold: 0.05, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Solar-Core Night', values: { colorway: 'obsidian_gilt', accentColor: '#FF9E2C', hornCrestScale: 1.10, wingFold: 0.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Raider', values: { colorway: 'crimson_emperor', accentColor: '#00E5FF', hornCrestScale: 1.15, wingFold: 0.45, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dragon_rider_paladin', 'imperial_dragon_lance', 'obsidian_wyvern_roost', 'gilded_treasure_hoard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, blendSeamNormals, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_gold', 'obsidian_gilt', 'crimson_emperor'], 'imperial_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornCrestScale = clamp(options.hornCrestScale, 0.75, 1.35, 1.0);
    const wingFold = clamp(options.wingFold, 0.0, 0.70, 0.22);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hornCrestScale, wingFold, armorTier, nightMode, scale: S });

    const PALETTES = {
        imperial_gold: {
            scale: '#C99532', belly: '#EAD39C', membrane: '#7A2A24', horn: '#3A322C',
            armor: '#E5B84B', darkIron: '#2F343D', leather: '#5A3422', cloth: '#9B242B',
            gum: '#6E2B32', core: '#FF9E2C'
        },
        obsidian_gilt: {
            scale: '#2B303A', belly: '#5C564C', membrane: '#4A2438', horn: '#C9A86A',
            armor: '#D8A846', darkIron: '#1E222A', leather: '#3A2820', cloth: '#2D4F8A',
            gum: '#5A2430', core: '#00E5FF'
        },
        crimson_emperor: {
            scale: '#8E242B', belly: '#D9B47C', membrane: '#4A181C', horn: '#2E2926',
            armor: '#E6B94E', darkIron: '#343840', leather: '#4D2C1D', cloth: '#1F3A68',
            gum: '#6B242C', core: '#FF6B2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_gold;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: 1.62 * S,
        halfL: 0.81 * S,
        chestRx: 0.34 * S,
        chestRy: 0.35 * S,
        hipY: 0.94 * S,
        frontZ: 0.54 * S,
        rearZ: -0.54 * S,
        wingZ: 0.36 * S,
        saddleZ: -0.04 * S,
        headLen: 0.52 * S,
        neckH: 0.62 * S,
        neckFwd: 0.42 * S,
        humerusLen: 0.46 * S,
        radiusLen: 0.56 * S,
        manusLen: 0.66 * S,
        tailLen: 1.18 * S
    });

    const matScale = makeMat('mat_dragon_scale', 'primary_surface', {
        color: pal.scale, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.66,
        microKind: 'scales', normalScale: 0.72, aoMode: 'warm'
    });
    const matBelly = makeMat('mat_dragon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.08,
        microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matMembrane = makeMat('mat_dragon_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.64, metalness: 0.04,
        microKind: 'leather', side: THREE.DoubleSide
    });
    const matHorn = makeMat('mat_dragon_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.62, metalness: 0.08,
        microKind: 'horn_bone'
    });
    const matArmor = makeMat('mat_dragon_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_dragon_iron', 'metal_hardware', {
        color: pal.darkIron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matLeather = makeMat('mat_dragon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04,
        microKind: 'leather'
    });
    const matCloth = makeMat('mat_dragon_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGum = makeMat('mat_dragon_gum', 'organic_skin', {
        color: pal.gum, roughness: 0.46, metalness: 0.02
    });
    const matCore = makeMat('mat_dragon_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_tyrant_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A1D18';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE54';
        ctx.lineWidth = w * 0.06;
        ctx.stroke();
        ctx.fillStyle = '#F6D36B';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36);
            ctx.lineTo(cx + Math.cos(a - 0.16) * r * 0.58, cy + Math.sin(a - 0.16) * r * 0.58);
            ctx.lineTo(cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82);
            ctx.lineTo(cx + Math.cos(a + 0.16) * r * 0.58, cy + Math.sin(a + 0.16) * r * 0.58);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.44,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.08,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_gold;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_dragon_scale) matByName.mat_dragon_scale.color.set(p.scale);
        if (matByName.mat_dragon_belly) matByName.mat_dragon_belly.color.set(p.belly);
        if (matByName.mat_dragon_membrane) matByName.mat_dragon_membrane.color.set(p.membrane);
        if (matByName.mat_dragon_horn) matByName.mat_dragon_horn.color.set(p.horn);
        if (matByName.mat_dragon_armor) matByName.mat_dragon_armor.color.set(p.armor);
        if (matByName.mat_dragon_iron) matByName.mat_dragon_iron.color.set(p.darkIron);
        if (matByName.mat_dragon_leather) matByName.mat_dragon_leather.color.set(p.leather);
        if (matByName.mat_dragon_cloth) matByName.mat_dragon_cloth.color.set(p.cloth);
        if (matByName.mat_dragon_core) {
            matByName.mat_dragon_core.color.set(c);
            setDayEmissive(matByName.mat_dragon_core, c, 0.28);
            setNightEmissive(matByName.mat_dragon_core, c, 1.45);
        }
        if (matByName.mat_tyrant_crest_decal) {
            setDayEmissive(matByName.mat_tyrant_crest_decal, c, 0.08);
            setNightEmissive(matByName.mat_tyrant_crest_decal, c, 0.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.90, 0.06 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.08,
        sternalKeel: 0.16,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.12, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('dragon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14 }), matScale));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sWing = torsoSpec.evalAtZ(L.wingZ);

    // Muscular scapula & haunch transition masses
    bodyPivot.updateMatrixWorld(true);
    for (const [tag, zPos, sSlice, rBlob] of [['scapula', L.frontZ * 0.96, sFront, 0.155 * S], ['haunch', L.rearZ * 0.96, sRear, 0.165 * S]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mGeo = makeSmoothBlob(rBlob, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.68, scaleY: 1.08, scaleZ: 1.18, seed: sgn > 0 ? 11 : 17 });
            const mMesh = makeMesh(`dragon_${tag}_${side}`, mGeo, matScale);
            mMesh.position.set(sgn * (sSlice.rx * 0.66), sSlice.cy - sSlice.ry * 0.10, zPos);
            bodyPivot.add(mMesh);
            mMesh.updateMatrixWorld(true);
            blendSeamNormals(mMesh, mMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.08 * S);
        }
    }

    // Ventral armored belly scutes strictly inside [-0.76 * halfL, +0.76 * halfL]
    for (let i = 0; i < 6; i++) {
        const zScute = (-0.64 + i * 0.256) * L.halfL;
        const sl = torsoSpec.evalAtZ(zScute);
        const scuteW = sl.rx * 1.16;
        const scuteH = 0.17 * S;
        const scuteGeo = makeCurvedPatch(scuteW, scuteH, 0.018 * S, 1.35 / Math.max(0.2, S), 0.35, { segX: 6, segY: 3, oval: 0.25 });
        const scuteMesh = makeMesh(`dragon_belly_scute_${i}`, scuteGeo, matBelly);
        scuteMesh.position.set(0, sl.botY + 0.008 * S, zScute);
        scuteMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(scuteMesh);
    }

    // Dorsal ridge spines strictly outside rider seat zone (|z - saddleZ| > 0.20 * S)
    const dorsalSpineZs = [0.44 * S, -0.34 * S, -0.52 * S, -0.68 * S];
    for (const [idx, zSp] of dorsalSpineZs.entries()) {
        const pt = torsoSpec.evalSurfaceAt(zSp, 0, -0.016 * S);
        const hSp = (idx === 0 ? 0.14 : (0.12 - idx * 0.012)) * S * hornCrestScale;
        const spGeo = makeBeveledExtrude(
            [[-0.045 * S, 0], [0.055 * S, 0], [-0.025 * S, hSp], [-0.065 * S, hSp * 0.62]],
            0.022 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
        );
        const spMesh = makeMesh(`dragon_dorsal_spine_${idx}`, spGeo, idx === 0 && armorTier >= 2 ? matArmor : matHorn);
        spMesh.position.set(pt[0], pt[1], pt[2]);
        bodyPivot.add(spMesh);
    }

    // Skinned Neck + Throat Scutes + Dorsal Neck Spines
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.23 * S,
        snoutW: 0.14 * S,
        snoutH: 0.12 * S,
        snoutDrop: 0.024 * S,
        browRidge: 0.18,
        orbitIndent: 0.14,
        cheekboneFlare: 0.16
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matScale, {
        scale: S, name: 'dragon_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.18 * S, rMid: 0.14 * S, rTip: 0.11 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    for (const [idx, u] of [0.22, 0.46, 0.70].entries()) {
        const dInfo = neckRes.evalNeckAt(u, -0.015 * S);
        const hSp = (0.135 - idx * 0.014) * S * hornCrestScale;
        const spGeo = makeBeveledExtrude(
            [[-0.042 * S, 0], [0.048 * S, 0], [-0.032 * S, hSp], [-0.060 * S, hSp * 0.58]],
            0.020 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
        );
        const spMesh = makeMesh(`dragon_neck_spine_${idx}`, spGeo, armorTier >= 2 && idx === 1 ? matArmor : matHorn);
        spMesh.position.set(...dInfo.localPos);
        dInfo.bone.add(spMesh);

        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.006 * S);
        const throatGeo = makeCurvedPatch(0.14 * S, 0.11 * S, 0.014 * S, 2.2 / Math.max(0.2, S), 0.3, { segX: 6, segY: 3, oval: 0.2 });
        const throatMesh = makeMesh(`dragon_throat_scute_${idx}`, throatGeo, matBelly);
        throatMesh.position.set(...vInfo.localPos);
        throatMesh.rotation.set(vInfo.rotX, 0, 0);
        vInfo.bone.add(throatMesh);
    }

    // Head Pivot + Draconic Skull + Articulated Jaw + Tyrant Crown Horns
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 38], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.18, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('dragon_head', makeCreatureHeadLoft(headSpec), matScale));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matScale, primary: matScale, trim: matHorn, horn: matHorn, nostril: matDarkIron, trimDark: matDarkIron, gum: matGum, teeth: matBelly },
        {
            faceHost: headOffset, archetypeRole: 'draconic',
            irisColor: coreHex, pupilShape: 'slit',
            hasArticulatedJaw: true, fangPairs: 2, browFierceness: 0.88, attachCorrectives: true
        }
    );

    // Swept Tyrant Primary Horns (asymmetric battle-gilded band on left horn) + Cheek Spikes
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hLen = (side === 'l' ? 0.92 : 1.0) * hornCrestScale;
        const basePt = evalCreatureHeadPoint(headSpec, 0.20, sgn * 34, -0.018 * S);
        const pts = [
            basePt,
            [basePt[0] + sgn * 0.08 * S * hLen, basePt[1] + 0.11 * S * hLen, basePt[2] - 0.12 * S * hLen],
            [basePt[0] + sgn * 0.15 * S * hLen, basePt[1] + 0.20 * S * hLen, basePt[2] - 0.28 * S * hLen],
            [basePt[0] + sgn * 0.18 * S * hLen, basePt[1] + 0.30 * S * hLen, basePt[2] - 0.42 * S * hLen]
        ];
        const hornGeo = makeTaperedTube(pts, [0.044 * S, 0.032 * S, 0.020 * S, 0.006 * S], 10, 7);
        headOffset.add(markNamedPart(makeMesh(`dragon_horn_${side}`, hornGeo, matHorn)));

        if (side === 'l') {
            const bandGeo = makeTaperedTube([pts[1], pts[2]], [0.038 * S, 0.030 * S], 4, 8);
            headOffset.add(makeMesh('dragon_horn_gold_band_l', bandGeo, matArmor));
        }

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.26, sgn * 98, -0.014 * S);
        const cPts = [
            cheekPt,
            [cheekPt[0] + sgn * 0.07 * S * hornCrestScale, cheekPt[1] - 0.01 * S, cheekPt[2] - 0.09 * S * hornCrestScale],
            [cheekPt[0] + sgn * 0.12 * S * hornCrestScale, cheekPt[1] + 0.02 * S, cheekPt[2] - 0.18 * S * hornCrestScale]
        ];
        headOffset.add(makeMesh(`dragon_cheek_horn_${side}`, makeTaperedTube(cPts, [0.026 * S, 0.017 * S, 0.005 * S], 6, 6), matHorn));
    }

    // Forehead Solar Crown Gem & Optional Imperial Chamfron
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.86, clearance: 0.012 * S, spanAngleDeg: 72, thickness: 0.016 * S, crestHeight: 0.022 * S
        });
        headOffset.add(markNamedPart(makeMesh('dragon_chamfron', chamfronGeo, matArmor)));
    }
    const browPt = evalCreatureHeadPoint(headSpec, 0.34, 0, (armorTier >= 2 ? 0.056 : 0.014) * S);
    const browGem = makeMesh('dragon_brow_gem', makeRoundedBox(0.040 * S, 0.044 * S, 0.026 * S, 0.010 * S, 1, 2.4), matCore);
    browGem.position.set(...browPt);
    headOffset.add(browGem);

    // Quadruped 3-Bone Digitigrade Legs + Reptile Talons + Optional Leg Greaves
    const deg = Math.PI / 180;
    const legDrops = { f: L.hipY - 0.08 * S, r: L.hipY - 0.08 * S };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 12 : -20;
        const lowerX = isFront ? -16 : 42;
        const ankleX = isFront ? 4 : -22;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.065 * S) / Math.max(0.6, cosSum);
        legDrops[prefix] = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matScale, {
                digitigrade: true,
                upperLen: totalDrop * 0.42, lowerLen: totalDrop * 0.36, tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.125 : 0.135) * S, rJoint: 0.082 * S, rEnd: 0.062 * S,
                radialSeg: 10, rings: 12, chubbyFlare: 0.18,
                profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const talon = makeSculptedPawOrHoof(`talon_${prefix}${side}`, 'reptile_talon', {
                primary: matScale, claw: matHorn, pad: matDarkIron
            }, { scale: S * 1.08 });
            talon.position.set(...leg.footLocalPos);
            talon.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(talon);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
                    clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                const greave = makeMesh(`dragon_greave_${prefix}${side}`, greaveGeo, matArmor);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    // Bat-Dragon Articulated Wings (Scapula-Anchored + Skinned Membrane + Non-Duplicated Finger Spars)
    const sFlank = torsoSpec.evalAtZ(L.rearZ * 0.65);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S * 1.08,
            scapulaPos: [sgn * (sWing.rx * 0.76), sWing.topY - 0.05 * S, L.wingZ],
            flankAnchorInHub: [sgn * (sFlank.rx * 0.80), sFlank.cy + 0.02 * S, L.rearZ * 0.65],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });

        registerJoint(chain.shoulderPivot, {
            role: 'wing_flap', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 25], y: [-35, 35], z: sgn > 0 ? [-45, 55] : [-55, 45] }
        });
        registerJoint(chain.elbowPivot, {
            role: 'wing_fold', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-50, 50], z: [-35, 35] }
        });
        registerJoint(chain.wristPivot, {
            role: 'wing_tip', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-40, 40], z: [-30, 30] }
        });

        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.056 * S, 0.044 * S], matScale, {
            embed: 0.02 * S, radialSeg: 7, parent: chain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.044 * S, 0.032 * S], matScale, {
            embed: 0.02 * S, radialSeg: 7, parent: chain.elbowHost
        });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.030 * S, 0.012 * S], matScale, {
            embed: 0.015 * S, radialSeg: 6, parent: chain.wristHost
        });

        const thumbClaw = makeMesh(`wing_thumb_claw_${side}`, makeTaperedTube(
            [[0, 0, 0], [sgn * 0.03 * S, 0.06 * S, 0.07 * S], [sgn * 0.04 * S, 0.11 * S, 0.12 * S]],
            [0.024 * S, 0.016 * S, 0.005 * S], 5, 6
        ), matHorn);
        chain.wristHost.add(thumbClaw);

        for (const [fIdx, spar] of chain.fingerSparsInWrist.entries()) {
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`wing_finger_${side}_${fIdx}`, spar.start, spar.end, [0.018 * S, 0.007 * S], matHorn, {
                embedA: 0.015 * S, embedB: 0.004 * S, radialSeg: 5, parent: chain.wristHost
            });
        }

        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyPivot, segU: 14, segV: 10,
            scallopDepth: 0.22, camber: 0.036, billow: 0.024,
            curvesInRootBoneSpace: true, receiveShadow: false
        });

        if (armorTier >= 3) {
            const pGeo = makeCurvedPatch(0.22 * S, 0.24 * S, 0.020 * S, 2.0 / Math.max(0.2, S), 1.4 / Math.max(0.2, S), { segX: 6, segY: 4, oval: 0.3 });
            const pauldron = makeMesh(`wing_pauldron_${side}`, pGeo, matArmor);
            pauldron.position.set(sgn * 0.04 * S, 0.05 * S, 0.01 * S);
            pauldron.rotation.set(0.25, sgn * 0.55, sgn * -0.40);
            chain.shoulderHost.add(pauldron);
        }
    }

    // Skinned Muscular Tail + Spade Crest & Optional Sovereign Tail Blade
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matScale, {
        scale: S, style: 'terrestrial', name: 'dragon_tail',
        length: L.tailLen, droopY: -0.14 * S,
        rBase: 0.135 * S, rMid: 0.082 * S, rTip: 0.028 * S,
        boneCount: 3, bonePrefix: 'tail', tubularSeg: 14, radialSeg: 8
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 32], y: [-40, 40] }
        });
    }
    const spadeGeo = makeBeveledExtrude(
        [[0, 0], [0.095 * S, -0.11 * S], [0.065 * S, -0.25 * S], [0, -0.34 * S], [-0.065 * S, -0.25 * S], [-0.095 * S, -0.11 * S]],
        0.024 * S, 0.006 * S, { axis: 'y', bevelSegments: 1 }
    );
    const tailSpade = makeMesh('dragon_tail_spade', spadeGeo, armorTier >= 3 ? matArmor : matHorn);
    tailSpade.position.set(0, 0, 0);
    tailRes.tipBone.add(tailSpade);

    // Optional Imperial Saddle, Bedroll, Chest Breastplate & Crest Medallion
    if (armorTier >= 1) {
        const saddlePad = markNamedPart(makeMesh('dragon_saddle_pad', makeConformedSaddlePad(
            torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.18 * S, { thickness: 0.024 * S, spanAngleDeg: 108 }
        ), matLeather));
        bodyPivot.add(saddlePad);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.18 * S, 0, 0.028 * S);
        const cantle = makeMesh('dragon_saddle_cantle', makeRoundedBox(0.28 * S, 0.10 * S, 0.06 * S, 0.018 * S, 1, 2.4), matArmor);
        cantle.position.set(cantlePt[0], cantlePt[1] + 0.03 * S, cantlePt[2]);
        cantle.rotation.x = -0.22;
        bodyPivot.add(cantle);

        buildSaddleBedroll('dragon_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.72, Math.PI, 0.014 * S);
        const breastplate = markNamedPart(makeMesh('dragon_breastplate', makeRoundedBox(0.32 * S, 0.26 * S, 0.07 * S, 0.020 * S, 2, 2.3, 1.15), matArmor));
        breastplate.position.set(0, chestPt[1] + 0.16 * S, L.halfL * 0.84);
        breastplate.rotation.x = 0.26;
        bodyPivot.add(breastplate);
        mountSurfaceDecal('dragon_chest_crest', breastplate, matCrestDecal, [0.16 * S, 0.16 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // Standard Mount Sockets & Swinging Stirrup Pivots
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.038 : 0.018) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.015 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (armorTier >= 1) {
            const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.022 * S, 0.28 * S, 0.036 * S, 0.006 * S, 1, 2.4), matLeather);
            strap.position.set(0, -0.14 * S, 0);
            stPivot.add(strap);
            const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.026 * S, 0.09 * S, 0.088 * S, 0.012 * S, 1, 2.4), matArmor);
            iron.position.set(0, -0.31 * S, 0);
            stPivot.add(iron);
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.08 * S, -0.03 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.03 * S), sMid.cy + 0.04 * S, L.saddleZ - 0.16 * S], [0, sgn * Math.PI * 0.5, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addSocket('head_top', headOffset, [0, 0.18 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawHost) || headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) || [0, -0.05 * S, L.headLen * 0.84];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_dragon_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_dragon_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    const effectiveWingSpan = (L.humerusLen + L.radiusLen + L.manusLen) * 2 * (1 - wingFold * 0.45) + sWing.rx * 1.5;

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legDrops.f + legDrops.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legDrops.f.toFixed(4)),
            rearLegLength: Number(legDrops.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.36 * S).toFixed(4)),
            wingSpan: Number(effectiveWingSpan.toFixed(4))
        }
    });
}