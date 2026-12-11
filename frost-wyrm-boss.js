// Asset: frost_wyrm_boss | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: 3-stage Z-fold bat_dragon wings, skinned neck/tail, articulated jaw, glacier crown & broken prison shackle asymmetry

export const meta = {
    id: 'frost_wyrm_boss',
    name: 'Frost Wyrm Boss',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_boss', 'frost_breath', 'winged_dragon'],
    sceneTags: ['dragon', 'wyrm', 'frost', 'boss', 'ice', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cobalt', options: ['glacier_cobalt', 'permafrost_ivory', 'abyssal_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 2.0, min: 1.7, max: 2.3, step: 0.15 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.15 },
        crestStyle: { type: 'select', group: 'structure', default: 'glacier_crown', options: ['glacier_crown', 'ice_spires', 'minimal_horned'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacier Wyrm Sovereign',
            values: { colorway: 'glacier_cobalt', accentColor: '', bodyLength: 2.0, wingSpan: 1.35, crestStyle: 'glacier_crown', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Rime Drake Hatchling',
            values: { colorway: 'permafrost_ivory', accentColor: '', bodyLength: 1.7, wingSpan: 1.05, crestStyle: 'minimal_horned', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Permafrost Titan',
            values: { colorway: 'abyssal_frost', accentColor: '', bodyLength: 2.3, wingSpan: 1.65, crestStyle: 'ice_spires', nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aurora Frost Breath',
            values: { colorway: 'glacier_cobalt', accentColor: '#00E5FF', bodyLength: 2.0, wingSpan: 1.40, crestStyle: 'glacier_crown', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Spire-Crowned Pale Wyrm',
            values: { colorway: 'permafrost_ivory', accentColor: '#7BE8FF', bodyLength: 2.15, wingSpan: 1.50, crestStyle: 'ice_spires', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['glacier_shrine_obelisk', 'frostbite_greatsword', 'frost_breath_vortex', 'nordic_ice_knight'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeStrutBetween, makeRoundedBox, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, makeConformedHeadArmor,
        buildCreatureFacialFeatures, makeSculptedPawOrHoof,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cobalt', 'permafrost_ivory', 'abyssal_frost'], 'glacier_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.7, 2.3, 2.0);
    const wingSpan = clamp(options.wingSpan, 1.05, 1.65, 1.35);
    const crestStyle = pick(options.crestStyle, ['glacier_crown', 'ice_spires', 'minimal_horned'], 'glacier_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        glacier_cobalt: {
            scales: '#2A5B84',
            belly: '#C7E2F0',
            membrane: '#1D3E5E',
            horn: '#3B4654',
            armor: '#8DA0B5',
            ice: '#9CE5FF',
            glow: '#00E5FF'
        },
        permafrost_ivory: {
            scales: '#B8CBD9',
            belly: '#EEF5FB',
            membrane: '#5A7B96',
            horn: '#4A5564',
            armor: '#738599',
            ice: '#B8F0FF',
            glow: '#4CE0FF'
        },
        abyssal_frost: {
            scales: '#1E2D4A',
            belly: '#8EA6C2',
            membrane: '#2B3A66',
            horn: '#29303D',
            armor: '#97A9BD',
            ice: '#76D4FF',
            glow: '#38B6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.32 * S,
        neckH: 0.44 * S,
        neckFwd: 0.54 * S,
        headLen: 0.58 * S,
        craniumW: 0.34 * S,
        craniumH: 0.29 * S,
        tailLen: 1.48 * S,
        humerusLen: 0.48 * wingSpan * S,
        radiusLen: 0.62 * wingSpan * S,
        manusLen: 0.56 * wingSpan * S,
        rCore: 0.085 * S
    });

    const matScales = makeMat('mat_wyrm_scales', 'primary_surface', {
        color: pal.scales, roughness: 0.44, metalness: 0.08, microKind: 'scales'
    });
    const matBelly = makeMat('mat_wyrm_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matMembrane = makeMat('mat_wyrm_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.68, metalness: 0.02, microKind: 'leather', side: THREE.DoubleSide
    });
    const matHorn = makeMat('mat_wyrm_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.74, metalness: 0.06, microKind: 'horn_bone'
    });
    const matArmor = makeMat('mat_wyrm_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matIce = makeMat('mat_wyrm_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matGlow = makeMat('mat_wyrm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalRuneMat = makeCanvasDecal('decal_frost_rune', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.40;
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const x1 = cx + Math.cos(ang) * rOuter * 0.86;
            const y1 = cy + Math.sin(ang) * rOuter * 0.86;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            const bx = cx + Math.cos(ang) * rOuter * 0.52;
            const by = cy + Math.sin(ang) * rOuter * 0.52;
            for (const s of [-1, 1]) {
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ang + s * 0.7) * rOuter * 0.24, by + Math.sin(ang + s * 0.7) * rOuter * 0.24);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.18, metalness: 0.1,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wyrm_scales) matByName.mat_wyrm_scales.color.set(p.scales);
        if (matByName.mat_wyrm_belly) matByName.mat_wyrm_belly.color.set(p.belly);
        if (matByName.mat_wyrm_membrane) matByName.mat_wyrm_membrane.color.set(p.membrane);
        if (matByName.mat_wyrm_horn) matByName.mat_wyrm_horn.color.set(p.horn);
        if (matByName.mat_wyrm_armor) matByName.mat_wyrm_armor.color.set(p.armor);
        if (matByName.mat_wyrm_ice) {
            matByName.mat_wyrm_ice.color.set(p.ice);
            setDayEmissive(matByName.mat_wyrm_ice, g, 0.08);
            setNightEmissive(matByName.mat_wyrm_ice, g, 0.35);
        }
        if (matByName.mat_wyrm_glow) {
            matByName.mat_wyrm_glow.color.set(g);
            setDayEmissive(matByName.mat_wyrm_glow, g, 0.45);
            setNightEmissive(matByName.mat_wyrm_glow, g, 1.65);
        }
        if (matByName.decal_frost_rune) {
            setDayEmissive(matByName.decal_frost_rune, g, 0.35);
            setNightEmissive(matByName.decal_frost_rune, g, 1.25);
        }
    });

    // 1. Root & Soaring Body Offset
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-35, 35], z: [-28, 28] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.18, 0, 0], [0, 0, 0], { isPreview: false });

    // 2. Muscular Wyrm Torso & Shared Cross-Sections
    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.72, 0.54, 0.05 * S, {
        dorsalRidge: 0.16,
        sternalKeel: 0.18,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.15, ribFluting: 0.08, flankTuck: 0.10, haunchFlare: 0.08 }
    });
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.52);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.56);

    const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 16 });
    const torsoMesh = markNamedPart(makeMesh('wyrm_torso', torsoGeo, matScales));
    bodyOffset.add(torsoMesh);

    // Segmented Ventral Belly Scutes
    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const zPos = L.halfL * (0.58 - u * 1.18);
        const sl = torsoSpec.evalAtZ(zPos);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.28, L.len * 0.135, (0.014 + (i % 2) * 0.004) * S, 1 / (sl.rx * 1.1), 0, { oval: 0.72, segX: 8, segY: 4 });
        const scute = makeMesh(`wyrm_belly_scute_${i + 1}`, scuteGeo, matBelly);
        scute.rotation.x = Math.PI * 0.5 + 0.08;
        scute.position.set(0, sl.botY + 0.006 * S, zPos);
        bodyOffset.add(scute);
        scuteGeo.dispose();
    }

    // Dorsal Glacial Spines (Back-3/4 & Top-Down hero detail)
    for (let i = 0; i < 7; i++) {
        const u = i / 6;
        const zPos = L.halfL * (0.64 - u * 1.32);
        const sl = torsoSpec.evalAtZ(zPos);
        const spineH = (0.14 + Math.sin(u * Math.PI) * 0.14) * S;
        const spineR = (0.036 + Math.sin(u * Math.PI) * 0.022) * S;
        const spineGeo = makeFaceted(new THREE.ConeGeometry(spineR, spineH, 5));
        const spine = makeMesh(`wyrm_dorsal_spine_${i + 1}`, spineGeo, i % 2 === 0 ? matIce : matHorn);
        spine.position.set(0, sl.topY + spineH * 0.34 - 0.02 * S, zPos);
        spine.rotation.set(-0.42 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.06);
        bodyOffset.add(spine);
    }

    // Chest Boss Frost-Core & Runic Sternum Plate
    const chestPlatePos = torsoSpec.evalSurfaceAt(L.halfL * 0.56, Math.PI, 0.008 * S);
    const chestPlateGeo = makeRoundedBox(sFront.rx * 0.92, 0.22 * S, 0.055 * S, 0.018 * S, 2, 2.3);
    const chestPlate = markNamedPart(makeMesh('wyrm_sternum_plate', chestPlateGeo, matArmor));
    chestPlate.position.set(0, chestPlatePos[1] + 0.06 * S, L.halfL * 0.62);
    chestPlate.rotation.x = 0.58;
    bodyOffset.add(chestPlate);
    mountSurfaceDecal('wyrm_sternum_rune', chestPlate, decalRuneMat, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyOffset, [0, chestPlatePos[1] + 0.05 * S, L.halfL * 0.65], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    }));
    const coreCrystal = makeMesh('wyrm_frost_core', makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), matGlow, false);
    coreCrystal.scale.set(0.72, 1.25, 0.65);
    corePivot.add(coreCrystal);

    // Macro Hero Asymmetry #1: Broken Prison Shackle & Chain on Left Shoulder (+X)
    const shackleFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.56, 58 * Math.PI / 180, 0.004 * S);
    const shackleCuffGeo = makeTaperedTube([
        [shackleFrame.pos[0] + 0.01 * S, shackleFrame.pos[1] + 0.08 * S, shackleFrame.pos[2] + 0.04 * S],
        [shackleFrame.pos[0] + 0.04 * S, shackleFrame.pos[1] - 0.01 * S, shackleFrame.pos[2] + 0.02 * S],
        [shackleFrame.pos[0] + 0.01 * S, shackleFrame.pos[1] - 0.09 * S, shackleFrame.pos[2] - 0.03 * S]
    ], [0.028 * S, 0.032 * S, 0.028 * S], 10, 6, { profile: 'd_trim', normalHint: [1, 0, 0] });
    bodyOffset.add(markNamedPart(makeMesh('wyrm_prison_shackle_l', shackleCuffGeo, matArmor)));
    shackleCuffGeo.dispose();

    for (let k = 0; k < 3; k++) {
        const linkGeo = new THREE.TorusGeometry(0.034 * S, 0.010 * S, 6, 10);
        const link = makeMesh(`wyrm_broken_chain_${k + 1}`, linkGeo, matArmor);
        link.position.set(
            shackleFrame.pos[0] + (0.045 + k * 0.016) * S,
            shackleFrame.pos[1] - (0.06 + k * 0.052) * S,
            shackleFrame.pos[2] - (0.02 + k * 0.035) * S
        );
        link.rotation.set(0.35 + k * 0.25, k % 2 === 0 ? 0.2 : Math.PI * 0.5, -0.3);
        bodyOffset.add(link);
    }

    // Macro Hero Asymmetry #2: Jagged Glacier Crystal Eruption on Right Flank (-X)
    const asymFlank = torsoSpec.evalSurfaceAt(L.halfL * 0.18, -68 * Math.PI / 180, -0.015 * S);
    for (let c = 0; c < 3; c++) {
        const cH = (0.24 - c * 0.05) * S;
        const cR = (0.048 - c * 0.008) * S;
        const shard = makeMesh(`wyrm_glacier_cluster_r_${c + 1}`, makeFaceted(new THREE.ConeGeometry(cR, cH, 5)), matIce);
        shard.position.set(asymFlank[0] - 0.04 * S, asymFlank[1] + (c - 1) * 0.045 * S, asymFlank[2] - c * 0.06 * S);
        shard.rotation.set(-0.35 - c * 0.14, 0, 0.72 + c * 0.12);
        bodyOffset.add(shard);
    }

    // 3. Muscular Skinned Neck + Collar + Ventral Throat Scutes
    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matScales, {
        scale: S,
        name: 'wyrm_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56,
        rMid: 0.145 * S,
        rTip: 0.118 * S,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-18, 18] }
    });
    markNamedPart(neck.neckPivot);

    for (let i = 0; i < 4; i++) {
        const u = 0.20 + i * 0.21;
        const nDorsal = neck.evalNeckAt(u, 0.005 * S);
        const nSpikeH = (0.12 - i * 0.012) * S;
        const nSpike = makeMesh(`wyrm_neck_spine_${i + 1}`, makeFaceted(new THREE.ConeGeometry(0.028 * S, nSpikeH, 5)), matIce);
        nSpike.position.set(nDorsal.localPos[0], nDorsal.localPos[1] + nSpikeH * 0.28, nDorsal.localPos[2]);
        nSpike.rotation.x = -0.52;
        nDorsal.bone.add(nSpike);

        const nVentral = neck.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const throatGeo = makeRoundedBox(nVentral.radius * 1.15, 0.075 * S, 0.022 * S, 0.008 * S, 2, 2.2);
        const throatPlate = makeMesh(`wyrm_throat_scute_${i + 1}`, throatGeo, matBelly);
        throatPlate.position.set(nVentral.localPos[0], nVentral.localPos[1], nVentral.localPos[2]);
        throatPlate.rotation.x = nVentral.rotX;
        nVentral.bone.add(throatPlate);
    }

    // 4. Draconic Boss Head, Articulated Jaw, Conformed Head Armor & Structure Crest
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-26, 26], y: [-38, 38], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'draconic',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.22 * S,
        snoutH: 0.17 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.18,
        cheekboneFlare: 0.15
    };
    const headMesh = markNamedPart(makeMesh('wyrm_head', makeCreatureHeadLoft(headSpec), matScales));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matScales, trim: matBelly, horn: matHorn, teeth: matIce
    }, {
        archetypeRole: 'draconic',
        irisColor: glowHex,
        pupilShape: 'slit',
        hasArticulatedJaw: true,
        jawOpenRatio: 0.18,
        fangPairs: 3
    });

    const browArmorGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.12, tEnd: 0.86, spanAngleDeg: 112, thickness: 0.018 * S, clearance: 0.006 * S, crestHeight: 0.028 * S
    });
    headPivot.add(markNamedPart(makeMesh('wyrm_head_armor', browArmorGeo, matArmor)));

    // Primary Swept-Back Boss Horns (Always Present)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 42, -0.02 * S);
        const hornPts = [
            hRoot,
            [hRoot[0] + sgn * 0.12 * S, hRoot[1] + 0.14 * S, hRoot[2] - 0.16 * S],
            [hRoot[0] + sgn * 0.22 * S, hRoot[1] + 0.22 * S, hRoot[2] - 0.36 * S],
            [hRoot[0] + sgn * 0.26 * S, hRoot[1] + 0.30 * S, hRoot[2] - 0.52 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.052 * S, 0.038 * S, 0.024 * S, 0.008 * S], 12, 7);
        headPivot.add(markNamedPart(makeMesh(`wyrm_horn_main_${tag}`, hornGeo, matHorn)));
        hornGeo.dispose();
    }

    // Structure Knob: crestStyle (adds/removes distinct silhouette meshes)
    if (crestStyle === 'glacier_crown') {
        const crownGem = makeMesh('wyrm_crown_gem', makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), matGlow, false);
        const gPt = evalCreatureHeadPoint(headSpec, 0.38, 0, 0.022 * S);
        crownGem.position.set(gPt[0], gPt[1], gPt[2]);
        crownGem.scale.set(0.75, 1.35, 0.55);
        headPivot.add(crownGem);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cRoot = evalCreatureHeadPoint(headSpec, 0.26, sgn * 82, -0.015 * S);
            const cheekHornGeo = makeTaperedTube([
                cRoot,
                [cRoot[0] + sgn * 0.10 * S, cRoot[1] - 0.02 * S, cRoot[2] - 0.12 * S],
                [cRoot[0] + sgn * 0.16 * S, cRoot[1] + 0.02 * S, cRoot[2] - 0.26 * S]
            ], [0.032 * S, 0.022 * S, 0.007 * S], 8, 6);
            headPivot.add(makeMesh(`wyrm_cheek_horn_${tag}`, cheekHornGeo, matIce));
            cheekHornGeo.dispose();
        }
        for (let k = -1; k <= 1; k++) {
            const spH = (k === 0 ? 0.18 : 0.13) * S;
            const spPt = evalCreatureHeadPoint(headSpec, 0.22, k * 24, -0.01 * S);
            const crownShard = makeMesh(`wyrm_crown_shard_${k + 2}`, makeFaceted(new THREE.ConeGeometry(0.026 * S, spH, 5)), matIce);
            crownShard.position.set(spPt[0], spPt[1] + spH * 0.36, spPt[2] - 0.03 * S);
            crownShard.rotation.set(-0.48, 0, -k * 0.28);
            headPivot.add(crownShard);
        }
    } else if (crestStyle === 'ice_spires') {
        for (let k = -2; k <= 2; k++) {
            const spH = (0.26 - Math.abs(k) * 0.038) * S;
            const spPt = evalCreatureHeadPoint(headSpec, 0.18, k * 28, -0.015 * S);
            const spire = makeMesh(`wyrm_ice_spire_${k + 3}`, makeFaceted(new THREE.ConeGeometry(0.030 * S, spH, 5)), matIce);
            spire.position.set(spPt[0], spPt[1] + spH * 0.38, spPt[2] - 0.04 * S);
            spire.rotation.set(-0.56, 0, -k * 0.34);
            headPivot.add(spire);
        }
        if (face && face.jawHost) {
            const chinIcicle = makeMesh('wyrm_chin_icicle', makeFaceted(new THREE.ConeGeometry(0.032 * S, 0.14 * S, 5)), matIce);
            chinIcicle.position.set(0, -0.09 * S, L.headLen * 0.42);
            chinIcicle.rotation.x = Math.PI - 0.25;
            face.jawHost.add(chinIcicle);
        }
    }

    // 5. Massive 3-Stage Z-Fold Bat-Dragon Wings (Creature-Body Space: +X = L, -X = R)
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * (sFront.rx * 0.78), sFront.topY - 0.06 * S, L.halfL * 0.40],
            flankAnchorInHub: [sgn * (sRear.rx * 0.72), sRear.cy - 0.02 * S, -L.halfL * 0.56],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.10
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        // Muscular Humerus, Forearm & Leading Manus Spars
        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [0.068 * S, 0.052 * S], matScales, {
            embedA: 0.04 * S, embedB: 0.025 * S, radialSeg: 8, parent: chain.shoulderHost
        });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [0.048 * S, 0.034 * S], matScales, {
            embedA: 0.025 * S, embedB: 0.02 * S, radialSeg: 8, parent: chain.elbowHost
        });
        makeStrutBetween(`wing_manus_lead_${side}`, [0, 0, 0], chain.manusEndLocal, [0.030 * S, 0.012 * S], matHorn, {
            embedA: 0.02 * S, embedB: 0.005 * S, radialSeg: 6, parent: chain.wristHost
        });

        // Curved Wing-Thumb Talon at Wrist Joint
        const thumbGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.04 * S, 0.09 * S, 0.08 * S],
            [sgn * 0.02 * S, 0.12 * S, 0.18 * S]
        ], [0.028 * S, 0.018 * S, 0.005 * S], 8, 6);
        chain.wristHost.add(makeMesh(`wing_thumb_claw_${side}`, thumbGeo, matIce));
        thumbGeo.dispose();

        // Wing Finger Phalange Spars (Skip isLeadingEdge to avoid duplicate leading spar)
        for (const [idx, spar] of chain.fingerSparsInWrist.entries()) {
            if (spar.isLeadingEdge) continue;
            makeStrutBetween(`wing_finger_${side}_${idx}`, spar.start, spar.end, [0.022 * S, 0.008 * S], matHorn, {
                embedA: 0.018 * S, embedB: 0.004 * S, radialSeg: 6, parent: chain.wristHost
            });
        }

        // Skinned Bat-Dragon Wing Membrane (receiveShadow: false prevents DoubleSide shadow acne)
        makeSkinnedWingMembrane(`wyrm_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyOffset,
            segU: 10,
            segV: 6,
            scallopDepth: 0.22,
            camber: 0.06 * S,
            expectedNormal: chain.wingPlaneNormal,
            receiveShadow: false,
            shadow: true
        });
    }

    // 6. Tucked Soaring Hind-Talons (Boss Silhouette Framing)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.44, sgn * 124 * Math.PI / 180, -0.02 * S);
        const thighEnd = [hipPt[0] + sgn * 0.08 * S, hipPt[1] - 0.16 * S, hipPt[2] - 0.14 * S];
        const shinEnd = [thighEnd[0] + sgn * 0.02 * S, thighEnd[1] - 0.14 * S, thighEnd[2] + 0.08 * S];
        makeStrutBetween(`wyrm_thigh_${side}`, hipPt, thighEnd, [0.075 * S, 0.050 * S], matScales, { embedA: 0.03 * S, embedB: 0.02 * S, radialSeg: 8, parent: bodyOffset });
        makeStrutBetween(`wyrm_shin_${side}`, thighEnd, shinEnd, [0.046 * S, 0.032 * S], matScales, { embedA: 0.02 * S, embedB: 0.015 * S, radialSeg: 7, parent: bodyOffset });
        const talon = makeSculptedPawOrHoof(`wyrm_talon_${side}`, 'reptile_talon', {
            primary: matScales, claw: matIce, pad: matHorn
        }, { scale: 0.82 * S });
        talon.position.set(shinEnd[0], shinEnd[1] - 0.015 * S, shinEnd[2] + 0.02 * S);
        talon.rotation.x = 0.55;
        bodyOffset.add(talon);
    }

    // 7. Skinned Whip-Like Frost Tail + Glacial Spade Fin
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matScales, {
        scale: S,
        style: 'aquatic_propulsion',
        name: 'wyrm_tail',
        length: L.tailLen,
        rMid: 0.105 * S,
        rTip: 0.036 * S,
        boneCount: 4,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const [bIdx, bone] of tailRes.bones.entries()) {
        registerJoint(bone, {
            role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-20, 20], y: [-35, 35] }
        });
        if (bIdx < tailRes.bones.length - 1) {
            const tSpikeH = (0.12 - bIdx * 0.02) * S;
            const tSpike = makeMesh(`wyrm_tail_spine_${bIdx + 1}`, makeFaceted(new THREE.ConeGeometry(0.026 * S, tSpikeH, 5)), matIce);
            tSpike.position.set(0, 0.065 * S, -0.06 * S);
            tSpike.rotation.x = -0.58;
            bone.add(tSpike);
        }
    }

    // Faceted Glacial Tail Spade Blade mounted on tail tipBone overlapping -tipTangent
    const tailBladeGeo = makeFaceted(new THREE.OctahedronGeometry(0.16 * S, 0));
    const tailBlade = markNamedPart(makeMesh('wyrm_tail_frost_blade', tailBladeGeo, matIce));
    tailBlade.scale.set(1.05, 0.24, 1.85);
    tailBlade.position.set(0, 0, -0.18 * S);
    tailRes.tipBone.add(tailBlade);

    // 8. Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.76], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider([torsoMesh, headMesh], { name: 'col_wyrm_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowHost, { name: 'col_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowHost, { name: 'col_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    const totalWingSpan = (sFront.rx * 0.78 + L.humerusLen + L.radiusLen + L.manusLen) * 2;
    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(totalWingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}