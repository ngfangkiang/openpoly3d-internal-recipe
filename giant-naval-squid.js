// Asset: giant_naval_squid | Pack: underwater | OpenPoly3D V1.0 Recipe
// Blueprint: Armored naval cephalopod warbeast | Torpedo mantle + arrow fins + articulated beak + 2 skinned whip tentacles + 6 sucker arms
// Hardware: aquatic_flyer (body_pivot, head_pivot, jaw_pivot, fin_l/r_pivot, tail_1..3_bone, tentacle_l/r_1..3_bone)

export const meta = {
    id: 'giant_naval_squid',
    name: 'Giant Naval Squid',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'naval_warbeast', 'bioluminescent_lure', 'tentacle_grapple'],
    sceneTags: ['aquatic', 'squid', 'kraken', 'naval', 'underwater', 'armored', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_admiral', options: ['crimson_admiral', 'abyssal_navy', 'brass_kraken'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mantleLength: { type: 'number', group: 'proportion', default: 1.25, min: 1.00, max: 1.55, step: 0.05 },
        tentacleReach: { type: 'number', group: 'proportion', default: 0.95, min: 0.70, max: 1.25, step: 0.05 },
        navalArmor: { type: 'select', group: 'structure', default: 'dreadnought', options: ['none', 'corsair', 'dreadnought'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Admiral Dreadnought',
            values: { colorway: 'crimson_admiral', accentColor: '', mantleLength: 1.25, tentacleReach: 0.95, navalArmor: 'dreadnought', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Reef Scout Squid',
            values: { colorway: 'abyssal_navy', accentColor: '', mantleLength: 1.00, tentacleReach: 0.70, navalArmor: 'none', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Flagship Leviathan',
            values: { colorway: 'brass_kraken', accentColor: '', mantleLength: 1.55, tentacleReach: 1.25, navalArmor: 'dreadnought', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Abyssal Lantern Hunt',
            values: { colorway: 'abyssal_navy', accentColor: '#00E5FF', mantleLength: 1.30, tentacleReach: 1.00, navalArmor: 'corsair', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Corsair Boarding Squid',
            values: { colorway: 'crimson_admiral', accentColor: '#FF9E2C', mantleLength: 1.15, tentacleReach: 1.15, navalArmor: 'corsair', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_diving_bell', 'brass_harpoon_cannon', 'coral_reef_arch', 'nautical_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup, makeStrutBetween,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildStylizedEye,
        buildCreatureFin, buildCreatureTail,
        makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeSkinnedTube, registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_admiral', 'abyssal_navy', 'brass_kraken'], 'crimson_admiral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mantleLength = clamp(options.mantleLength, 1.00, 1.55, 1.25);
    const tentacleReach = clamp(options.tentacleReach, 0.70, 1.25, 0.95);
    const navalArmor = pick(options.navalArmor, ['none', 'corsair', 'dreadnought'], 'dreadnought');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, mantleLength, tentacleReach, navalArmor, nightMode, scale: S });

    const PALETTES = {
        crimson_admiral: { body: '#A82E3A', belly: '#F2DEC8', fin: '#781D2B', iron: '#343D48', brass: '#D4A24C', glow: '#FF9E2C' },
        abyssal_navy: { body: '#1E415E', belly: '#B8D0DC', fin: '#162C42', iron: '#2B3540', brass: '#C7A458', glow: '#00E5FF' },
        brass_kraken: { body: '#4A2B4C', belly: '#E5CFAF', fin: '#6E3B5E', iron: '#3C3A42', brass: '#DFAA4A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_admiral;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: mantleLength * S,
        halfL: mantleLength * 0.5 * S,
        mantleRx: 0.30 * S,
        mantleRy: 0.28 * S,
        headLen: 0.42 * S,
        rEye: 0.088 * S,
        finSpan: 0.48 * S,
        tailLen: 0.54 * S,
        tentacleLen: tentacleReach * S,
        armLen: tentacleReach * 0.64 * S,
        rSucker: 0.017 * S,
        rRivet: 0.014 * S,
        rLantern: 0.048 * S,
        hasCorsair: navalArmor === 'corsair' || navalArmor === 'dreadnought',
        hasDreadnought: navalArmor === 'dreadnought'
    });

    const matBody = makeMat('mat_squid_body', 'organic_skin', {
        color: pal.body, roughness: 0.42, metalness: 0.04, microKind: 'hide_wrinkle', weathering: 'subtle'
    });
    const matBelly = makeMat('mat_squid_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02
    });
    const matFin = makeMat('mat_squid_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.45, metalness: 0.05
    });
    const matIron = makeMat('mat_naval_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_naval_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBeak = makeMat('mat_squid_beak', 'secondary_trim', {
        color: '#231D22', roughness: 0.32, metalness: 0.08, microKind: 'horn_bone'
    });
    const matWood = makeMat('mat_harpoon_wood', 'wood_natural', {
        color: '#825732', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matGlass = makeMat('mat_naval_glass', 'glass_clear', {
        color: '#9EE2F8', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_squid_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_naval_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            bgColor: pal.iron, primaryColor: pal.brass, accentColor: glowHex, transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('HMS KRAKEN', w * 0.5, h * 0.87, w * 0.68);
    }, { size: 512, clipCircle: true, roughness: 0.34, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_admiral;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_squid_body) matByName.mat_squid_body.color.set(p.body);
        if (matByName.mat_squid_belly) matByName.mat_squid_belly.color.set(p.belly);
        if (matByName.mat_squid_fin) matByName.mat_squid_fin.color.set(p.fin);
        if (matByName.mat_naval_iron) matByName.mat_naval_iron.color.set(p.iron);
        if (matByName.mat_naval_brass) matByName.mat_naval_brass.color.set(p.brass);
        if (matByName.mat_squid_glow) {
            matByName.mat_squid_glow.color.set(g);
            setDayEmissive(matByName.mat_squid_glow, g, 0.48);
            setNightEmissive(matByName.mat_squid_glow, g, 1.75);
        }
    });

    // ---- 1. Root & Torpedo Mantle ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.mantleRx, L.mantleRy, 0.88, 0.54, 0.025 * S, {
        dorsalRidge: 0.12, sternalKeel: 0.08, bellyFlat: 0.06
    });
    const mantleMesh = markNamedPart(makeMesh('squid_mantle', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matBody));
    bodyPivot.add(mantleMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.72);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.52);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.62, 0.012 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.88, segX: 10, segY: 12 });
    const bellyMesh = makeMesh('squid_mantle_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, -0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Muscular mantle collar lip at front rim
    const collarRingPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const p = torsoSpec.evalSurfaceAt(L.halfL * 0.84, a, 0.012 * S);
        collarRingPts.push(p);
    }
    const collarGeo = makeTaperedTube(collarRingPts, 0.028 * S, 16, 8, { closed: true });
    bodyPivot.add(markNamedPart(makeMesh('squid_mantle_collar', collarGeo, matFin)));
    collarGeo.dispose();

    // Ventral jet siphon funnel (hyponome) under the front collar
    const siphonGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.056 * S, 0.07 * S], [0.040 * S, 0.16 * S], [0.032 * S, 0.19 * S], [0, 0.19 * S]
    ], 10);
    const siphonMesh = markNamedPart(makeMesh('squid_jet_siphon', siphonGeo, matBelly));
    siphonMesh.rotation.x = Math.PI * 0.58;
    siphonMesh.position.set(0, sFront.botY + 0.02 * S, L.halfL * 0.64);
    bodyPivot.add(siphonMesh);
    siphonGeo.dispose();

    // Bioluminescent photophore dots along mantle flanks
    const photoZs = [L.halfL * 0.36, L.halfL * 0.04, -L.halfL * 0.26, -L.halfL * 0.50];
    for (const [idx, zPos] of photoZs.entries()) {
        for (const sgn of [-1, 1]) {
            const p = torsoSpec.evalSurfaceAt(zPos, sgn * (74 * Math.PI / 180), 0.006 * S);
            const dotGeo = makeFaceted(new THREE.OctahedronGeometry((0.020 - idx * 0.002) * S, 0));
            const dot = makeMesh(`squid_photophore_${sgn > 0 ? 'l' : 'r'}_${idx + 1}`, dotGeo, matGlow, false);
            dot.position.set(p[0], p[1], p[2]);
            bodyPivot.add(dot);
            dotGeo.dispose();
        }
    }

    // ---- 2. Dorsal Crest, Arrow Fins & Rear Tail Spear ----
    buildCreatureFin('squid_dorsal_crest', torsoSpec, matFin, {
        scale: S, placement: 'dorsal', zStart: L.halfL * 0.42, zEnd: -L.halfL * 0.56,
        finSpan: 0.15 * S, sweepBack: 0.18 * S, rayMat: L.hasCorsair ? matBrass : matGlow, parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.46, sgn * (86 * Math.PI / 180), -0.024 * S);
        const finPivot = markNamedPart(makeBonePivot(`fin_${side}_pivot`, bodyPivot, finPt, {
            role: 'arrow_fin', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-28, 28] }
        }));
        buildCreatureFin(`squid_arrow_fin_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`, zStart: 0.28 * S, zEnd: -0.26 * S,
            finSpan: L.finSpan, sweepBack: 0.24 * S, rayMat: matGlow, parent: finPivot
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'squid_mantle_apex',
        length: L.tailLen, rMid: 0.092 * S, rTip: 0.022 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-30, 30] } });
    }
    buildCreatureFin('squid_tail_spear', null, matFin, {
        scale: S, placement: 'caudal', zStart: 0.11 * S, zEnd: -0.11 * S,
        finSpan: 0.22 * S, sweepBack: 0.22 * S, embed: 0.026 * S, parent: tailRes.tipBone
    });

    // ---- 3. Naval Armor Harness, Riveted Plates & Asymmetric Storytelling ----
    let decalHost = mantleMesh;
    if (L.hasCorsair) {
        // Riveted brass collar strap
        const strapPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            strapPts.push(torsoSpec.evalSurfaceAt(L.halfL * 0.58, a, 0.014 * S));
        }
        const strapGeo = makeTaperedTube(strapPts, 0.024 * S, 16, 6, { closed: true, profile: 'strap', aspect: 0.55 });
        bodyPivot.add(markNamedPart(makeMesh('naval_collar_strap', strapGeo, matBrass)));
        strapGeo.dispose();

        // Dorsal armored hull plate
        const plateW = sMid.rx * 1.48;
        const plateL = L.len * 0.44;
        const plateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(plateW, plateL, 0.024 * S, 1 / (sMid.rx * 1.15), 0, { oval: 0.35, segX: 10, segY: 10 }));
        const dorsalPlate = markNamedPart(makeMesh('naval_dorsal_armor', plateGeo, matIron));
        dorsalPlate.rotation.x = -Math.PI * 0.5;
        dorsalPlate.position.set(0, sMid.topY + 0.012 * S, 0.04 * S);
        bodyPivot.add(dorsalPlate);
        plateGeo.dispose();
        decalHost = dorsalPlate;

        // Chunky 1.5x brass rivets along dorsal armor perimeter
        const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.016 * S, 6);
        for (const zR of [0.16 * S, -0.08 * S]) {
            for (const sgn of [-1, 1]) {
                const pR = torsoSpec.evalSurfaceAt(zR, sgn * (36 * Math.PI / 180), 0.028 * S);
                const riv = makeMesh(`naval_rivet_${sgn > 0 ? 'l' : 'r'}_${zR > 0 ? 'f' : 'r'}`, rivetGeo, matBrass);
                riv.position.set(pR[0], pR[1], pR[2]);
                riv.rotation.z = -sgn * 0.55;
                bodyPivot.add(riv);
            }
        }
        rivetGeo.dispose();

        // Asymmetric Right Flank (-X): Lodged wooden harpoon spear trophy
        const harpAnchor = torsoSpec.evalSurfaceAt(0.08 * S, -(56 * Math.PI / 180), -0.02 * S);
        const harpTip = [harpAnchor[0] - 0.28 * S, harpAnchor[1] + 0.22 * S, harpAnchor[2] - 0.12 * S];
        const harpShaft = makeStrutBetween('naval_harpoon_shaft', harpAnchor, harpTip, [0.016 * S, 0.012 * S], matWood, { embedA: 0.04 * S, embedB: 0.01 * S, radialSeg: 7, parent: bodyPivot });
        markNamedPart(harpShaft);
        const barbGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.012 * S], [0.016 * S, 0.055 * S], [0, 0.095 * S]], 6);
        const barbMesh = makeMesh('naval_harpoon_finial', barbGeo, matBrass);
        barbMesh.position.set(harpTip[0], harpTip[1], harpTip[2]);
        barbMesh.rotation.set(-0.28, 0, 0.90);
        bodyPivot.add(barbMesh);
        barbGeo.dispose();

        // Asymmetric Left Flank (+X): Hanging brass naval lantern
        const lanAnchor = torsoSpec.evalSurfaceAt(L.halfL * 0.42, 72 * Math.PI / 180, 0.01 * S);
        const lanCenter = [lanAnchor[0] + 0.075 * S, lanAnchor[1] - 0.05 * S, lanAnchor[2]];
        makeStrutBetween('naval_lantern_bracket', lanAnchor, [lanCenter[0], lanCenter[1] + 0.055 * S, lanCenter[2]], 0.012 * S, matBrass, { embedA: 0.03 * S, embedB: 0.01 * S, radialSeg: 6, parent: bodyPivot });
        const lanCapGeo = makeLatheProfile([
            [0, -0.062 * S], [L.rLantern * 0.85, -0.056 * S], [L.rLantern, -0.042 * S],
            [L.rLantern * 0.72, -0.038 * S], [0, -0.038 * S]
        ], 8);
        const lanBot = makeMesh('naval_lantern_base', lanCapGeo, matBrass);
        lanBot.position.set(lanCenter[0], lanCenter[1], lanCenter[2]);
        bodyPivot.add(lanBot);
        const lanTop = makeMesh('naval_lantern_cap', lanCapGeo, matBrass);
        lanTop.position.set(lanCenter[0], lanCenter[1], lanCenter[2]);
        lanTop.rotation.x = Math.PI;
        bodyPivot.add(lanTop);
        lanCapGeo.dispose();

        const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.56, 0));
        const lanCore = makeMesh('naval_lantern_core', lanCoreGeo, matGlow, false);
        lanCore.position.set(lanCenter[0], lanCenter[1], lanCenter[2]);
        bodyPivot.add(lanCore);
        lanCoreGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, -0.042 * S], [L.rLantern * 0.88, -0.038 * S], [L.rLantern * 0.96, 0],
            [L.rLantern * 0.88, 0.038 * S], [0, 0.042 * S]
        ], 10);
        const lanGlass = makeMesh('naval_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lanCenter[0], lanCenter[1], lanCenter[2]);
        bodyPivot.add(lanGlass);
        lanGlassGeo.dispose();
    }

    if (L.hasDreadnought) {
        // Twin dreadnought brass porthole rings on mid-rear flanks + iron rib band
        const rearBandPts = [];
        for (let i = 0; i <= 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            rearBandPts.push(torsoSpec.evalSurfaceAt(-L.halfL * 0.18, a, 0.012 * S));
        }
        const rearBandGeo = makeTaperedTube(rearBandPts, 0.020 * S, 16, 6, { closed: true, profile: 'strap', aspect: 0.5 });
        bodyPivot.add(markNamedPart(makeMesh('naval_rear_armor_band', rearBandGeo, matIron)));
        rearBandGeo.dispose();

        const portFrameGeo = new THREE.TorusGeometry(0.064 * S, 0.015 * S, 6, 12);
        const portGlassGeo = makeLatheProfile([[0, -0.008 * S], [0.056 * S, -0.008 * S], [0.056 * S, 0.010 * S], [0, 0.014 * S]], 10);
        for (const sgn of [-1, 1]) {
            const pPort = torsoSpec.evalSurfaceAt(-L.halfL * 0.02, sgn * (84 * Math.PI / 180), 0.012 * S);
            const portFrame = makeMesh(`naval_porthole_${sgn > 0 ? 'l' : 'r'}`, portFrameGeo, matBrass);
            portFrame.position.set(pPort[0], pPort[1], pPort[2]);
            portFrame.rotation.y = Math.PI * 0.5;
            bodyPivot.add(portFrame);

            const portGlass = makeMesh(`naval_porthole_glass_${sgn > 0 ? 'l' : 'r'}`, portGlassGeo, matGlass, false);
            portGlass.position.set(pPort[0], pPort[1], pPort[2]);
            portGlass.rotation.z = -sgn * Math.PI * 0.5;
            bodyPivot.add(portGlass);
        }
        portFrameGeo.dispose();
        portGlassGeo.dispose();

        // Twin dorsal brass pressure-vent stacks behind armor plate
        const ventGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.030 * S, 0.075 * S], [0.042 * S, 0.090 * S], [0.034 * S, 0.105 * S], [0, 0.105 * S]
        ], 8);
        for (const sgn of [-1, 1]) {
            const pVent = torsoSpec.evalSurfaceAt(-L.halfL * 0.30, sgn * (22 * Math.PI / 180), -0.01 * S);
            const vent = makeMesh(`naval_vent_stack_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matBrass);
            vent.position.set(pVent[0], pVent[1], pVent[2]);
            vent.rotation.set(-0.32, 0, -sgn * 0.24);
            bodyPivot.add(vent);
        }
        ventGeo.dispose();
    }

    // Mount circular naval kraken emblem decal cleanly on dorsal surface
    mountSurfaceDecal('naval_kraken_emblem', decalHost, matCrestDecal, [0.16 * S, 0.16 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: bodyPivot
    });

    // ---- 4. Head, Oversized Cephalopod Eyes, Monocle & Articulated Beak ----
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, -0.01 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-32, 32], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'abyssal_predator', headLen: L.headLen,
        craniumW: 0.34 * S, craniumH: 0.30 * S, snoutW: 0.26 * S, snoutH: 0.22 * S, snoutDrop: 0.01 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('squid_head', headGeo, matBody));
    headPivot.add(headMesh);

    // Oversized glossy lateral cephalopod eyes
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeRes = buildStylizedEye(`squid_eye_${side}`, {
            radius: L.rEye, irisColor: glowHex, scleraColor: '#0E1C28',
            pupilShape: 'horizontal', highlightStyle: 'anime_dual', showLash: false, showEyelid: true, eyelidColor: pal.fin, skinMat: matFin
        });
        eyeRes.group.position.set(sgn * 0.145 * S, 0.026 * S, 0.135 * S);
        eyeRes.group.rotation.y = sgn * 1.12;
        headPivot.add(eyeRes.group);

        // Sculpted fleshy brow ridge framing each eye
        const browGeo = makeTaperedTube([
            [sgn * 0.12 * S, 0.10 * S, 0.05 * S],
            [sgn * 0.16 * S, 0.115 * S, 0.14 * S],
            [sgn * 0.13 * S, 0.088 * S, 0.23 * S]
        ], [0.016 * S, 0.024 * S, 0.014 * S], 8, 6);
        headPivot.add(makeMesh(`squid_brow_${side}`, browGeo, matFin));
        browGeo.dispose();
    }

    // Asymmetric Left Eye (+X): Naval Brass Monocle Ring
    if (L.hasCorsair) {
        const monoGeo = new THREE.TorusGeometry(L.rEye * 1.14, 0.014 * S, 6, 14);
        const monocle = markNamedPart(makeMesh('naval_brass_monocle', monoGeo, matBrass));
        monocle.position.set(0.168 * S, 0.026 * S, 0.148 * S);
        monocle.rotation.y = 1.12;
        headPivot.add(monocle);
        monoGeo.dispose();
    }

    // Buccal lip ring + upper chitin beak + articulated lower jaw_pivot beak
    const lipGeo = new THREE.TorusGeometry(0.082 * S, 0.022 * S, 6, 12);
    const lipMesh = makeMesh('squid_buccal_collar', lipGeo, matBelly);
    lipMesh.position.set(0, -0.028 * S, L.headLen * 0.68);
    headPivot.add(lipMesh);
    lipGeo.dispose();

    const upperBeakGeo = makeTaperedTube([
        [0, 0.010 * S, L.headLen * 0.62],
        [0, 0.008 * S, L.headLen * 0.78],
        [0, -0.036 * S, L.headLen * 0.88]
    ], [0.042 * S, 0.030 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    headPivot.add(markNamedPart(makeMesh('squid_beak_upper', upperBeakGeo, matBeak)));
    upperBeakGeo.dispose();

    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.046 * S, L.headLen * 0.62], {
        role: 'jaw_hinge', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 38] }
    }));
    const jawOffset = makeOffsetGroup(jawPivot, 'jaw_offset', { rot: [0.18, 0, 0] });
    const lowerBeakGeo = makeTaperedTube([
        [0, 0, 0],
        [0, -0.012 * S, 0.11 * S],
        [0, 0.018 * S, 0.18 * S]
    ], [0.036 * S, 0.024 * S, 0.007 * S], 8, 6, { profile: 'd_trim', normalHint: [0, -1, 0] });
    jawOffset.add(markNamedPart(makeMesh('squid_beak_lower', lowerBeakGeo, matBeak)));
    lowerBeakGeo.dispose();

    // ---- 5. Two Long Skinned Whip-Club Feeding Tentacles ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tentPivot = markNamedPart(makeBonePivot(`tentacle_${side}_pivot`, headPivot, [sgn * 0.088 * S, -0.042 * S, L.headLen * 0.60], {
            role: 'feeding_tentacle', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-40, 40], z: [-25, 25] }
        }));

        const tPts = [
            [0, 0, -0.03 * S],
            [sgn * 0.12 * S, -0.05 * S, L.tentacleLen * 0.28],
            [sgn * 0.24 * S, 0.02 * S, L.tentacleLen * 0.58],
            [sgn * 0.18 * S, 0.10 * S, L.tentacleLen * 0.86],
            [sgn * 0.11 * S, 0.06 * S, L.tentacleLen]
        ];
        const tRads = [0.044 * S, 0.034 * S, 0.026 * S, 0.048 * S, 0.018 * S];
        const tentRes = makeSkinnedTube(`squid_tentacle_${side}`, tPts, tRads, matBody, {
            boneCount: 3, bonePrefix: `tentacle_${side}`, parent: tentPivot, tubularSeg: 16, radialSeg: 8
        });
        for (const b of tentRes.bones) {
            registerJoint(b, { role: 'tentacle_whip', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-35, 35], y: [-35, 35] } });
        }

        // Bioluminescent club pad & brass battle cuff on tentacle tip bone
        const clubGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.13 * S, 0.014 * S, { segments: 2, smoothness: 2.3 });
        const clubMesh = makeMesh(`squid_tentacle_club_${side}`, clubGeo, matBelly);
        clubMesh.position.set(0, -0.012 * S, 0.02 * S);
        tentRes.tipBone.add(clubMesh);
        clubGeo.dispose();

        for (const zOff of [-0.02 * S, 0.04 * S]) {
            const cDotGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
            const cDot = makeMesh(`squid_club_glow_${side}_${zOff > 0 ? 'f' : 'r'}`, cDotGeo, matGlow, false);
            cDot.position.set(0, -0.026 * S, zOff);
            tentRes.tipBone.add(cDot);
            cDotGeo.dispose();
        }

        if (L.hasCorsair) {
            const cuffGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 6, 10);
            const cuff = makeMesh(`naval_tentacle_cuff_${side}`, cuffGeo, matBrass);
            cuff.position.set(0, 0, -0.04 * S);
            tentRes.tipBone.add(cuff);
            cuffGeo.dispose();
        }
    }

    // ---- 6. Six Sculpted Sucker Arms Around the Beak ----
    const armConfigs = [
        { name: 'upper_l', sgn: 1, y0: 0.050, x0: 0.068, yMid: 0.13, xMid: 0.15, yTip: 0.08, xTip: 0.11 },
        { name: 'upper_r', sgn: -1, y0: 0.050, x0: -0.068, yMid: 0.13, xMid: -0.15, yTip: 0.08, xTip: -0.11 },
        { name: 'mid_l', sgn: 1, y0: -0.005, x0: 0.095, yMid: -0.01, xMid: 0.24, yTip: -0.07, xTip: 0.19 },
        { name: 'mid_r', sgn: -1, y0: -0.005, x0: -0.095, yMid: -0.01, xMid: -0.24, yTip: -0.07, xTip: -0.19 },
        { name: 'lower_l', sgn: 1, y0: -0.076, x0: 0.054, yMid: -0.16, xMid: 0.13, yTip: -0.21, xTip: 0.08 },
        { name: 'lower_r', sgn: -1, y0: -0.076, x0: -0.054, yMid: -0.16, xMid: -0.13, yTip: -0.21, xTip: -0.08 }
    ];
    const suckerGeo = makeLatheProfile([
        [0, 0], [L.rSucker * 0.72, 0], [L.rSucker, 0.012 * S], [L.rSucker * 0.78, 0.016 * S], [0, 0.010 * S]
    ], 7);

    for (const cfg of armConfigs) {
        const j = (rand() - 0.5) * 0.018 * S;
        const zBase = L.headLen * 0.56;
        const pts = [
            [cfg.x0 * S, cfg.y0 * S, zBase],
            [cfg.xMid * S + j, cfg.yMid * S + j, zBase + L.armLen * 0.48],
            [cfg.xTip * S, cfg.yTip * S - j, zBase + L.armLen]
        ];
        const armGeo = makeTaperedTube(pts, [0.044 * S, 0.030 * S, 0.012 * S], 10, 7);
        headPivot.add(makeMesh(`squid_arm_${cfg.name}`, armGeo, matBody));
        armGeo.dispose();

        // Twin sucker cups along the inner side of each arm
        for (const [k, frac] of [0.35, 0.65].entries()) {
            const p0 = pts[0], p1 = pts[1], p2 = pts[2];
            const inv = 1 - frac;
            const sx = inv * inv * p0[0] + 2 * inv * frac * p1[0] + frac * frac * p2[0] - cfg.sgn * 0.018 * S;
            const sy = inv * inv * p0[1] + 2 * inv * frac * p1[1] + frac * frac * p2[1] - 0.012 * S;
            const sz = inv * inv * p0[2] + 2 * inv * frac * p1[2] + frac * frac * p2[2];
            const cup = makeMesh(`squid_sucker_${cfg.name}_${k + 1}`, suckerGeo, matBelly);
            cup.position.set(sx, sy, sz);
            cup.rotation.z = cfg.sgn * 0.85;
            headPivot.add(cup);
        }
    }
    suckerGeo.dispose();

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('head_top', headPivot, [0, 0.16 * S, 0.12 * S], [0, 0, 0], { accepts: ['hat', 'helmet', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.01 * S, 0.16 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyPivot, [0, sRear.topY + 0.06 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider(mantleMesh, { name: 'col_squid_mantle', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_squid_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}