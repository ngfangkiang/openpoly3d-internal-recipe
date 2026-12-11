// Asset: obsidian_gargoyle_hound | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Winged gothic obsidian guardian hound with bat-dragon membrane wings, articulated jaw, and modular iron barding.
export const meta = {
    id: 'obsidian_gargoyle_hound',
    name: 'Obsidian Gargoyle Hound',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_guardian', 'equippable_sockets'],
    sceneTags: ['gargoyle', 'hound', 'obsidian', 'gothic', 'fantasy', 'quadruped', 'winged'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'basalt_arcane', 'alabaster_sanctum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.18, min: 1.04, max: 1.34, step: 0.06 },
        wingFold: { type: 'number', group: 'structure', default: 0.25, min: 0.0, max: 0.85, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Sentinel', values: { colorway: 'obsidian_ember', accentColor: '', bodyLength: 1.18, wingFold: 0.25, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Perched Gargoyle', values: { colorway: 'obsidian_ember', accentColor: '', bodyLength: 1.04, wingFold: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Alpha', values: { colorway: 'basalt_arcane', accentColor: '', bodyLength: 1.34, wingFold: 0.05, armorTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Magma Awakened', values: { colorway: 'obsidian_ember', accentColor: '#FF5A1F', bodyLength: 1.22, wingFold: 0.15, armorTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sanctum Marble Hound', values: { colorway: 'alabaster_sanctum', accentColor: '#00E5FF', bodyLength: 1.12, wingFold: 0.65, armorTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['gothic_cathedral_gate', 'obsidian_runeblade', 'iron_brazier_stand', 'gargoyle_perch_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeStrutBetween, makeRoundedBox, makeBeveledExtrude, makeCurvedPatch,
        makeSmoothBlob, makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'basalt_arcane', 'alabaster_sanctum'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.04, 1.34, 1.18);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.25);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingFold, armorTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_ember: {
            stone: '#2B303A',
            underbelly: '#444B59',
            membrane: '#232630',
            horn: '#1B1E25',
            iron: '#626B7A',
            brass: '#C49347',
            ember: '#FF7A24'
        },
        basalt_arcane: {
            stone: '#363C4A',
            underbelly: '#566073',
            membrane: '#272D3D',
            horn: '#212633',
            iron: '#7B8799',
            brass: '#B8C4D4',
            ember: '#9E4BFF'
        },
        alabaster_sanctum: {
            stone: '#CBC7BE',
            underbelly: '#E3DFD6',
            membrane: '#8E8A84',
            horn: '#4E4B49',
            iron: '#4C535E',
            brass: '#D4A24C',
            ember: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.255 * S,
        chestRy: 0.275 * S,
        hipY: 0.68 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        seatZ: -0.04 * S,
        wingZ: bodyLength * 0.21 * S,
        shackleZ: -0.18 * S,
        headLen: 0.42 * S,
        neckH: 0.36 * S,
        neckFwd: 0.26 * S,
        wingHumerus: 0.34 * S,
        wingRadius: 0.44 * S,
        wingManus: 0.46 * S
    });

    const matStone = makeMat('mat_gargoyle_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matUnderbelly = makeMat('mat_gargoyle_underbelly', 'secondary_trim', {
        color: pal.underbelly, roughness: 0.74, metalness: 0.03, microKind: 'hide_wrinkle'
    });
    const matMembrane = makeMat('mat_gargoyle_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.72, metalness: 0.02, microKind: 'leather', side: THREE.DoubleSide
    });
    const matHorn = makeMat('mat_gargoyle_horn', 'organic_skin', {
        color: pal.horn, roughness: 0.40, metalness: 0.08, microKind: 'horn_bone'
    });
    const matIron = makeMat('mat_gargoyle_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_gargoyle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matEmber = makeMat('mat_gargoyle_ember', 'emissive_core', {
        color: emberHex, roughness: 0.12, metalness: 0.10,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_gargoyle_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#1D2028';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = emberHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.56);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.18);
        ctx.lineTo(cx, cy + r * 0.54);
        ctx.lineTo(cx - r * 0.42, cy + r * 0.18);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.04, r * 0.15, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.20,
        emissive: emberHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.12,
        nightEmissive: emberHex, nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_gargoyle_stone) matByName.mat_gargoyle_stone.color.set(p.stone);
        if (matByName.mat_gargoyle_underbelly) matByName.mat_gargoyle_underbelly.color.set(p.underbelly);
        if (matByName.mat_gargoyle_membrane) matByName.mat_gargoyle_membrane.color.set(p.membrane);
        if (matByName.mat_gargoyle_horn) matByName.mat_gargoyle_horn.color.set(p.horn);
        if (matByName.mat_gargoyle_iron) matByName.mat_gargoyle_iron.color.set(p.iron);
        if (matByName.mat_gargoyle_brass) matByName.mat_gargoyle_brass.color.set(p.brass);
        if (matByName.mat_gargoyle_ember) {
            matByName.mat_gargoyle_ember.color.set(eHex);
            setDayEmissive(matByName.mat_gargoyle_ember, eHex, 0.28);
            setNightEmissive(matByName.mat_gargoyle_ember, eHex, 1.45);
        }
        if (matByName.mat_gargoyle_crest_decal) {
            setDayEmissive(matByName.mat_gargoyle_crest_decal, eHex, 0.12);
            setNightEmissive(matByName.mat_gargoyle_crest_decal, eHex, 0.85);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.90, 0.045 * S, {
        dorsalRidge: 0.075,
        sternalKeel: 0.16,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.15, ribFluting: 0.06, flankTuck: 0.13, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('hound_torso', torsoSpec.makeTorsoGeo(), matStone));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.seatZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Muscular scapula & haunch volumes blended into static body_pivot torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.65, scaleY: 1.05, scaleZ: 1.15, seed: sgn > 0 ? 11 : 17 });
        const scapMesh = makeMesh(`hound_scapula_${side}`, scapGeo, matStone);
        scapMesh.position.set(sgn * (sFront.rx * 0.76), sFront.cy + sFront.ry * 0.12, L.frontZ - 0.02 * S);
        bodyPivot.add(scapMesh);
        scapMesh.updateMatrix();
        blendSeamNormals(scapMesh, scapMesh.matrix, torsoMesh, torsoMesh.matrix, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.68, scaleY: 1.08, scaleZ: 1.22, seed: sgn > 0 ? 23 : 29 });
        const haunchMesh = makeMesh(`hound_haunch_${side}`, haunchGeo, matStone);
        haunchMesh.position.set(sgn * (sRear.rx * 0.74), sRear.cy + sRear.ry * 0.06, L.rearZ + 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchMesh.updateMatrix();
        blendSeamNormals(haunchMesh, haunchMesh.matrix, torsoMesh, torsoMesh.matrix, 0.06 * S);
    }

    // Ventral countershaded ribbed stone belly scutes strictly inside [-0.72*halfL, +0.72*halfL]
    for (let i = 0; i < 4; i++) {
        const frac = -0.60 + i * 0.42;
        const zScute = L.halfL * frac;
        const sSlice = torsoSpec.evalAtZ(zScute);
        const scuteW = sSlice.rx * 1.15;
        const scuteL = L.halfL * 0.36;
        const scuteGeo = makeCurvedPatch(scuteW, scuteL, 0.016 * S, 1.35 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.25 });
        const scuteMesh = makeMesh(`hound_belly_scute_${i}`, scuteGeo, matUnderbelly);
        scuteMesh.position.set(0, sSlice.botY + 0.008 * S, zScute);
        scuteMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(scuteMesh);
    }

    // Dorsal obsidian spine plates (strictly respecting rider_seat exclusion |z - L.seatZ| <= 0.14 * S)
    const dorsalZList = [L.halfL * 0.56, L.halfL * 0.34, -L.halfL * 0.46, -L.halfL * 0.68];
    const spinePts = [[-0.024 * S, 0], [0.024 * S, 0], [0.009 * S, 0.075 * S], [-0.018 * S, 0.055 * S]];
    for (const [idx, zSp] of dorsalZList.entries()) {
        if (Math.abs(zSp - L.seatZ) <= 0.14 * S) continue;
        const pt = torsoSpec.evalSurfaceAt(zSp, 0, -0.012 * S);
        const hScale = idx < 2 ? 1.15 : 0.90;
        const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(spinePts, 0.024 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 })), 0.12);
        const spMesh = makeMesh(`hound_dorsal_spine_${idx}`, spGeo, matHorn);
        spMesh.position.set(pt[0], pt[1], pt[2]);
        spMesh.scale.set(1, hScale, 1);
        spMesh.rotation.set(-0.22 + (rand() - 0.5) * 0.06, 0, (rand() - 0.5) * 0.05);
        bodyPivot.add(spMesh);

        if (armorTier >= 2) {
            const coreGeo = makeFaceted(makeRoundedBox(0.016 * S, 0.036 * S * hScale, 0.024 * S, 0.004 * S, 1, 2.2));
            const coreMesh = makeMesh(`hound_dorsal_ember_${idx}`, coreGeo, matEmber);
            coreMesh.position.set(pt[0], pt[1] + 0.026 * S * hScale, pt[2] - 0.004 * S);
            bodyPivot.add(coreMesh);
        }
    }

    // ArmorTier 3: Rear croup obsidian crystal cluster (outside seat exclusion)
    if (armorTier >= 3) {
        const croupZ = -L.halfL * 0.58;
        const croupPt = torsoSpec.evalSurfaceAt(croupZ, 0, -0.010 * S);
        for (const [ci, cx] of [-0.055 * S, 0.055 * S].entries()) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.022 * S, 0.012 * S], [0.018 * S, 0.068 * S], [0, 0.095 * S]
            ], 6)), 0.14);
            const cMesh = makeMesh(`hound_croup_crystal_${ci}`, cGeo, matEmber);
            cMesh.position.set(croupPt[0] + cx, croupPt[1] - 0.015 * S, croupPt[2]);
            cMesh.rotation.set(-0.35, 0, cx > 0 ? -0.32 : 0.32);
            bodyPivot.add(cMesh);
        }
    }

    // Hero Asymmetric Accent #1: Broken forged-iron guardian shackle & chain on right rear flank (armorTier >= 1)
    if (armorTier >= 1) {
        const shackleFrame = torsoSpec.evalSurfaceFrameAt(L.shackleZ, -Math.PI * 0.44, -0.010 * S);
        const shackleGroup = makeBoneOffset(bodyPivot, 'hound_flank_shackle_grp', shackleFrame.rotLongitudinal, shackleFrame.pos, { isPreview: false });
        const anchorPlate = makeMesh('hound_shackle_plate', makeRoundedBox(0.065 * S, 0.022 * S, 0.075 * S, 0.006 * S, 2, 2.3), matIron);
        shackleGroup.add(anchorPlate);
        const linkGeo = makeLatheProfile([
            [0, -0.024 * S], [0.018 * S, -0.020 * S], [0.022 * S, 0], [0.018 * S, 0.020 * S], [0, 0.024 * S]
        ], 8, [1.0, 1.0, 0.45]);
        for (let li = 0; li < 3; li++) {
            const link = makeMesh(`hound_shackle_chain_${li}`, linkGeo, matIron);
            link.position.set(0, 0.018 * S + li * 0.022 * S, -0.015 * S - li * 0.032 * S);
            link.rotation.set(0.35, li % 2 === 0 ? 0 : Math.PI * 0.5, 0.18 * li);
            shackleGroup.add(link);
        }
    }

    // Neck & Head
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: 0.22 * S,
        craniumH: 0.21 * S,
        snoutW: 0.115 * S,
        snoutH: 0.105 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.024 * S,
        cheekboneFlare: 0.018 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matStone, {
        scale: S,
        name: 'hound_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56,
        rMid: L.chestRy * 0.44,
        rTip: L.chestRy * 0.35,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Dorsal neck obsidian ridge plates via evalNeckAt (never on tipBone)
    for (const [ni, uVal] of [0.24, 0.50, 0.72].entries()) {
        const nInfo = neckRes.evalNeckAt(uVal, 0.006 * S);
        const nSpGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(spinePts, 0.020 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 })), 0.12);
        const nSp = makeMesh(`hound_neck_spine_${ni}`, nSpGeo, matHorn);
        nSp.position.set(...nInfo.localPos);
        nSp.scale.set(0.9, 0.85 + ni * 0.12, 0.9);
        nSp.rotation.set(-0.35, 0, 0);
        nInfo.bone.add(nSp);
    }

    // Ventral throat stone scutes via evalNeckSurfaceAt(u, Math.PI, offset)
    for (const [ti, uVal] of [0.28, 0.56].entries()) {
        const tInfo = neckRes.evalNeckSurfaceAt(uVal, Math.PI, 0.004 * S);
        const tGeo = makeCurvedPatch(0.11 * S, 0.075 * S, 0.014 * S, 2.2 / S, 0.3 / S, { segX: 6, segY: 3, oval: 0.25 });
        const tMesh = makeMesh(`hound_throat_scute_${ti}`, tGeo, matUnderbelly);
        tMesh.position.set(...tInfo.localPos);
        tMesh.rotation.set(tInfo.rotX, 0, 0);
        tInfo.bone.add(tMesh);
    }

    // ArmorTier >= 1: Spiked gothic iron guardian collar + circular rune medallion with canvas decal
    if (armorTier >= 1) {
        const collarInfo = neckRes.evalNeckAt(0.34, 0);
        const rCollar = collarInfo.radius + 0.016 * S;
        const collarPts = [];
        for (let a = 0; a <= 16; a++) {
            const th = (a / 16) * Math.PI * 2;
            collarPts.push([Math.cos(th) * rCollar, 0, Math.sin(th) * rCollar]);
        }
        const collarMesh = markNamedPart(makeMesh('hound_iron_collar', makeTaperedTube(collarPts, 0.024 * S, 20, 8, { closed: true, profile: 'd_trim' }), matIron));
        collarMesh.position.set(collarInfo.localPos[0], collarInfo.localPos[1] - collarInfo.radius * 0.55, collarInfo.localPos[2]);
        collarMesh.rotation.set(0.45, 0, 0);
        collarInfo.bone.add(collarMesh);

        for (let si = 0; si < 6; si++) {
            const ang = (si / 6) * Math.PI * 2 + 0.25;
            const studGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0], [0.016 * S, 0.006 * S], [0, 0.042 * S]
            ], 6)), 0.14);
            const stud = makeMesh(`hound_collar_spike_${si}`, studGeo, matBrass);
            stud.position.set(Math.cos(ang) * (rCollar + 0.008 * S), 0, Math.sin(ang) * (rCollar + 0.008 * S));
            stud.rotation.set(Math.sin(ang) * Math.PI * 0.5, 0, -Math.cos(ang) * Math.PI * 0.5);
            collarMesh.add(stud);
        }

        const rMedallion = 0.046 * S;
        const medGeo = makeLatheProfile([
            [0, -0.010 * S], [rMedallion, -0.010 * S], [rMedallion * 1.04, 0], [rMedallion * 0.94, 0.012 * S], [0, 0.012 * S]
        ], 16);
        const medMesh = markNamedPart(makeMesh('hound_collar_medallion', medGeo, matBrass));
        medMesh.position.set(0, -0.015 * S, rCollar + 0.018 * S);
        medMesh.rotation.set(Math.PI * 0.5, 0, 0);
        collarMesh.add(medMesh);

        const decalDiam = rMedallion * 2 * 0.86;
        mountSurfaceDecal('hound_medallion_crest', medMesh, matMedallionDecal, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
        });
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-48, 48], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('hound_head', makeCreatureHeadLoft(headSpec), matStone));
    headOffset.add(headMesh);

    const facial = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matStone, primary: matStone, trim: matUnderbelly, horn: matHorn, trimDark: matUnderbelly
    }, {
        faceHost: headOffset,
        archetypeRole: 'canine_fox',
        irisColor: emberHex,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        fangPairs: 2,
        browFierceness: 0.72,
        attachCorrectives: true
    });

    // Pointed gargoyle hound ears (cupped, thin depth <= 0.016 * S)
    const earPts = [[0, 0], [0.044 * S, 0.025 * S], [0.032 * S, 0.125 * S], [0, 0.185 * S], [-0.034 * S, 0.115 * S], [-0.040 * S, 0.020 * S]];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.24, sgn * 56, -0.012 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));
        const earMesh = makeMesh(`hound_ear_${side}`, makeBeveledExtrude(earPts, 0.013 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }), matStone);
        earMesh.rotation.set(-0.28, sgn * 0.42, -sgn * 0.36);
        earPivot.add(earMesh);
        const earInner = makeMesh(`hound_ear_inner_${side}`, makeBeveledExtrude(earPts, 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }), matUnderbelly);
        earInner.scale.set(0.68, 0.72, 1.0);
        earInner.position.set(0, 0.012 * S, 0.007 * S);
        earMesh.add(earInner);
    }

    // Swept-back obsidian gargoyle horns (Hero Asymmetric Accent #2: left horn chipped at tip)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isChipped = side === 'l';
        const hornBase = evalCreatureHeadPoint(headSpec, 0.30, sgn * 32, -0.016 * S);
        const hornPts = isChipped
            ? [[0, 0, 0], [sgn * 0.035 * S, 0.065 * S, -0.055 * S], [sgn * 0.062 * S, 0.115 * S, -0.125 * S]]
            : [[0, 0, 0], [sgn * 0.038 * S, 0.072 * S, -0.060 * S], [sgn * 0.075 * S, 0.145 * S, -0.155 * S], [sgn * 0.095 * S, 0.195 * S, -0.225 * S]];
        const hornRadii = isChipped ? [0.028 * S, 0.020 * S, 0.014 * S] : [0.028 * S, 0.021 * S, 0.014 * S, 0.005 * S];
        const hornMesh = markNamedPart(makeMesh(`hound_horn_${side}`, bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(hornPts, hornRadii, 12, 7)), 0.14), matHorn));
        hornMesh.position.set(...hornBase);
        headOffset.add(hornMesh);

        if (armorTier >= 3 && !isChipped) {
            const ringGeo = makeLatheProfile([
                [0, -0.010 * S], [0.026 * S, -0.010 * S], [0.026 * S, 0.010 * S], [0, 0.010 * S]
            ], 10);
            const ringMesh = makeMesh('hound_horn_ring_r', ringGeo, matBrass);
            ringMesh.position.set(hornBase[0] + sgn * 0.036 * S, hornBase[1] + 0.068 * S, hornBase[2] - 0.058 * S);
            ringMesh.rotation.set(-0.78, 0, -sgn * 0.42);
            headOffset.add(ringMesh);
        }
    }

    // Glowing brow rune gem (cleared above chamfron when armorTier >= 2)
    const browClear = (armorTier >= 2 ? 0.028 : 0.008) * S;
    const browPos = evalCreatureHeadPoint(headSpec, 0.46, 0, browClear);
    const browGem = makeMesh('hound_brow_rune', makeFaceted(makeRoundedBox(0.032 * S, 0.042 * S, 0.018 * S, 0.006 * S, 1, 2.2)), matEmber);
    browGem.position.set(...browPos);
    browGem.rotation.set(-0.48, 0, 0);
    headOffset.add(browGem);

    // ArmorTier >= 2: Conformed gothic iron brow chamfron
    if (armorTier >= 2) {
        const chamfron = markNamedPart(makeMesh('hound_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.26, tEnd: 0.86, clearance: 0.012 * S, thickness: 0.010 * S, spanAngleDeg: 70, crestHeight: 0.008 * S
        }), matIron));
        headOffset.add(chamfron);
    }

    // 4 Digitigrade Quadruped Legs (strictly obeying +X sign law & per-pair floor plant)
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 42;
        const ankleX = isFront ? 4 : -22;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.24;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.20;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matStone, {
                digitigrade: true,
                upperLen: totalDrop * 0.40,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.24,
                rTop: (isFront ? 0.098 : 0.105) * S,
                rJoint: 0.066 * S,
                rEnd: 0.048 * S,
                chubbyFlare: 0.20,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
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
                primary: matStone, claw: matHorn, pad: matUnderbelly
            }, { scale: S * 1.04 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if ((isFront && armorTier >= 2) || (!isFront && armorTier >= 3)) {
                const cuffGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.78,
                    clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                const cuffMesh = makeMesh(`hound_cuff_${prefix}${side}`, cuffGeo, matIron);
                leg.lowerAttachFrame.add(cuffMesh);
            }
        }
    }

    // Bat-Dragon Gargoyle Wings via makeBackMountWingChain + makeSkinnedWingMembrane
    let wingSpanEst = 0;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sWing = torsoSpec.evalAtZ(L.wingZ);
        const chain = makeBackMountWingChain(side, bodyPivot, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sWing.rx * 0.68), sWing.cy + sWing.ry * 0.66, L.wingZ],
            humerusLength: L.wingHumerus,
            radiusLength: L.wingRadius,
            manusLength: L.wingManus,
            foldAmount: wingFold
        });

        // Sculpted obsidian wing arm spars
        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.036 * S, 0.026 * S], matHorn, {
            embed: 0.014 * S, radialSeg: 8, parent: chain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.026 * S, 0.020 * S], matHorn, {
            embed: 0.012 * S, radialSeg: 8, parent: chain.elbowHost
        });
        makeStrutBetween(`wing_manus_${side}`, [0, 0, 0], chain.manusEndLocal, [0.020 * S, 0.008 * S], matHorn, {
            embed: 0.010 * S, radialSeg: 7, parent: chain.wristHost
        });

        // Wing wrist thumb claw
        const thumbClawGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.015 * S, 0.010 * S], [0.010 * S, 0.055 * S], [0, 0.088 * S]
        ], 6)), 0.14);
        const thumbClaw = makeMesh(`wing_thumb_claw_${side}`, thumbClawGeo, matHorn);
        thumbClaw.position.set(0, 0.008 * S, 0.012 * S);
        thumbClaw.rotation.set(0.55, 0, -sgn * 0.28);
        chain.wristHost.add(thumbClaw);

        // Finger spars (skip leading edge to prevent duplicate wing_manus)
        for (const [fi, spar] of chain.fingerSparsInWrist.entries()) {
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`wing_finger_${side}_${fi}`, spar.start, spar.end, [0.014 * S, 0.005 * S], matHorn, {
                embedA: 0.010 * S, embedB: 0, radialSeg: 6, parent: chain.wristHost
            });
        }

        makeSkinnedWingMembrane(`wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyPivot,
            scallopDepth: 0.22,
            camber: 0.036,
            billow: 0.024,
            curvesInRootBoneSpace: true,
            segU: 12,
            segV: 8,
            receiveShadow: false
        });

        if (side === 'l') {
            const tipPt = chain.jointPositionsInHub[3];
            wingSpanEst = Math.abs(tipPt[0]) * 2;
        }
    }

    // Spaded Gargoyle Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matStone, {
        scale: S,
        style: 'terrestrial',
        name: 'hound_tail',
        zAttach: -L.halfL * 0.80,
        points: [[0, 0, 0], [0, -0.06 * S, -0.22 * S], [0, 0.04 * S, -0.44 * S], [0, 0.13 * S, -0.62 * S]],
        radii: [0.050 * S, 0.038 * S, 0.028 * S, 0.018 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 32], y: [-40, 40] } });
    }

    // Sculpted obsidian spade tail tip on tailRes.tipBone at [0, 0, 0]
    const spadePts = [[0, 0], [0.062 * S, -0.045 * S], [0, -0.155 * S], [-0.062 * S, -0.045 * S]];
    const spadeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(spadePts, 0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 })), 0.14);
    const spadeMesh = markNamedPart(makeMesh('hound_tail_spade', spadeGeo, matHorn));
    spadeMesh.rotation.set(0.32, 0, 0);
    tailRes.tipBone.add(spadeMesh);

    const spadeEmber = makeMesh('hound_tail_ember', makeFaceted(makeRoundedBox(0.022 * S, 0.024 * S, 0.052 * S, 0.004 * S, 1, 2.2)), matEmber);
    spadeEmber.position.set(0, 0, -0.058 * S);
    spadeMesh.add(spadeEmber);

    // Standard Quadruped Sockets & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.seatZ, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.13 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (facial && facial.jawPivot) ? facial.jawPivot : headOffset;
    const mouthPos = (facial && facial.jawMouthAnchorLocal) ? facial.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_hound_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_hound_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            wingSpan: Number(wingSpanEst.toFixed(4))
        }
    });
}