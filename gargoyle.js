// Asset: gargoyle | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Blueprint: Winged gothic stone gargoyle (creature_mount / aquatic_flyer) with 3-stage Z-fold bat_dragon wings,
// draconic horned skull with articulated jaw, barbed tail, and asymmetric cathedral armor.

export const meta = {
    id: 'gargoyle',
    name: 'Gothic Stone Gargoyle',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'wing_flap', 'jaw_roar', 'stone_guardian'],
    sceneTags: ['gargoyle', 'gothic', 'stone', 'creature', 'flyer', 'bat_wings', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cathedral_granite', options: ['cathedral_granite', 'obsidian_basalt', 'mossy_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.85, step: 0.15 },
        wingFold: { type: 'number', group: 'state', default: 0.12, min: 0.0, max: 0.85, step: 0.05 },
        hasGothicArmor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cathedral Sentinel', values: { colorway: 'cathedral_granite', accentColor: '', wingSpan: 2.35, wingFold: 0.12, hasGothicArmor: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Belfry Imp', values: { colorway: 'mossy_limestone', accentColor: '', wingSpan: 1.85, wingFold: 0.35, hasGothicArmor: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Overlord', values: { colorway: 'obsidian_basalt', accentColor: '', wingSpan: 2.85, wingFold: 0.05, hasGothicArmor: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Awakened At Midnight', values: { colorway: 'obsidian_basalt', accentColor: '#FF9E2C', wingSpan: 2.50, wingFold: 0.08, hasGothicArmor: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Perched Ruin Gargoyle', values: { colorway: 'mossy_limestone', accentColor: '#00E5FF', wingSpan: 2.20, wingFold: 0.72, hasGothicArmor: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['gothic_stone_pedestal', 'cathedral_belfry_arch', 'iron_brazier_torch', 'winged_knight_helm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, makeBoneOffset,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeTaperedTube, makeFaceted,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures, makeSculptedPawOrHoof,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cathedral_granite', 'obsidian_basalt', 'mossy_limestone'], 'cathedral_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.85, 2.85, 2.35);
    const wingFold = clamp(options.wingFold, 0.0, 0.85, 0.12);
    const hasGothicArmor = options.hasGothicArmor !== undefined ? Boolean(options.hasGothicArmor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, hasGothicArmor, nightMode, scale: S });

    const PALETTES = {
        cathedral_granite: { stone: '#78808A', stoneDark: '#4D545E', membrane: '#5B5666', horn: '#B8B0A0', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        obsidian_basalt: { stone: '#3E424D', stoneDark: '#262932', membrane: '#4A3147', horn: '#7B7785', iron: '#2C323B', brass: '#C8923E', glow: '#FF3B6B' },
        mossy_limestone: { stone: '#8E9484', stoneDark: '#5A6454', membrane: '#546658', horn: '#C7C1AC', iron: '#434A45', brass: '#BFA054', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.cathedral_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = wingSpan * 0.5 * S;
    const L = strictLayout({
        S,
        bodyLen: 1.08 * S,
        halfL: 0.54 * S,
        chestRx: 0.24 * S,
        chestRy: 0.25 * S,
        headLen: 0.42 * S,
        craniumW: 0.28 * S,
        craniumH: 0.25 * S,
        tailLen: 0.84 * S,
        wingSpan: wingSpan * S,
        scapulaX: 0.15 * S,
        scapulaY: 0.14 * S,
        scapulaZ: 0.18 * S,
        humerusLen: halfSpan * 0.30,
        radiusLen: halfSpan * 0.34,
        manusLen: halfSpan * 0.32,
        rHornBase: 0.042 * S,
        rWingBone: 0.028 * S,
        rLimbUpper: 0.068 * S,
        rLimbLower: 0.046 * S
    });

    const matStone = makeMat('mat_gargoyle_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.03, microKind: 'stone' });
    const matStoneDark = makeMat('mat_gargoyle_stone_dark', 'secondary_trim', { color: pal.stoneDark, roughness: 0.78, metalness: 0.05, microKind: 'stone' });
    const matMembrane = makeMat('mat_gargoyle_membrane', 'organic_skin', { color: pal.membrane, roughness: 0.56, metalness: 0.04, side: THREE.DoubleSide, microKind: 'hide_wrinkle' });
    const matHorn = makeMat('mat_gargoyle_horn', 'organic_skin', { color: pal.horn, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone' });
    const matIron = makeMat('mat_gargoyle_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.84, microKind: 'metal' });
    const matBrass = makeMat('mat_gargoyle_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_gargoyle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_gargoyle_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#2B2F38';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.55);
        ctx.lineTo(cx + r * 0.38, cy + r * 0.35);
        ctx.lineTo(cx - r * 0.38, cy + r * 0.35);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.font = `bold ${Math.round(w * 0.16)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IX', cx, cy + r * 0.08, w * 0.52);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 0.9, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cathedral_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gargoyle_stone) matByName.mat_gargoyle_stone.color.set(p.stone);
        if (matByName.mat_gargoyle_stone_dark) matByName.mat_gargoyle_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_gargoyle_membrane) matByName.mat_gargoyle_membrane.color.set(p.membrane);
        if (matByName.mat_gargoyle_horn) matByName.mat_gargoyle_horn.color.set(p.horn);
        if (matByName.mat_gargoyle_iron) matByName.mat_gargoyle_iron.color.set(p.iron);
        if (matByName.mat_gargoyle_brass) matByName.mat_gargoyle_brass.color.set(p.brass);
        if (matByName.mat_gargoyle_glow) {
            matByName.mat_gargoyle_glow.color.set(g);
            setDayEmissive(matByName.mat_gargoyle_glow, g, 0.35);
            setNightEmissive(matByName.mat_gargoyle_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.26, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.72, 0.56, 0.04 * S, {
        dorsalRidge: 0.14,
        sternalKeel: 0.18,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.08, flankTuck: 0.14, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('gargoyle_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matStone));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.36);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.42);

    const sternumGeo = makeCurvedPatch(sFront.rx * 1.18, L.bodyLen * 0.44, 0.014 * S, 1 / (sFront.rx * 0.95), 0, { oval: 0.82 });
    const sternum = makeMesh('gargoyle_sternum_plate', sternumGeo, matStoneDark);
    sternum.rotation.x = Math.PI * 0.5;
    sternum.position.set(0, sMid.botY + 0.008 * S, L.halfL * 0.12);
    bodyOffset.add(sternum);
    sternumGeo.dispose();

    const spineZs = [0.30, 0.14, -0.02, -0.18, -0.34];
    const spineGeo = makeBeveledExtrude([[0, 0], [0.055 * S, 0.018 * S], [0.012 * S, 0.095 * S], [-0.045 * S, 0.012 * S]], 0.026 * S, 0.005 * S, { axis: 'x' });
    for (let i = 0; i < spineZs.length; i++) {
        const z = spineZs[i] * S;
        const pt = torsoSpec.evalSurfaceAt(z, 0, -0.012 * S);
        const ridge = makeMesh(`gargoyle_dorsal_spine_${i + 1}`, spineGeo, matStoneDark);
        const sc = 1.08 - i * 0.12;
        ridge.scale.set(sc, sc, sc);
        ridge.position.set(pt[0], pt[1], pt[2]);
        ridge.rotation.z = (rand() - 0.5) * 0.06;
        bodyOffset.add(ridge);
    }
    spineGeo.dispose();

    const keystonePt = torsoSpec.evalSurfaceAt(L.halfL * 0.24, 0, 0.006 * S);
    const keystoneFrame = makeMesh('gargoyle_back_keystone_frame', makeRoundedBox(0.11 * S, 0.032 * S, 0.13 * S, 0.010 * S, 2), matStoneDark);
    keystoneFrame.position.set(keystonePt[0], keystonePt[1], keystonePt[2]);
    bodyOffset.add(keystoneFrame);
    const keystoneGem = makeMesh('gargoyle_back_keystone_gem', makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)), matGlow, false);
    keystoneGem.scale.set(0.85, 0.55, 1.15);
    keystoneGem.position.set(keystonePt[0], keystonePt[1] + 0.016 * S, keystonePt[2]);
    bodyOffset.add(keystoneGem);

    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matStone, {
        scale: S, zNeck: L.halfL * 0.78, embedChest: 0.045 * S, embedHead: 0.035 * S,
        neckH: 0.23 * S, neckFwd: 0.15 * S,
        rBase: L.chestRy * 0.54, rMid: L.chestRy * 0.42, rTip: L.chestRy * 0.35,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3, name: 'gargoyle_neck'
    });
    markNamedPart(neck.neckPivot);

    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.26;
        const dorsal = neck.evalNeckAt(u, -0.006 * S);
        const nSpGeo = makeRoundedBox(0.022 * S, 0.056 * S, 0.044 * S, 0.006 * S, 2, 2.2, 0.55);
        const nSp = makeMesh(`gargoyle_neck_spine_${i + 1}`, nSpGeo, matStoneDark);
        nSp.position.set(dorsal.localPos[0], dorsal.localPos[1], dorsal.localPos[2]);
        nSp.rotation.x = -0.35;
        dorsal.bone.add(nSp);
        nSpGeo.dispose();

        const throat = neck.evalNeckSurfaceAt(u, Math.PI, 0.002 * S);
        const scuteGeo = makeRoundedBox(0.088 * S * (1 - i * 0.1), 0.028 * S, 0.032 * S, 0.007 * S, 2);
        const scute = makeMesh(`gargoyle_throat_scute_${i + 1}`, scuteGeo, matStoneDark);
        scute.position.set(throat.localPos[0], throat.localPos[1], throat.localPos[2]);
        scute.rotation.x = throat.rotX;
        throat.bone.add(scute);
        scuteGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'draconic', headLen: L.headLen, craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.18 * S, snoutH: 0.15 * S, snoutDrop: 0.024 * S, browRidge: 0.16, cheekboneFlare: 0.14
    };
    const headMesh = markNamedPart(makeMesh('gargoyle_head', makeCreatureHeadLoft(headSpec), matStone));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matStone, trim: matStoneDark, horn: matHorn, teeth: matHorn
    }, {
        archetypeRole: 'draconic', irisColor: glowHex, pupilShape: 'slit',
        browFierceness: 0.85, jawOpenRatio: 0.22, hasArticulatedJaw: true, fangPairs: 2
    });

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const hRoot = evalCreatureHeadPoint(headSpec, 0.28, sgn * 38, -0.018 * S);
        const isBrokenRight = sgn < 0;
        const hornPts = isBrokenRight
            ? [
                hRoot,
                [hRoot[0] + sgn * 0.065 * S, hRoot[1] + 0.085 * S, hRoot[2] - 0.08 * S],
                [hRoot[0] + sgn * 0.115 * S, hRoot[1] + 0.135 * S, hRoot[2] - 0.17 * S]
            ]
            : [
                hRoot,
                [hRoot[0] + sgn * 0.070 * S, hRoot[1] + 0.095 * S, hRoot[2] - 0.09 * S],
                [hRoot[0] + sgn * 0.135 * S, hRoot[1] + 0.165 * S, hRoot[2] - 0.21 * S],
                [hRoot[0] + sgn * 0.155 * S, hRoot[1] + 0.235 * S, hRoot[2] - 0.27 * S]
            ];
        const hornRadii = isBrokenRight
            ? [L.rHornBase, L.rHornBase * 0.72, L.rHornBase * 0.50]
            : [L.rHornBase, L.rHornBase * 0.74, L.rHornBase * 0.44, 0.010 * S];
        const hornGeo = makeTaperedTube(hornPts, hornRadii, 10, 8, { profile: 'round' });
        headPivot.add(makeMesh(`gargoyle_horn_${side}`, hornGeo, matHorn));
        hornGeo.dispose();

        if (isBrokenRight) {
            const band = makeMesh('gargoyle_horn_iron_band', makeRoundedBox(0.056 * S, 0.026 * S, 0.056 * S, 0.008 * S, 2), matIron);
            band.position.set(hornPts[1][0], hornPts[1][1], hornPts[1][2]);
            band.rotation.set(-0.55, 0, sgn * -0.45);
            headPivot.add(band);
        }

        const earPt = evalCreatureHeadPoint(headSpec, 0.22, sgn * 76, -0.012 * S);
        const earGeo = makeBeveledExtrude([[0, 0], [0.028 * S, -0.028 * S], [0.135 * S, 0.068 * S], [0.032 * S, 0.042 * S]], 0.016 * S, 0.004 * S, { axis: 'z' });
        const ear = makeMesh(`gargoyle_ear_${side}`, earGeo, matStoneDark);
        ear.position.set(earPt[0], earPt[1], earPt[2]);
        ear.rotation.set(-0.18, sgn > 0 ? 0.55 : Math.PI - 0.55, sgn * 0.12);
        headPivot.add(ear);
        earGeo.dispose();
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: [sgn * L.scapulaX, L.scapulaY, L.scapulaZ],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        makeStrutBetween(`wing_humerus_${side}`, [0, 0, 0], chain.humerusEndLocal, [L.rWingBone * 1.18, L.rWingBone * 0.92], matStoneDark, { embed: 0.022 * S, radialSeg: 8, parent: chain.shoulderHost });
        makeStrutBetween(`wing_radius_${side}`, [0, 0, 0], chain.radiusEndLocal, [L.rWingBone * 0.96, L.rWingBone * 0.74], matStoneDark, { embed: 0.020 * S, radialSeg: 8, parent: chain.elbowHost });

        const elbowSpur = makeMesh(`wing_elbow_spur_${side}`, makeFaceted(new THREE.ConeGeometry(0.026 * S, 0.085 * S, 6)), matHorn);
        elbowSpur.position.set(0, 0.012 * S, -0.028 * S);
        elbowSpur.rotation.x = -Math.PI * 0.62;
        chain.elbowHost.add(elbowSpur);

        const thumbClaw = makeMesh(`wing_thumb_claw_${side}`, makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.105 * S, 6)), matHorn);
        thumbClaw.position.set(sgn * 0.015 * S, 0.036 * S, 0.036 * S);
        thumbClaw.rotation.set(0.75, 0, -sgn * 0.35);
        chain.wristHost.add(thumbClaw);

        makeStrutBetween(`wing_manus_spar_${side}`, [0, 0, 0], chain.manusEndLocal, [L.rWingBone * 0.72, L.rWingBone * 0.34], matStoneDark, { embed: 0.016 * S, radialSeg: 7, parent: chain.wristHost });

        let sparIdx = 0;
        for (const spar of chain.fingerSparsInWrist) {
            if (spar.isLeadingEdge) continue;
            sparIdx++;
            makeStrutBetween(`wing_finger_spar_${side}_${sparIdx}`, spar.start, spar.end, [L.rWingBone * 0.50, L.rWingBone * 0.22], matStoneDark, { embed: 0.012 * S, radialSeg: 6, parent: chain.wristHost });
        }

        makeSkinnedWingMembrane(`gargoyle_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyOffset,
            segU: 14,
            segV: 8,
            scallopDepth: 0.22,
            camber: 0.042 * S,
            receiveShadow: false
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shPt = torsoSpec.evalSurfaceAt(L.halfL * 0.44, sgn * (112 * Math.PI / 180), -0.028 * S);
        const elbowPt = [shPt[0] + sgn * 0.08 * S, shPt[1] - 0.17 * S, shPt[2] - 0.04 * S];
        const wristPt = [shPt[0] + sgn * 0.04 * S, shPt[1] - 0.29 * S, shPt[2] + 0.13 * S];
        makeStrutBetween(`gargoyle_forearm_upper_${side}`, shPt, elbowPt, [L.rLimbUpper, L.rLimbLower * 1.05], matStone, { embed: 0.025 * S, radialSeg: 8, parent: bodyOffset });
        makeStrutBetween(`gargoyle_forearm_lower_${side}`, elbowPt, wristPt, [L.rLimbLower * 1.02, L.rLimbLower * 0.78], matStone, { embed: 0.020 * S, radialSeg: 8, parent: bodyOffset });

        const foreTalon = makeSculptedPawOrHoof(`gargoyle_fore_talon_${side}`, 'reptile_talon', { primary: matStoneDark, claw: matHorn }, { scale: S * 0.72 });
        foreTalon.position.set(wristPt[0], wristPt[1], wristPt[2]);
        foreTalon.rotation.set(0.55, sgn * 0.18, 0);
        bodyOffset.add(foreTalon);

        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.46, sgn * (116 * Math.PI / 180), -0.028 * S);
        const kneePt = [hipPt[0] + sgn * 0.09 * S, hipPt[1] - 0.15 * S, hipPt[2] + 0.07 * S];
        const anklePt = [hipPt[0] + sgn * 0.06 * S, hipPt[1] - 0.27 * S, hipPt[2] - 0.08 * S];
        makeStrutBetween(`gargoyle_thigh_${side}`, hipPt, kneePt, [L.rLimbUpper * 1.12, L.rLimbLower * 1.08], matStone, { embed: 0.028 * S, radialSeg: 8, parent: bodyOffset });
        makeStrutBetween(`gargoyle_shin_${side}`, kneePt, anklePt, [L.rLimbLower, L.rLimbLower * 0.74], matStone, { embed: 0.020 * S, radialSeg: 8, parent: bodyOffset });

        const hindTalon = makeSculptedPawOrHoof(`gargoyle_hind_talon_${side}`, 'reptile_talon', { primary: matStoneDark, claw: matHorn }, { scale: S * 0.78 });
        hindTalon.position.set(anklePt[0], anklePt[1], anklePt[2]);
        hindTalon.rotation.set(0.72, sgn * 0.14, 0);
        bodyOffset.add(hindTalon);
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matStone, {
        scale: S, style: 'terrestrial', name: 'gargoyle_tail',
        length: L.tailLen, droopY: -0.14 * S, rMid: 0.052 * S, rTip: 0.022 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-35, 35] } });
    }
    const spadeGeo = makeBeveledExtrude([[0, 0.02 * S], [0.068 * S, -0.05 * S], [0, -0.165 * S], [-0.068 * S, -0.05 * S]], 0.020 * S, 0.005 * S, { axis: 'y' });
    const tailSpade = makeMesh('gargoyle_tail_spade', spadeGeo, matStoneDark);
    tailSpade.position.set(0, 0, 0.015 * S);
    tailRes.tipBone.add(tailSpade);
    spadeGeo.dispose();

    if (hasGothicArmor) {
        const gorgetPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const gx = Math.sin(ang) * (L.chestRx * 0.82);
            const gy = sFront.cy + Math.cos(ang) * (L.chestRy * 0.72) + 0.03 * S;
            const gz = L.halfL * 0.62 - Math.cos(ang) * 0.04 * S;
            gorgetPts.push([gx, gy, gz]);
        }
        const gorgetGeo = makeTaperedTube(gorgetPts, 0.030 * S, 16, 8, { closed: true, profile: 'd_trim' });
        bodyOffset.add(makeMesh('gargoyle_gothic_gorget', gorgetGeo, matIron));
        gorgetGeo.dispose();

        const pauldronPt = torsoSpec.evalSurfaceAt(L.halfL * 0.44, 62 * Math.PI / 180, 0.012 * S);
        const pauldronGeo = makeCurvedPatch(0.18 * S, 0.20 * S, 0.022 * S, 4.2 / S, 3.2 / S, { oval: 0.78 });
        const pauldron = markNamedPart(makeMesh('gargoyle_asymmetric_pauldron_l', pauldronGeo, matStoneDark));
        pauldron.position.set(pauldronPt[0], pauldronPt[1], pauldronPt[2]);
        pauldron.rotation.set(0.15, 1.05, -0.22);
        bodyOffset.add(pauldron);
        pauldronGeo.dispose();

        const medallion = makeMesh('gargoyle_pauldron_medallion_l', makeRoundedBox(0.082 * S, 0.082 * S, 0.018 * S, 0.036 * S, 2), matBrass);
        medallion.position.set(0, 0.005 * S, 0.016 * S);
        pauldron.add(medallion);
        mountSurfaceDecal('gargoyle_pauldron_crest_decal', medallion, matCrestDecal, [0.068 * S, 0.068 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        const shackleR = torsoSpec.evalSurfaceAt(L.halfL * 0.44, -112 * Math.PI / 180, 0.01 * S);
        const cuffR = makeMesh('gargoyle_broken_shackle_r', makeRoundedBox(0.072 * S, 0.044 * S, 0.072 * S, 0.018 * S, 2), matIron);
        cuffR.position.set(shackleR[0] - 0.04 * S, shackleR[1] - 0.25 * S, shackleR[2] + 0.09 * S);
        bodyOffset.add(cuffR);
        for (let k = 0; k < 2; k++) {
            const link = makeMesh(`gargoyle_shackle_link_r_${k + 1}`, makeRoundedBox(0.024 * S, 0.050 * S, 0.016 * S, 0.006 * S, 2), matIron);
            link.position.set(cuffR.position.x - 0.028 * S - k * 0.010 * S, cuffR.position.y - 0.042 * S - k * 0.040 * S, cuffR.position.z - 0.015 * S);
            link.rotation.set(0.2, k * Math.PI * 0.5, -0.25);
            bodyOffset.add(link);
        }
    }

    addSocket('head_top', headPivot, [0, 0.16 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'helmet', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyOffset, [0, sRear.topY + 0.02 * S, -0.06 * S], [0, 0, 0], { accepts: ['character_rider', 'vfx_status'] });

    addAutoCollider(torsoMesh, { name: 'col_gargoyle_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowHost, { name: 'col_gargoyle_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowHost, { name: 'col_gargoyle_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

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