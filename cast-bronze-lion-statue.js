// Asset: cast_bronze_lion_statue | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Sculpted cast-bronze guardian lion on a stepped marble-and-granite civic pedestal.
// Hero asymmetry: left paw rests on a burnished bronze orb; sculpted tail curls around the right haunch.

export const meta = {
    id: 'cast_bronze_lion_statue',
    name: 'Cast Bronze Lion Statue',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_statue', 'night_uplighting', 'equippable_sockets'],
    sceneTags: ['statue', 'lion', 'bronze', 'monument', 'pedestal', 'greco_roman', 'sculpture', 'courtyard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_bronze', options: ['aged_bronze', 'verdigris_patina', 'gilded_imperial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plinthHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        hasCornerLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Bronze Guardian', values: { colorway: 'aged_bronze', accentColor: '', plinthHeight: 1.15, hasCornerLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Courtyard Plinth Lion', values: { colorway: 'aged_bronze', accentColor: '', plinthHeight: 0.85, hasCornerLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Gilded Monument', values: { colorway: 'gilded_imperial', accentColor: '', plinthHeight: 1.45, hasCornerLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Uplit Verdigris Sentinel', values: { colorway: 'verdigris_patina', accentColor: '#FF9E2C', plinthHeight: 1.30, hasCornerLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Weathered Patina Bare', values: { colorway: 'verdigris_patina', accentColor: '#00E5FF', plinthHeight: 1.00, hasCornerLanterns: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['greco_roman_marble_column', 'civic_bronze_brazier', 'classical_stone_balustrade', 'laurel_courtyard_fountain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, createCreatureTorsoSpec, makeCreatureHeadLoft,
        makeSculptedPawOrHoof, placeOnPlinth, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_bronze', 'verdigris_patina', 'gilded_imperial'], 'aged_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plinthHeight = clamp(options.plinthHeight, 0.85, 1.45, 1.15);
    const hasCornerLanterns = options.hasCornerLanterns !== undefined ? Boolean(options.hasCornerLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, plinthHeight, hasCornerLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        aged_bronze: {
            bronze: '#7C5A38', mane: '#583E26', polished: '#C99B4E',
            marble: '#E5DDD0', granite: '#6E747E', glow: '#FF9E2C', plaqueBg: '#3A2B1D'
        },
        verdigris_patina: {
            bronze: '#4F7A6E', mane: '#35564E', polished: '#B58D4C',
            marble: '#DCD8CE', granite: '#5B626B', glow: '#FFAE42', plaqueBg: '#273C37'
        },
        gilded_imperial: {
            bronze: '#9E7438', mane: '#745124', polished: '#E0B85A',
            marble: '#EFEAE0', granite: '#4D525C', glow: '#FFC44D', plaqueBg: '#423018'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stepH = 0.22 * S;
    const dadoH = 0.24 * S;
    const corniceH = 0.18 * S;
    const shaftH = Math.max(0.38 * S, plinthHeight * S - stepH - dadoH - corniceH + 0.045 * S);
    const subH = 0.11 * S;
    const shaftBaseY = stepH + dadoH - 0.03 * S;
    const corniceY = shaftBaseY + shaftH - 0.015 * S;
    const subPlinthY = corniceY + corniceH - 0.015 * S;
    const lionBaseY = subPlinthY + subH - 0.012 * S;

    const L = strictLayout({
        S,
        stepW: 1.98 * S, stepH, stepD: 2.52 * S,
        dadoW: 1.66 * S, dadoH, dadoD: 2.18 * S,
        shaftW: 1.38 * S, shaftH, shaftD: 1.88 * S,
        corniceW: 1.62 * S, corniceH, corniceD: 2.12 * S,
        subW: 1.34 * S, subH, subD: 1.84 * S,
        shaftBaseY, corniceY, subPlinthY, lionBaseY,
        bodyLen: 1.24 * S, chestRx: 0.30 * S, chestRy: 0.31 * S,
        headLen: 0.44 * S, headW: 0.34 * S, headH: 0.33 * S,
        snoutW: 0.20 * S, snoutH: 0.17 * S,
        rOrb: 0.145 * S, rEye: 0.026 * S, rWreath: 0.21 * S,
        hasCornerLanterns
    });

    const matBronze = makeMat('mat_lion_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matMane = makeMat('mat_lion_mane', 'metal_hardware', {
        color: pal.mane, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle', aoMode: 'warm'
    });
    const matPolished = makeMat('mat_lion_polished', 'metal_hardware', {
        color: pal.polished, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal', aoMode: 'warm'
    });
    const matMarble = makeMat('mat_plinth_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matGranite = makeMat('mat_plinth_granite', 'stone_mineral', {
        color: pal.granite, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle'
    });
    const matGlow = makeMat('mat_uplight_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lion_bronze) matByName.mat_lion_bronze.color.set(p.bronze);
        if (matByName.mat_lion_mane) matByName.mat_lion_mane.color.set(p.mane);
        if (matByName.mat_lion_polished) matByName.mat_lion_polished.color.set(p.polished);
        if (matByName.mat_plinth_marble) matByName.mat_plinth_marble.color.set(p.marble);
        if (matByName.mat_plinth_granite) matByName.mat_plinth_granite.color.set(p.granite);
        if (matByName.mat_uplight_glow) {
            matByName.mat_uplight_glow.color.set(g);
            setDayEmissive(matByName.mat_uplight_glow, g, 0.18);
            setNightEmissive(matByName.mat_uplight_glow, g, 1.55);
        }
    });

    // --- 1. Monumental Stepped Pedestal ---
    const plinthGroup = makeGroup('statue_pedestal_group');
    animGroup.add(plinthGroup);

    const stepBase = markNamedPart(makeMesh('statue_step_base', bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.045 * S, 2, 2.45)), matGranite));
    stepBase.position.set(0, L.stepH * 0.5, 0);
    plinthGroup.add(stepBase);

    const dadoBase = markNamedPart(makeMesh('statue_plinth_dado', bakeConvexEdgeHighlight(makeRoundedBox(L.dadoW, L.dadoH, L.dadoD, 0.04 * S, 2, 2.5, 0.96)), matGranite));
    dadoBase.position.set(0, L.stepH + L.dadoH * 0.5 - 0.015 * S, 0);
    plinthGroup.add(dadoBase);

    const shaft = markNamedPart(makeMesh('statue_plinth_shaft', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.045 * S, 2, 2.5, 0.94)), matMarble));
    shaft.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    plinthGroup.add(shaft);

    const cornice = markNamedPart(makeMesh('statue_plinth_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.corniceW, L.corniceH, L.corniceD, 0.04 * S, 2, 2.5, 1.04)), matGranite));
    cornice.position.set(0, L.corniceY + L.corniceH * 0.5, 0);
    plinthGroup.add(cornice);

    const subPlinth = markNamedPart(makeMesh('statue_bronze_subplinth', bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subD, 0.03 * S, 2, 2.55)), matBronze));
    subPlinth.position.set(0, L.subPlinthY + L.subH * 0.5, 0);
    plinthGroup.add(subPlinth);

    const pilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.shaftH - 0.04 * S, 0.16 * S, 0.024 * S, 2, 2.55));
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.018 * S], [0.022 * S, 0.032 * S], [0, 0.034 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`statue_corner_pilaster_${tag}`, pilGeo, matGranite);
            pil.position.set(sx * (L.shaftW * 0.48), L.shaftBaseY + L.shaftH * 0.5, sz * (L.shaftD * 0.48));
            plinthGroup.add(pil);

            const bolt = makeMesh(`statue_anchor_bolt_${tag}`, boltGeo, matPolished);
            bolt.position.set(sx * (L.subW * 0.43), L.lionBaseY + 0.004 * S, sz * (L.subD * 0.43));
            plinthGroup.add(bolt);
        }
    }
    pilGeo.dispose();
    boltGeo.dispose();

    // Front engraved bronze plaque inside recessed panel (strictly proud of tapered shaft)
    const plaqueY = L.shaftBaseY + L.shaftH * 0.52;
    const plaqueH = Math.min(0.46 * S, L.shaftH * 0.68);
    const tPlaqueBot = Math.max(0, (plaqueY - plaqueH * 0.5 - L.shaftBaseY) / L.shaftH);
    const zShaftAtBot = L.shaftD * 0.5 * (1 - 0.06 * tPlaqueBot);

    const frontRecess = markNamedPart(makeMesh('statue_front_recess', makeRecessedPanel(0.86 * S, plaqueH, 0.11 * S, 0.065 * S, 0.05 * S, 0.014 * S, { upAxis: '+z' }), matBronze));
    frontRecess.position.set(0, plaqueY, zShaftAtBot + 0.042 * S);
    plinthGroup.add(frontRecess);

    const matPlaqueDecal = makeCanvasDecal('mat_statue_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.polished;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = pal.polished;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.fillText('LEO CUSTOS', w * 0.5, h * 0.39, w - 88);
        ctx2d.font = '600 24px Georgia, serif';
        ctx2d.fillText('CIVITAS · MCMXXIV', w * 0.5, h * 0.68, w - 96);
    }, { width: 512, height: 256, roughness: 0.32, metalness: 0.45 });
    mountSurfaceDecal('statue_plaque_inscription', frontRecess, matPlaqueDecal, [0.68 * S, plaqueH * 0.66], {
        face: '+z', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.005 * S, parent: plinthGroup
    });

    // Rear recessed medallion for back_34 richness
    const rearRecess = markNamedPart(makeMesh('statue_rear_recess', makeRecessedPanel(0.68 * S, plaqueH, 0.11 * S, 0.065 * S, 0.05 * S, 0.014 * S, { upAxis: '-z' }), matBronze));
    rearRecess.position.set(0, plaqueY, -(zShaftAtBot + 0.042 * S));
    plinthGroup.add(rearRecess);

    const matRearMedallion = makeCanvasDecal('mat_statue_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.plaqueBg, primaryColor: pal.polished, accentColor: pal.bronze
        });
    }, { width: 512, height: 512, roughness: 0.30, metalness: 0.48, clipCircle: true });
    const medDiam = Math.min(0.46 * S, plaqueH * 0.66);
    mountSurfaceDecal('statue_rear_medallion', rearRecess, matRearMedallion, [medDiam, medDiam], {
        face: '-z', shape: 'circle', insideRecess: true, recessDepth: 0.05 * S, surfaceOffset: 0.005 * S, parent: plinthGroup
    });

    // Side bronze laurel wreath reliefs
    const wreathPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        wreathPts.push([0, Math.sin(a) * L.rWreath, Math.cos(a) * L.rWreath]);
    }
    const wreathGeo = makeTaperedTube(wreathPts, 0.028 * S, 24, 8, { closed: true });
    const xShaftAtMid = L.shaftW * 0.5 * (1 - 0.06 * 0.52);
    for (const sx of [-1, 1]) {
        const wreath = makeMesh(`statue_side_wreath_${sx > 0 ? 'l' : 'r'}`, wreathGeo, matPolished);
        wreath.position.set(sx * (xShaftAtMid + 0.016 * S), plaqueY, 0);
        plinthGroup.add(wreath);
    }
    wreathGeo.dispose();

    // Optional corner bronze uplight lanterns & laurel festoons
    if (L.hasCornerLanterns) {
        const lampBodyGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.105 * S, 0.03 * S], [0.078 * S, 0.09 * S],
            [0.092 * S, 0.16 * S], [0.068 * S, 0.19 * S], [0, 0.19 * S]
        ], 12);
        const lensGeo = new THREE.SphereGeometry(0.055 * S, 10, 8);
        for (const [fx, fz, tag] of [
            [0.84, 0.86, 'lf'], [-0.84, 0.86, 'rf'], [0.84, -0.86, 'lb'], [-0.84, -0.86, 'rb']
        ]) {
            const lamp = makeMesh(`statue_uplight_housing_${tag}`, lampBodyGeo, matMane);
            placeOnPlinth(lamp, stepBase, { xRatio: fx, zRatio: fz, margin: 0.06 * S, embed: 0.018 * S });
            plinthGroup.add(lamp);

            const lens = makeMesh(`statue_uplight_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(lamp.position.x, lamp.position.y + 0.185 * S, lamp.position.z);
            lens.scale.set(1, 0.58, 1);
            plinthGroup.add(lens);
        }
        lampBodyGeo.dispose();
        lensGeo.dispose();

        const swagY = L.corniceY - 0.05 * S;
        const swagPts = [];
        for (let k = 0; k <= 8; k++) {
            const u = k / 8;
            const x = (-0.58 + 1.16 * u) * S;
            const sag = Math.sin(u * Math.PI) * 0.12 * S;
            swagPts.push([x, swagY - sag, 0]);
        }
        const swagGeo = makeTaperedTube(swagPts, [0.022 * S, 0.036 * S, 0.022 * S], 14, 8);
        for (const sz of [-1, 1]) {
            const swag = makeMesh(`statue_laurel_swag_${sz > 0 ? 'f' : 'b'}`, swagGeo, matPolished);
            swag.position.set(0, 0, sz * (L.shaftD * 0.49 + 0.02 * S));
            plinthGroup.add(swag);
        }
        swagGeo.dispose();
    }

    // --- 2. Sculpted Cast Bronze Guardian Lion ---
    const lionGroup = makeGroup('statue_lion_sculpture');
    animGroup.add(lionGroup);

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.72, 0.88, 0.12 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.035,
        sternalKeel: 0.05,
        bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.15, ribFluting: 0.05, flankTuck: 0.13, haunchFlare: 0.17 }
    });
    const torsoGeo = bakeConvexEdgeHighlight(torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16, capStart: true, capEnd: true, smoothCapNormals: true }));
    const torsoMesh = markNamedPart(makeMesh('statue_lion_torso', torsoGeo, matBronze));
    const torsoPivotY = L.lionBaseY + 0.36 * S;
    const torsoPivotZ = -0.08 * S;
    torsoMesh.position.set(0, torsoPivotY, torsoPivotZ);
    torsoMesh.rotation.x = -0.34;
    lionGroup.add(torsoMesh);

    // Muscular neck rising proudly from the arched chest
    const neckPts = [
        [0, torsoPivotY + 0.10 * S, torsoPivotZ + 0.34 * S],
        [0, torsoPivotY + 0.36 * S, torsoPivotZ + 0.46 * S],
        [0, torsoPivotY + 0.56 * S, torsoPivotZ + 0.52 * S]
    ];
    const neckGeo = bakeConvexEdgeHighlight(makeTaperedTube(neckPts, [0.24 * S, 0.21 * S, 0.17 * S], 12, 12));
    const neckMesh = markNamedPart(makeMesh('statue_lion_neck', neckGeo, matBronze));
    lionGroup.add(neckMesh);

    // Sculpted lion head with slight regal yaw asymmetry
    const headPivotY = torsoPivotY + 0.62 * S;
    const headPivotZ = torsoPivotZ + 0.54 * S;
    const headGroup = makeGroup('statue_lion_head_group');
    headGroup.position.set(0, headPivotY, headPivotZ);
    headGroup.rotation.set(0.06, 0.09, 0);
    lionGroup.add(headGroup);

    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.028 * S,
        browRidge: 0.09,
        cheekboneFlare: 0.13,
        tubularSeg: 14,
        radialSeg: 14
    };
    const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft(headSpec));
    const headMesh = markNamedPart(makeMesh('statue_lion_head', headGeo, matBronze));
    headGroup.add(headMesh);

    // Feline facial sculpture: brow ridges, eyes, broad nose, muzzle pads, jaw, chin tuft, ears
    const browGeo = makeRoundedBox(0.085 * S, 0.036 * S, 0.065 * S, 0.014 * S, 1, 2.3);
    const eyeGeo = new THREE.SphereGeometry(L.rEye, 10, 8);
    const muzzleGeo = makeSmoothBlob(0.064 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.15 });
    const earGeo = makeLatheProfile([[0, 0], [0.056 * S, 0.01 * S], [0.062 * S, 0.048 * S], [0.042 * S, 0.088 * S], [0, 0.098 * S]], 10, [1.0, 1.0, 0.55]);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const brow = makeMesh(`statue_lion_brow_${side}`, browGeo, matMane);
        brow.position.set(sx * 0.075 * S, 0.078 * S, 0.165 * S);
        brow.rotation.set(0.18, sx * -0.22, sx * -0.22);
        headGroup.add(brow);

        const eye = makeMesh(`statue_lion_eye_${side}`, eyeGeo, matPolished);
        eye.position.set(sx * 0.076 * S, 0.045 * S, 0.168 * S);
        headGroup.add(eye);

        const muz = makeMesh(`statue_lion_muzzle_${side}`, muzzleGeo, matBronze);
        muz.position.set(sx * 0.056 * S, -0.028 * S, 0.275 * S);
        headGroup.add(muz);

        const ear = makeMesh(`statue_lion_ear_${side}`, earGeo, matBronze);
        ear.position.set(sx * 0.125 * S, 0.135 * S, 0.015 * S);
        ear.rotation.set(0.22, sx * 0.35, sx * -0.42);
        headGroup.add(ear);
    }
    browGeo.dispose();
    eyeGeo.dispose();
    muzzleGeo.dispose();
    earGeo.dispose();

    const noseMesh = makeMesh('statue_lion_nose', makeRoundedBox(0.088 * S, 0.062 * S, 0.068 * S, 0.022 * S, 2, 2.2), matPolished);
    noseMesh.position.set(0, 0.008 * S, 0.315 * S);
    headGroup.add(noseMesh);

    const jawMesh = makeMesh('statue_lion_jaw', makeRoundedBox(0.145 * S, 0.078 * S, 0.185 * S, 0.028 * S, 2, 2.3), matBronze);
    jawMesh.position.set(0, -0.085 * S, 0.195 * S);
    jawMesh.rotation.x = 0.08;
    headGroup.add(jawMesh);

    const chinTuft = makeMesh('statue_lion_chin_tuft', makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 8, amp: 0.12, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.9 }), matMane);
    chinTuft.position.set(0, -0.135 * S, 0.21 * S);
    headGroup.add(chinTuft);

    // Layered Sculpted Bronze Mane (Core Ruff + 14 Flowing Radial Locks + Dorsal Ridge)
    const maneCore = markNamedPart(makeMesh('statue_lion_mane_core', makeSmoothBlob(0.32 * S, { wSeg: 14, hSeg: 12, amp: 0.08, scaleX: 1.08, scaleY: 1.18, scaleZ: 1.02 }), matMane));
    maneCore.position.set(0, -0.03 * S, -0.08 * S);
    headGroup.add(maneCore);

    const maneBib = markNamedPart(makeMesh('statue_lion_mane_bib', makeSmoothBlob(0.26 * S, { wSeg: 12, hSeg: 10, amp: 0.09, scaleX: 1.05, scaleY: 1.25, scaleZ: 0.85 }), matMane));
    maneBib.position.set(0, torsoPivotY + 0.28 * S, torsoPivotZ + 0.56 * S);
    lionGroup.add(maneBib);

    const lockCount = 14;
    for (let i = 0; i < lockCount; i++) {
        const ang = (i / lockCount) * Math.PI * 2;
        const jit = (rand() - 0.5) * 0.08;
        const rStart = 0.18 * S;
        const rMid = (0.31 + (i % 2) * 0.05) * S;
        const rTip = (0.28 + (i % 2) * 0.04) * S;
        const sx = Math.sin(ang + jit);
        const sy = Math.cos(ang + jit);
        const lPts = [
            [sx * rStart, sy * rStart, 0.04 * S],
            [sx * rMid, sy * rMid - 0.03 * S, -0.10 * S],
            [sx * rTip, sy * rTip - 0.09 * S, -0.25 * S]
        ];
        const lockGeo = makeTaperedTube(lPts, [0.068 * S, 0.056 * S, 0.018 * S], 8, 7);
        const lockMat = i % 3 === 0 ? matBronze : matMane;
        headGroup.add(makeMesh(`statue_mane_lock_${i + 1}`, lockGeo, lockMat));
        lockGeo.dispose();
    }

    const dorsalManePts = [
        [0, torsoPivotY + 0.50 * S, torsoPivotZ + 0.34 * S],
        [0, torsoPivotY + 0.42 * S, torsoPivotZ + 0.16 * S],
        [0, torsoPivotY + 0.30 * S, torsoPivotZ - 0.04 * S]
    ];
    const dorsalMane = makeMesh('statue_mane_dorsal_ridge', makeTaperedTube(dorsalManePts, [0.18 * S, 0.14 * S, 0.05 * S], 10, 8, { aspect: 1.2, normalHint: [0, 1, 0] }), matMane);
    lionGroup.add(dorsalMane);

    // --- 3. Hero Asymmetry: Burnished Guardian Orb Under Left Forepaw ---
    const orbX = 0.25 * S;
    const orbZ = 0.62 * S;
    const orbY = L.lionBaseY + L.rOrb + 0.014 * S;

    const cradleGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.142 * S, 0.022 * S], [0.122 * S, 0.050 * S], [0.075 * S, 0.028 * S], [0, 0.022 * S]
    ], 14);
    const orbCradle = makeMesh('statue_orb_cradle', cradleGeo, matMane);
    orbCradle.position.set(orbX, L.lionBaseY - 0.004 * S, orbZ);
    lionGroup.add(orbCradle);
    cradleGeo.dispose();

    const orbMesh = markNamedPart(makeMesh('statue_guardian_orb', new THREE.SphereGeometry(L.rOrb, 16, 12), matPolished));
    orbMesh.position.set(orbX, orbY, orbZ);
    lionGroup.add(orbMesh);

    const orbBand = makeMesh('statue_guardian_orb_band', new THREE.TorusGeometry(L.rOrb * 1.01, 0.014 * S, 8, 20), matMane);
    orbBand.position.set(orbX, orbY, orbZ);
    orbBand.rotation.x = Math.PI * 0.5;
    lionGroup.add(orbBand);

    // --- 4. Forelegs & Hindquarters (Anchored Solidly to Torso & Sub-Plinth) ---
    const shoulderGeo = makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.18, scaleZ: 1.05 });

    // Right Foreleg (planted firmly on bronze sub-plinth)
    const shR = makeMesh('statue_shoulder_r', shoulderGeo, matBronze);
    shR.position.set(-0.24 * S, torsoPivotY + 0.14 * S, torsoPivotZ + 0.36 * S);
    lionGroup.add(shR);

    const legFRPts = [
        [-0.24 * S, torsoPivotY + 0.14 * S, torsoPivotZ + 0.38 * S],
        [-0.25 * S, L.lionBaseY + 0.24 * S, 0.42 * S],
        [-0.24 * S, L.lionBaseY + 0.065 * S, 0.56 * S]
    ];
    const legFR = markNamedPart(makeMesh('statue_foreleg_r', bakeConvexEdgeHighlight(makeTaperedTube(legFRPts, [0.125 * S, 0.095 * S, 0.078 * S], 12, 10)), matBronze));
    lionGroup.add(legFR);

    const pawFR = makeSculptedPawOrHoof('statue_paw_fr', 'feline_paw', { primary: matBronze, claw: matPolished, pad: matMane }, { scale: 0.96 * S });
    pawFR.position.set(-0.24 * S, L.lionBaseY + 0.048 * S, 0.62 * S);
    lionGroup.add(pawFR);

    // Left Foreleg (raised heroically onto the burnished guardian orb)
    const shL = makeMesh('statue_shoulder_l', shoulderGeo, matBronze);
    shL.position.set(0.24 * S, torsoPivotY + 0.16 * S, torsoPivotZ + 0.36 * S);
    lionGroup.add(shL);
    shoulderGeo.dispose();

    const legFLPts = [
        [0.24 * S, torsoPivotY + 0.16 * S, torsoPivotZ + 0.38 * S],
        [0.27 * S, L.lionBaseY + 0.38 * S, 0.45 * S],
        [orbX, orbY + L.rOrb + 0.025 * S, orbZ - 0.04 * S]
    ];
    const legFL = markNamedPart(makeMesh('statue_foreleg_l', bakeConvexEdgeHighlight(makeTaperedTube(legFLPts, [0.125 * S, 0.096 * S, 0.078 * S], 12, 10)), matBronze));
    lionGroup.add(legFL);

    const pawFL = makeSculptedPawOrHoof('statue_paw_fl', 'feline_paw', { primary: matBronze, claw: matPolished, pad: matMane }, { scale: 0.96 * S });
    pawFL.position.set(orbX, orbY + L.rOrb + 0.022 * S, orbZ + 0.02 * S);
    pawFL.rotation.x = 0.28;
    lionGroup.add(pawFL);

    // Rear Haunches & Folded Hind Legs
    const haunchGeo = makeSmoothBlob(0.22 * S, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 0.78, scaleY: 1.05, scaleZ: 1.22 });
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const haunch = markNamedPart(makeMesh(`statue_haunch_${side}`, haunchGeo, matBronze));
        haunch.position.set(sx * 0.22 * S, L.lionBaseY + 0.21 * S, -0.44 * S);
        lionGroup.add(haunch);

        const hindPts = [
            [sx * 0.24 * S, L.lionBaseY + 0.14 * S, -0.58 * S],
            [sx * 0.27 * S, L.lionBaseY + 0.075 * S, -0.34 * S],
            [sx * 0.26 * S, L.lionBaseY + 0.055 * S, -0.10 * S]
        ];
        const hindLeg = makeMesh(`statue_hindleg_${side}`, makeTaperedTube(hindPts, [0.105 * S, 0.082 * S, 0.072 * S], 10, 9), matBronze);
        lionGroup.add(hindLeg);

        const pawR = makeSculptedPawOrHoof(`statue_paw_r${side}`, 'feline_paw', { primary: matBronze, claw: matPolished, pad: matMane }, { scale: 0.92 * S });
        pawR.position.set(sx * 0.26 * S, L.lionBaseY + 0.045 * S, -0.02 * S);
        pawR.rotation.y = sx * 0.18;
        lionGroup.add(pawR);
    }
    haunchGeo.dispose();

    // Sweeping Sculpted Bronze Tail (wraps around right haunch -X for back_34 & top_down silhouette)
    const tailPts = [
        [0, L.lionBaseY + 0.20 * S, -0.62 * S],
        [-0.14 * S, L.lionBaseY + 0.075 * S, -0.74 * S],
        [-0.36 * S, L.lionBaseY + 0.052 * S, -0.62 * S],
        [-0.42 * S, L.lionBaseY + 0.058 * S, -0.34 * S],
        [-0.39 * S, L.lionBaseY + 0.115 * S, -0.08 * S]
    ];
    const tailMesh = markNamedPart(makeMesh('statue_lion_tail', makeTaperedTube(tailPts, [0.055 * S, 0.042 * S, 0.036 * S, 0.032 * S, 0.028 * S], 18, 8), matBronze));
    lionGroup.add(tailMesh);

    const tuftGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0.02 * S], [0.068 * S, 0.075 * S], [0.056 * S, 0.145 * S], [0.022 * S, 0.20 * S], [0, 0.225 * S]
    ], 10);
    const tailTuft = markNamedPart(makeMesh('statue_lion_tail_tuft', tuftGeo, matMane));
    tailTuft.position.set(-0.39 * S, L.lionBaseY + 0.112 * S, -0.08 * S);
    tailTuft.rotation.set(1.18, 0.14, 0);
    lionGroup.add(tailTuft);
    tuftGeo.dispose();

    // --- 5. Standard Sockets & Colliders ---
    addSocket('front_entry', animGroup, [0, L.stepH, L.stepD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, headPivotY + L.headH * 0.68, headPivotZ], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinthGroup, { name: 'col_statue_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lionGroup, { name: 'col_statue_lion', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}