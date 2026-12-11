// Asset: alchemist_terrarium_chinchilla | Pack: pet_companion | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi chinchilla companion with brass-ribbed glass terrarium backpack, glowing moss flora, and brow goggles.
export const meta = {
    id: 'alchemist_terrarium_chinchilla',
    name: 'Alchemist Terrarium Chinchilla',
    pack: 'pet_companion',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['companion_pet', 'facial_morphs', 'emissive_night_accent'],
    sceneTags: ['pet', 'chinchilla', 'alchemist', 'terrarium', 'kawaii', 'vinyl_chibi', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'silver_moss', options: ['silver_moss', 'violet_amethyst', 'golden_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.23, max: 0.30, step: 0.02 },
        terrariumDome: { type: 'boolean', group: 'structure', default: true },
        hasAlchemistGoggles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terrarium Alchemist', values: { colorway: 'silver_moss', accentColor: '', bodyLength: 0.26, terrariumDome: true, hasAlchemistGoggles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Chinchilla', values: { colorway: 'silver_moss', accentColor: '', bodyLength: 0.23, terrariumDome: false, hasAlchemistGoggles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Botanist Loaf', values: { colorway: 'golden_amber', accentColor: '', bodyLength: 0.30, terrariumDome: true, hasAlchemistGoggles: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Spore Keeper', values: { colorway: 'violet_amethyst', accentColor: '#00E5FF', bodyLength: 0.26, terrariumDome: true, hasAlchemistGoggles: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Goggled Forager', values: { colorway: 'golden_amber', accentColor: '#FF9E2C', bodyLength: 0.28, terrariumDome: false, hasAlchemistGoggles: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alchemist_potion_workbench', 'glowing_herb_terrarium_jar', 'brass_apothecary_lantern', 'cozy_moss_pet_nest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeCurvedPatch,
        makeConformedSaddlePad, makeSkinnedLimb, makeSkinnedTube,
        makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, attachFacialMorphTargets,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['silver_moss', 'violet_amethyst', 'golden_amber'], 'silver_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.23, 0.30, 0.26);
    const terrariumDome = options.terrariumDome !== undefined ? Boolean(options.terrariumDome) : true;
    const hasAlchemistGoggles = options.hasAlchemistGoggles !== undefined ? Boolean(options.hasAlchemistGoggles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, terrariumDome, hasAlchemistGoggles, nightMode, scale: S });

    const PALETTES = {
        silver_moss: {
            coat: '#9BA5B2', mantle: '#7C8796', belly: '#F6F1E7', earInner: '#F0B6BC',
            leather: '#5A3A22', brass: '#D4A24C', moss: '#4E9A4A', soil: '#5B4636',
            mushroom: '#66E8A0', glow: '#48F29B', potion: '#00E5FF', cloth: '#3B7A57'
        },
        violet_amethyst: {
            coat: '#9B92B8', mantle: '#797099', belly: '#F4EFFA', earInner: '#EBB3CB',
            leather: '#4A314C', brass: '#D9A066', moss: '#468C6B', soil: '#4C3D4A',
            mushroom: '#C878FF', glow: '#B85CFF', potion: '#FF3B6B', cloth: '#5C438A'
        },
        golden_amber: {
            coat: '#D2B189', mantle: '#B38E63', belly: '#FFF7E8', earInner: '#F4B8AE',
            leather: '#663B1F', brass: '#CC983C', moss: '#5B9E44', soil: '#5E4732',
            mushroom: '#FFB647', glow: '#FF9E2C', potion: '#48E5C2', cloth: '#9E4638'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.silver_moss;
    const glowHex = resolveHex(accentColor, pal.glow);
    const potionHex = resolveHex(accentColor, pal.potion);

    const L = strictLayout({
        S,
        craniumH: 0.20 * S,
        headLen: 0.205 * S,
        craniumW: 0.232 * S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.098 * S,
        chestRy: 0.094 * S,
        legLen: 0.102 * S,
        hipY: 0.144 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.30 * S,
        rDome: 0.072 * S,
        domeH: 0.108 * S,
        domeZ: -bodyLength * 0.06 * S,
        rEye: 0.029 * S,
        rCoin: 0.020 * S
    });

    const matCoat = makeMat('mat_chin_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.08
    });
    const matMantle = makeMat('mat_chin_mantle', 'organic_skin', {
        color: pal.mantle, roughness: 0.50, metalness: 0.02, aoShadowTint: 'plum_vinyl', airbrushGradient: 0.06
    });
    const matBelly = makeMat('mat_chin_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02, aoShadowTint: 'warm_peach', airbrushGradient: 0.06
    });
    const matEarInner = makeMat('mat_chin_ear_inner', 'organic_skin', {
        color: pal.earInner, roughness: 0.52, metalness: 0.0, aoShadowTint: 'warm_peach'
    });
    const matEye = makeMat('mat_chin_eye', 'glass_clear', { color: '#181B22', roughness: 0.07, metalness: 0.10 });
    const matCatchlight = makeMat('mat_chin_catchlight', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.08, emissive: '#FFFFFF', emissiveIntensity: 0.65
    });
    const matBlush = makeMat('mat_chin_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matNose = makeMat('mat_chin_nose', 'organic_skin', { color: '#E88F9A', roughness: 0.38, metalness: 0.02 });
    const matLeather = makeMat('mat_alch_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_alch_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_alch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSoil = makeMat('mat_terr_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matMoss = makeMat('mat_terr_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoShadowTint: 'warm_peach'
    });
    const matStone = makeMat('mat_terr_stone', 'stone_mineral', {
        color: '#88909C', roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matStem = makeMat('mat_terr_stem', 'organic_skin', { color: '#F3EAD8', roughness: 0.56, metalness: 0.0 });
    const matParchment = makeMat('mat_alch_parchment', 'cloth_accent', {
        color: '#EFE1C2', roughness: 0.76, metalness: 0.02, microKind: 'cloth'
    });
    const matWax = makeMat('mat_alch_wax', 'cloth_accent', { color: '#C93B4B', roughness: 0.36, metalness: 0.04 });
    const matGlass = makeMat('mat_terr_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });
    const matLensBack = makeMat('mat_goggle_lens', 'glass_clear', {
        color: '#2A5A74', roughness: 0.12, metalness: 0.38
    });
    const matGlowFlora = makeMat('mat_terr_glow', 'emissive_core', {
        color: pal.mushroom, roughness: 0.24, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matPotionCore = makeMat('mat_alch_potion', 'emissive_core', {
        color: potionHex, roughness: 0.14, metalness: 0.12,
        emissive: potionHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: potionHex, dayEmissiveIntensity: 0.25,
        nightEmissive: potionHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_alch_medallion_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#66F0B0';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.24);
        ctx.lineTo(cx + w * 0.21, cy + w * 0.16);
        ctx.lineTo(cx - w * 0.21, cy + w * 0.16);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#F2C96B';
        ctx.beginPath();
        ctx.arc(cx, cy + w * 0.02, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ALCH', cx, cy + w * 0.31, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.silver_moss;
        const g = rHex(applied.accentColor, p.glow);
        const pot = rHex(applied.accentColor, p.potion);
        if (matByName.mat_chin_coat) matByName.mat_chin_coat.color.set(p.coat);
        if (matByName.mat_chin_mantle) matByName.mat_chin_mantle.color.set(p.mantle);
        if (matByName.mat_chin_belly) matByName.mat_chin_belly.color.set(p.belly);
        if (matByName.mat_chin_ear_inner) matByName.mat_chin_ear_inner.color.set(p.earInner);
        if (matByName.mat_alch_leather) matByName.mat_alch_leather.color.set(p.leather);
        if (matByName.mat_alch_cloth) matByName.mat_alch_cloth.color.set(p.cloth);
        if (matByName.mat_alch_brass) matByName.mat_alch_brass.color.set(p.brass);
        if (matByName.mat_terr_soil) matByName.mat_terr_soil.color.set(p.soil);
        if (matByName.mat_terr_moss) matByName.mat_terr_moss.color.set(p.moss);
        if (matByName.mat_terr_glow) {
            matByName.mat_terr_glow.color.set(p.mushroom);
            setDayEmissive(matByName.mat_terr_glow, g, 0.22);
            setNightEmissive(matByName.mat_terr_glow, g, 1.45);
        }
        if (matByName.mat_alch_potion) {
            matByName.mat_alch_potion.color.set(pot);
            setDayEmissive(matByName.mat_alch_potion, pot, 0.25);
            setNightEmissive(matByName.mat_alch_potion, pot, 1.35);
        }
        if (matByName.mat_alch_medallion_decal) {
            setNightEmissive(matByName.mat_alch_medallion_decal, g, 0.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.96, 1.00, 0.014 * S, {
        dorsalRidge: 0, sternalKeel: 0, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('chin_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.84);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.86);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.torsoLen * 0.62, 0.008 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const bellyPatch = makeMesh('chin_belly_patch', bellyGeo, matBelly);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.002 * S, 0);
    bodyPivot.add(bellyPatch);
    bellyGeo.dispose();

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.68, L.halfL * 0.56, {
        segZ: 10, segA: 14, spanAngleDeg: 118, thickness: 0.0024 * S, clearance: -0.0004 * S
    });
    bodyPivot.add(makeMesh('chin_dorsal_mantle', mantleGeo, matMantle));
    mantleGeo.dispose();

    const neckPivot = makeBonePivot('neck_pivot', bodyPivot, [0, sFront.cy + sFront.ry * 0.46, L.halfL * 0.72], {
        role: 'neck_joint', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-35, 35], z: [-15, 15] }
    });
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckPivot, [0, 0.058 * S, 0.028 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-45, 45], z: [-20, 20] }
    }));

    const headGeo = makeCreatureHeadLoft({
        stylizedPet: true, headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        cheekFullness: 0.12, snoutProtrude: 0.08, faceFlatten: 0.10
    });
    const headMesh = markNamedPart(makeMesh('chin_head', headGeo, matCoat));
    headPivot.add(headMesh);
    headGeo.dispose();

    const jawPivot = makeBonePivot('jaw_pivot', headPivot, [0, -0.044 * S, L.headLen * 0.34], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 24] }
    });
    const tongueGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.25 });
    const tongueMesh = makeMesh('chin_tongue', tongueGeo, matNose, false);
    tongueMesh.position.set(0, -0.002 * S, 0.012 * S);
    jawPivot.add(tongueMesh);
    tongueGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(L.rEye, 12, 10);
    eyeGeo.scale(0.96, 1.06, 0.52);
    const clBigGeo = new THREE.SphereGeometry(L.rEye * 0.26, 8, 6);
    const clSmallGeo = new THREE.SphereGeometry(L.rEye * 0.12, 6, 6);
    const eyeMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`chin_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        const clA = makeMesh(`chin_eye_cl1_${side}`, clBigGeo, matCatchlight, false);
        clA.position.set(-L.rEye * 0.24, L.rEye * 0.28, L.rEye * 0.42);
        const clB = makeMesh(`chin_eye_cl2_${side}`, clSmallGeo, matCatchlight, false);
        clB.position.set(L.rEye * 0.24, -L.rEye * 0.22, L.rEye * 0.42);
        eyeM.add(clA, clB);
        snapToSurface(eyeM, headMesh, { parent: headPivot, azimuthDeg: sgn * 28, elevationDeg: -3, normalOffset: -L.rEye * 0.18 });
        eyeMeshes[side] = eyeM;
    }
    eyeGeo.dispose(); clBigGeo.dispose(); clSmallGeo.dispose();

    const noseGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.28, scaleY: 0.82, scaleZ: 0.72 });
    const noseMesh = makeMesh('chin_nose', noseGeo, matNose, false);
    snapToSurface(noseMesh, headMesh, { parent: headPivot, azimuthDeg: 0, elevationDeg: -13, normalOffset: 0.001 * S });
    noseGeo.dispose();

    const puffGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.18, scaleY: 0.90, scaleZ: 0.78 });
    for (const sgn of [-1, 1]) {
        const puff = makeMesh(`chin_muzzle_${sgn > 0 ? 'l' : 'r'}`, puffGeo, matBelly);
        snapToSurface(puff, headMesh, { parent: headPivot, azimuthDeg: sgn * 11, elevationDeg: -20, normalOffset: -0.006 * S });
    }
    puffGeo.dispose();

    const blushGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleX: 1.38, scaleY: 0.70, scaleZ: 0.34 });
    const blushMeshes = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bl = makeMesh(`chin_blush_${side}`, blushGeo, matBlush, false);
        bl.userData.aoOccluder = false;
        snapToSurface(bl, headMesh, { parent: headPivot, azimuthDeg: sgn * 41, elevationDeg: -18, normalOffset: -0.001 * S });
        blushMeshes[side] = bl;
    }
    blushGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let wIdx = 0; wIdx < 2; wIdx++) {
            const yOff = (wIdx === 0 ? 0.006 : -0.005) * S;
            const wPts = [
                [sgn * 0.048 * S, -0.032 * S + yOff, 0.082 * S],
                [sgn * 0.088 * S, -0.030 * S + yOff * 1.4, 0.086 * S],
                [sgn * 0.122 * S, -0.036 * S + yOff * 1.8, 0.072 * S]
            ];
            const wGeo = makeTaperedTube(wPts, [0.0022 * S, 0.0015 * S, 0.0008 * S], 6, 5);
            headPivot.add(makeMesh(`chin_whisker_${side}_${wIdx}`, wGeo, matBelly, false));
            wGeo.dispose();
        }
    }

    attachFacialMorphTargets(headMesh, {
        headH: L.craniumH, isPet: true,
        syncMeshes: [
            { mesh: eyeMeshes.l, partRole: 'eye_iris' },
            { mesh: eyeMeshes.r, partRole: 'eye_iris' },
            { mesh: noseMesh, partRole: 'nose' },
            { mesh: blushMeshes.l, partRole: 'blush' },
            { mesh: blushMeshes.r, partRole: 'blush' }
        ]
    });

    const earPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        earPts.push([Math.cos(a) * 0.048 * S, (0.5 + Math.sin(a) * 0.5) * 0.106 * S]);
    }
    const earGeo = makeBeveledExtrude(earPts, 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.018 * S });
    const earInnerPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        earInnerPts.push([Math.cos(a) * 0.031 * S, (0.5 + Math.sin(a) * 0.5) * 0.074 * S]);
    }
    const earInnerGeo = makeBeveledExtrude(earInnerPts, 0.007 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.012 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headPivot, [sgn * 0.076 * S, 0.062 * S, 0.004 * S], {
            role: 'ear_wiggle', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-26, 26] }
        }));
        const tiltZ = side === 'l' ? 0.34 : -0.18;
        const earOff = makeBoneOffset(earPivot, `ear_${side}_off`, [0.06, -sgn * 0.16, tiltZ], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`chin_ear_outer_${side}`, earGeo, matCoat);
        earOuter.position.set(0, -0.018 * S, 0);
        earOff.add(earOuter);
        const earIn = makeMesh(`chin_ear_inner_${side}`, earInnerGeo, matEarInner, false);
        earIn.position.set(0, -0.004 * S, 0.008 * S);
        earOff.add(earIn);
    }
    earGeo.dispose(); earInnerGeo.dispose();

    if (hasAlchemistGoggles) {
        const strapPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            strapPts.push([Math.sin(a) * (L.craniumW * 0.49), 0.056 * S - Math.cos(a) * 0.012 * S, Math.cos(a) * (L.headLen * 0.48)]);
        }
        const gStrapGeo = makeTaperedTube(strapPts, 0.009 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.5 });
        headPivot.add(markNamedPart(makeMesh('alch_goggle_strap', gStrapGeo, matLeather)));
        gStrapGeo.dispose();

        const rimGeo = makeLatheProfile([
            [0.018 * S, -0.011 * S], [0.025 * S, -0.011 * S], [0.027 * S, -0.006 * S],
            [0.027 * S, 0.008 * S], [0.023 * S, 0.011 * S], [0.018 * S, 0.011 * S], [0.018 * S, -0.011 * S]
        ], 14);
        rimGeo.rotateX(Math.PI * 0.5);
        const lensBackGeo = makeLatheProfile([[0, -0.003 * S], [0.0185 * S, -0.003 * S], [0.0185 * S, 0.004 * S], [0, 0.006 * S]], 12);
        lensBackGeo.rotateX(Math.PI * 0.5);
        const lensGlassGeo = makeLatheProfile([[0, 0.005 * S], [0.019 * S, 0.005 * S], [0.015 * S, 0.012 * S], [0, 0.014 * S]], 12);
        lensGlassGeo.rotateX(Math.PI * 0.5);

        const gogglePivot = makeBonePivot('goggle_pivot', headPivot, [0, 0.054 * S, L.headLen * 0.42], {
            role: 'accessory_static', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 25] }
        });
        const goggleOff = makeBoneOffset(gogglePivot, 'goggle_off', [-0.34, 0, 0.09], [0, 0, 0], { isPreview: false });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cup = makeMesh(`alch_goggle_rim_${side}`, rimGeo, matBrass);
            cup.position.set(sgn * 0.032 * S, 0, 0);
            cup.rotation.y = sgn * 0.18;
            goggleOff.add(cup);
            const lBack = makeMesh(`alch_goggle_back_${side}`, lensBackGeo, matLensBack, false);
            lBack.position.copy(cup.position);
            lBack.rotation.copy(cup.rotation);
            goggleOff.add(lBack);
            const lGlass = makeMesh(`alch_goggle_glass_${side}`, lensGlassGeo, matGlass, false);
            lGlass.position.copy(cup.position);
            lGlass.rotation.copy(cup.rotation);
            goggleOff.add(lGlass);
        }
        const bridgeGeo = makeRoundedBox(0.026 * S, 0.009 * S, 0.010 * S, 0.003 * S, 2, 2.2);
        const bridgeMesh = makeMesh('alch_goggle_bridge', bridgeGeo, matBrass);
        bridgeMesh.position.set(0, 0.002 * S, 0.004 * S);
        goggleOff.add(bridgeMesh);

        rimGeo.dispose(); lensBackGeo.dispose(); lensGlassGeo.dispose(); bridgeGeo.dispose();
    }

    const collarPts = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        collarPts.push([Math.sin(a) * 0.086 * S, 0.038 * S - Math.cos(a) * 0.022 * S, L.halfL * 0.64 + Math.cos(a) * 0.074 * S]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.013 * S, 18, 8, { closed: true, profile: 'strap', aspect: 1.35 });
    bodyPivot.add(markNamedPart(makeMesh('alch_collar', collarGeo, matCloth)));
    collarGeo.dispose();

    const coinGeo = makeLatheProfile([
        [0, -0.005 * S], [L.rCoin, -0.005 * S], [L.rCoin * 1.06, 0], [L.rCoin, 0.005 * S], [0, 0.005 * S]
    ], 16);
    coinGeo.rotateX(Math.PI * 0.5);
    const medallion = markNamedPart(makeMesh('alch_medallion', coinGeo, matBrass));
    medallion.position.set(0.016 * S, 0.008 * S, L.halfL * 0.64 + 0.080 * S);
    medallion.rotation.y = 0.18;
    bodyPivot.add(medallion);
    coinGeo.dispose();
    mountSurfaceDecal('alch_medallion_crest', medallion, matMedallionDecal, [L.rCoin * 1.72, L.rCoin * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: medallion
    });

    if (terrariumDome) {
        const sDome = torsoSpec.evalAtZ(L.domeZ);
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.domeZ - 0.072 * S, L.domeZ + 0.068 * S, {
            segZ: 10, segA: 14, spanAngleDeg: 132, thickness: 0.009 * S, clearance: 0.002 * S
        });
        bodyPivot.add(markNamedPart(makeMesh('terr_harness_saddle', saddleGeo, matLeather)));
        saddleGeo.dispose();

        const girthPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            girthPts.push([Math.sin(a) * (sDome.rx + 0.006 * S), sDome.cy + Math.cos(a) * (sDome.ry + 0.006 * S), L.domeZ]);
        }
        const girthGeo = makeTaperedTube(girthPts, 0.010 * S, 20, 6, { closed: true, profile: 'strap', aspect: 1.5 });
        bodyPivot.add(makeMesh('terr_girth_strap', girthGeo, matLeather));
        girthGeo.dispose();

        const buckleGeo = makeRoundedBox(0.010 * S, 0.022 * S, 0.022 * S, 0.003 * S, 2, 2.2);
        const buckleMesh = makeMesh('terr_strap_buckle_l', buckleGeo, matBrass);
        buckleMesh.position.set(sDome.rx + 0.009 * S, sDome.cy - 0.004 * S, L.domeZ);
        bodyPivot.add(buckleMesh);
        buckleGeo.dispose();

        const trayBaseY = sDome.topY - 0.010 * S;
        const trayGeo = makeLatheProfile([
            [0, 0], [L.rDome * 0.94, 0], [L.rDome * 1.06, 0.008 * S],
            [L.rDome * 1.08, 0.022 * S], [L.rDome * 1.02, 0.026 * S], [0, 0.024 * S]
        ], 20);
        const trayMesh = markNamedPart(makeMesh('terr_brass_tray', trayGeo, matBrass));
        trayMesh.position.set(0, trayBaseY, L.domeZ);
        bodyPivot.add(trayMesh);
        trayGeo.dispose();

        const soilGeo = makeSmoothBlob(L.rDome * 0.86, { wSeg: 12, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11 });
        const soilMesh = makeMesh('terr_soil_bed', soilGeo, matSoil);
        soilMesh.position.set(0, trayBaseY + 0.026 * S, L.domeZ);
        bodyPivot.add(soilMesh);
        soilGeo.dispose();

        const mossGeo = makeSmoothBlob(L.rDome * 0.78, { wSeg: 12, hSeg: 8, amp: 0.09, scaleX: 1.02, scaleY: 0.28, scaleZ: 0.98, seed: 23 });
        const mossMesh = makeMesh('terr_moss_mound', mossGeo, matMoss);
        mossMesh.position.set(-0.004 * S, trayBaseY + 0.036 * S, L.domeZ + 0.004 * S);
        bodyPivot.add(mossMesh);
        mossGeo.dispose();

        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.012 * S, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 31 })));
        for (const [idx, px, pz, sc] of [[0, 0.026, 0.022, 1.0], [1, -0.032, 0.016, 0.82]]) {
            const peb = makeMesh(`terr_pebble_${idx}`, pebGeo, matStone);
            peb.position.set(px * S, trayBaseY + 0.042 * S, L.domeZ + pz * S);
            peb.scale.setScalar(sc);
            peb.rotation.set(rand() * 0.2, rand() * 3.1, rand() * 0.2);
            bodyPivot.add(peb);
        }
        pebGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0.001 * S], [0.016 * S, 0.006 * S], [0.011 * S, 0.014 * S], [0, 0.017 * S]
        ], 12);
        const mushSpecs = [
            { x: -0.016, z: 0.010, h: 0.044, sc: 1.05, leanX: -0.006 },
            { x: 0.018, z: -0.014, h: 0.034, sc: 0.80, leanX: 0.005 },
            { x: -0.004, z: -0.024, h: 0.028, sc: 0.68, leanX: -0.003 }
        ];
        for (const [mIdx, ms] of mushSpecs.entries()) {
            const stGeo = makeTaperedTube([
                [ms.x * S, trayBaseY + 0.034 * S, L.domeZ + ms.z * S],
                [(ms.x + ms.leanX * 0.5) * S, trayBaseY + (0.034 + ms.h * 0.55) * S, L.domeZ + ms.z * S],
                [(ms.x + ms.leanX) * S, trayBaseY + (0.034 + ms.h) * S, L.domeZ + ms.z * S]
            ], [0.0048 * S * ms.sc, 0.0036 * S * ms.sc, 0.0028 * S * ms.sc], 8, 6);
            bodyPivot.add(makeMesh(`terr_mush_stem_${mIdx}`, stGeo, matStem));
            stGeo.dispose();

            const cap = makeMesh(`terr_mush_cap_${mIdx}`, capGeo, matGlowFlora, false);
            cap.position.set((ms.x + ms.leanX) * S, trayBaseY + (0.032 + ms.h) * S, L.domeZ + ms.z * S);
            cap.scale.setScalar(ms.sc);
            cap.rotation.z = -ms.leanX * 14;
            bodyPivot.add(cap);
        }
        capGeo.dispose();

        const crysRaw = makeLatheProfile([
            [0, 0], [0.009 * S, 0.002 * S], [0.008 * S, 0.028 * S], [0, 0.042 * S]
        ], 6);
        const crysGeo = bakeConvexEdgeHighlight(makeFaceted(crysRaw));
        crysRaw.dispose();
        for (const [cIdx, cx, cz, rx, rz, sc] of [[0, 0.022, 0.008, 0.14, -0.22, 1.0], [1, 0.030, -0.004, -0.18, -0.36, 0.68]]) {
            const cr = makeMesh(`terr_crystal_${cIdx}`, crysGeo, matGlowFlora, false);
            cr.position.set(cx * S, trayBaseY + 0.036 * S, L.domeZ + cz * S);
            cr.rotation.set(rx, cIdx * 0.8, rz);
            cr.scale.setScalar(sc);
            bodyPivot.add(cr);
        }
        crysGeo.dispose();

        const leafPts = [[0, 0], [0.011 * S, 0.016 * S], [0.007 * S, 0.036 * S], [0, 0.046 * S], [-0.007 * S, 0.036 * S], [-0.011 * S, 0.016 * S]];
        const leafGeo = makeBeveledExtrude(leafPts, 0.003 * S, 0.001 * S, { axis: 'z', cornerRadius: 0.003 * S });
        for (let fIdx = 0; fIdx < 3; fIdx++) {
            const ang = fIdx * 2.15 + 0.5;
            const frond = makeMesh(`terr_fern_${fIdx}`, leafGeo, matMoss);
            frond.position.set(Math.sin(ang) * 0.028 * S, trayBaseY + 0.036 * S, L.domeZ + Math.cos(ang) * 0.026 * S);
            frond.rotation.set(0.42, ang, 0.12 * (fIdx - 1));
            bodyPivot.add(frond);
        }
        leafGeo.dispose();

        const domeGeo = makeLatheProfile([
            [L.rDome * 0.99, 0.018 * S],
            [L.rDome * 1.00, 0.056 * S],
            [L.rDome * 0.92, 0.082 * S],
            [L.rDome * 0.70, 0.100 * S],
            [L.rDome * 0.36, 0.109 * S],
            [0, L.domeH + 0.004 * S]
        ], 22);
        const domeMesh = markNamedPart(makeMesh('terr_glass_dome', domeGeo, matGlass, false));
        domeMesh.position.set(0, trayBaseY, L.domeZ);
        domeMesh.renderOrder = 10;
        bodyPivot.add(domeMesh);
        domeGeo.dispose();

        for (let rIdx = 0; rIdx < 4; rIdx++) {
            const ang = (rIdx * Math.PI * 0.5) + Math.PI * 0.25;
            const ribPts = [
                [Math.sin(ang) * L.rDome * 1.03, trayBaseY + 0.020 * S, L.domeZ + Math.cos(ang) * L.rDome * 1.03],
                [Math.sin(ang) * L.rDome * 1.03, trayBaseY + 0.062 * S, L.domeZ + Math.cos(ang) * L.rDome * 1.03],
                [Math.sin(ang) * L.rDome * 0.78, trayBaseY + 0.098 * S, L.domeZ + Math.cos(ang) * L.rDome * 0.78],
                [Math.sin(ang) * L.rDome * 0.22, trayBaseY + L.domeH + 0.006 * S, L.domeZ + Math.cos(ang) * L.rDome * 0.22]
            ];
            const ribGeo = makeTaperedTube(ribPts, 0.0038 * S, 10, 6);
            bodyPivot.add(makeMesh(`terr_brass_rib_${rIdx}`, ribGeo, matBrass));
            ribGeo.dispose();
        }

        const finialGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.008 * S], [0.014 * S, 0.016 * S], [0.010 * S, 0.026 * S], [0, 0.029 * S]
        ], 14);
        const finialMesh = makeMesh('terr_brass_finial', finialGeo, matBrass);
        finialMesh.position.set(0, trayBaseY + L.domeH + 0.001 * S, L.domeZ);
        bodyPivot.add(finialMesh);
        finialGeo.dispose();

        const vialGlassGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0.003 * S], [0.016 * S, 0.018 * S], [0.008 * S, 0.030 * S], [0.009 * S, 0.038 * S], [0, 0.038 * S]
        ], 14);
        const vialCoreGeo = makeLatheProfile([
            [0, 0.003 * S], [0.012 * S, 0.005 * S], [0.0125 * S, 0.017 * S], [0, 0.018 * S]
        ], 12);
        const corkGeo = makeLatheProfile([
            [0, 0.035 * S], [0.007 * S, 0.035 * S], [0.0085 * S, 0.045 * S], [0, 0.045 * S]
        ], 10);
        const vialGroupX = -(sDome.rx + 0.016 * S);
        const vialGroupY = sDome.cy + 0.002 * S;
        const vialCore = makeMesh('alch_potion_core_r', vialCoreGeo, matPotionCore, false);
        vialCore.position.set(vialGroupX, vialGroupY, L.domeZ + 0.010 * S);
        vialCore.rotation.z = -0.18;
        bodyPivot.add(vialCore);
        const vialOuter = makeMesh('alch_potion_vial_r', vialGlassGeo, matGlass, false);
        vialOuter.position.copy(vialCore.position);
        vialOuter.rotation.copy(vialCore.rotation);
        vialOuter.renderOrder = 11;
        bodyPivot.add(vialOuter);
        const vialCork = makeMesh('alch_potion_cork_r', corkGeo, matLeather);
        vialCork.position.copy(vialCore.position);
        vialCork.rotation.copy(vialCore.rotation);
        bodyPivot.add(vialCork);
        vialGlassGeo.dispose(); vialCoreGeo.dispose(); corkGeo.dispose();

        const scrollGeo = makeLatheProfile([
            [0, -0.026 * S], [0.011 * S, -0.026 * S], [0.011 * S, 0.026 * S], [0, 0.026 * S]
        ], 12);
        scrollGeo.rotateX(Math.PI * 0.5);
        const scrollMesh = makeMesh('alch_scroll_l', scrollGeo, matParchment);
        scrollMesh.position.set(sDome.rx + 0.012 * S, sDome.cy + 0.026 * S, L.domeZ - 0.006 * S);
        scrollMesh.rotation.y = 0.12;
        bodyPivot.add(scrollMesh);
        scrollGeo.dispose();

        const sealGeo = makeSmoothBlob(0.0065 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.65, scaleY: 1.0, scaleZ: 1.0 });
        const sealMesh = makeMesh('alch_scroll_seal_l', sealGeo, matWax, false);
        sealMesh.position.set(sDome.rx + 0.022 * S, sDome.cy + 0.026 * S, L.domeZ - 0.006 * S);
        bodyPivot.add(sealMesh);
        sealGeo.dispose();

        addCollider({
            name: 'col_terrarium_dome', type: 'sphere', parentNode: bodyPivot,
            center: [0, trayBaseY + L.domeH * 0.52, L.domeZ], radius: L.rDome * 1.08, layer: 'creature'
        });
    }

    const pawGeo = makeRoundedBox(0.054 * S, 0.030 * S, 0.062 * S, 0.013 * S, 2, 2.25);
    const legPairLens = { f: L.legLen, r: L.legLen };
    for (const [prefix, zPos] of [['f', L.frontZ], ['r', L.rearZ]]) {
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.35;
        const pairLegLen = Math.max(0.05 * S, L.hipY + originY - 0.024 * S);
        legPairLens[prefix] = pairLegLen;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                upperLen: pairLegLen * 0.55, lowerLen: pairLegLen * 0.45,
                rTop: 0.034 * S, rJoint: 0.028 * S, rEnd: 0.023 * S, chubbyFlare: 0.22, isLeg: true,
                origin: [sgn * (sLeg.rx * 0.62), originY, zPos],
                upperBoneName: `leg_${prefix}${side}_pivot`, lowerBoneName: `shin_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            const paw = makeMesh(`chin_paw_${prefix}${side}`, pawGeo, matBelly);
            paw.position.set(leg.endLocalPos[0], leg.endLocalPos[1] - 0.008 * S, leg.endLocalPos[2] + 0.010 * S);
            leg.lowerBone.add(paw);
        }
    }
    pawGeo.dispose();

    const tailPivot = markNamedPart(makeBonePivot('tail_pivot', bodyPivot, [0, sRear.cy + 0.024 * S, -L.halfL * 0.82], {
        role: 'tail_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 35], y: [-45, 45] }
    }));
    const tailRes = makeSkinnedTube('chin_tail', [
        [0, 0, 0],
        [0, 0.036 * S, -0.068 * S],
        [0, 0.098 * S, -0.088 * S],
        [0, 0.148 * S, -0.052 * S]
    ], [0.028 * S, 0.044 * S, 0.038 * S, 0.024 * S], matCoat, {
        boneCount: 3, bonePrefix: 'tail', parent: tailPivot, tubularSeg: 18, radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-40, 40] } });
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0, 0.032 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.012 * S, sMid.cy + 0.010 * S, L.domeZ], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_pet_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((legPairLens.f + legPairLens.r) * 0.5).toFixed(4)),
            frontLegLength: Number(legPairLens.f.toFixed(4)),
            rearLegLength: Number(legPairLens.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4))
        }
    });
}