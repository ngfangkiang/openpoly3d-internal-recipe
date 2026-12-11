// Asset: chainmail_coif_hood | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted medieval riveted chainmail coif hood with padded arming liner, flared shoulder camail,
// optional cervelliere skullcap plate, articulated hinged brow-nasal visor, and rear tension tie-cord.

export const meta = {
    id: 'chainmail_coif_hood',
    name: 'Chainmail Coif Hood',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'hinged_visor', 'medieval_armor'],
    sceneTags: ['coif', 'chainmail', 'hood', 'helmet', 'medieval', 'knight', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'knight_steel', options: ['knight_steel', 'blackened_iron', 'gilded_crusader', 'ranger_bronze'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.16, step: 0.04 },
        mantleDrop: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasCrownPlate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Knight Steel Coif', values: { colorway: 'knight_steel', fitClearance: 1.0, mantleDrop: 1.0, openAmount: 0.0, hasCrownPlate: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Ranger Coif', values: { colorway: 'ranger_bronze', fitClearance: 0.92, mantleDrop: 0.65, openAmount: 0.5, hasCrownPlate: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Crusader Mail', values: { colorway: 'gilded_crusader', fitClearance: 1.12, mantleDrop: 1.35, openAmount: 0.0, hasCrownPlate: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Guard', values: { colorway: 'blackened_iron', fitClearance: 1.04, mantleDrop: 1.1, openAmount: 0.75, hasCrownPlate: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Visor Camail', values: { colorway: 'knight_steel', fitClearance: 1.0, mantleDrop: 1.25, openAmount: 1.0, hasCrownPlate: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['paladin_kite_shield', 'arming_sword_knight', 'heraldic_war_cloak', 'medieval_leather_pauldrons'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeHoodShell, makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['knight_steel', 'blackened_iron', 'gilded_crusader', 'ranger_bronze'], 'knight_steel');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.16, 1.0);
    const mantleDrop = clamp(options.mantleDrop, 0.65, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCrownPlate = options.hasCrownPlate !== undefined ? Boolean(options.hasCrownPlate) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, mantleDrop, openAmount, hasCrownPlate, nightMode, scale: S });

    const PALETTES = {
        knight_steel: { mail: '#9AA5B2', plate: '#C2CCD8', brass: '#D4A24C', leather: '#5A3A22', liner: '#3E4756', gem: '#FF9E2C', crestBg: '#2F486E' },
        blackened_iron: { mail: '#464E59', plate: '#5C6572', brass: '#B8893E', leather: '#3B281B', liner: '#2A252E', gem: '#00E5FF', crestBg: '#232833' },
        gilded_crusader: { mail: '#B2BCC8', plate: '#D6DEE8', brass: '#E2B456', leather: '#6B3D24', liner: '#8C2F39', gem: '#FF9E2C', crestBg: '#9B2B38' },
        ranger_bronze: { mail: '#7B746A', plate: '#9C8A70', brass: '#C99648', leather: '#4D3822', liner: '#2E543C', gem: '#4ADE80', crestBg: '#2E543C' }
    };
    const pal = PALETTES[colorway] || PALETTES.knight_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const headH = 0.42 * S;
    const headCenterY = -headH * 0.48;
    const baseExpand = Math.max(1.10, ((clr.innerRx || 0.215) / 0.195) * fitClearance);
    const L = strictLayout({
        S,
        headH,
        headCenterY,
        linerExpand: baseExpand,
        mailExpand: baseExpand + 0.045,
        plateExpand: baseExpand + 0.095,
        mantleTopY: headCenterY - headH * 0.34,
        mantleH: 0.155 * S * mantleDrop,
        rMantleInnerTop: Math.max((clr.innerRx || 0.215) * S * 0.84, 0.152 * S),
        rMantleFlare: 0.092 * S * mantleDrop,
        visorPivotY: headCenterY + headH * 0.10,
        visorPivotZ: 0.018 * S,
        rTempleX: (clr.innerRx || 0.215) * S * 1.12,
        rMedallion: 0.028 * S,
        rRivet: 0.0085 * S,
        rPin: 0.016 * S,
        rGem: 0.010 * S
    });

    const matMail = makeMat('mat_chainmail', 'primary_surface', {
        color: pal.mail, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'scales', normalScale: 0.88, weathering: 'subtle'
    });
    const matPlate = makeMat('mat_steel_plate', 'metal_hardware', {
        color: pal.plate, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal', normalScale: 0.45, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_leather_bind', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather', normalScale: 0.72
    });
    const matLiner = makeMat('mat_padded_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', normalScale: 0.65
    });
    const matGem = makeMat('mat_ward_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.12,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_coif_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5'
        });
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.knight_steel;
        if (matByName.mat_chainmail) matByName.mat_chainmail.color.set(p.mail);
        if (matByName.mat_steel_plate) matByName.mat_steel_plate.color.set(p.plate);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_leather_bind) matByName.mat_leather_bind.color.set(p.leather);
        if (matByName.mat_padded_liner) matByName.mat_padded_liner.color.set(p.liner);
        if (matByName.mat_ward_gem) {
            matByName.mat_ward_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_ward_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_ward_gem, p.gem, 1.35);
        }
    });

    // 1. Primary Conformal Padded Arming Liner + Outer Chainmail Coif Hood
    const linerGeo = makeHelmetShell(L.headH, {
        style: 'open_face',
        expand: L.linerExpand,
        crownExpand: L.linerExpand + 0.02,
        sideExpand: L.linerExpand,
        backExpand: L.linerExpand + 0.02,
        wallThick: 0.011 * S,
        faceOpenHalfWDeg: 55,
        faceTopElevDeg: 26,
        faceBotElevDeg: -36,
        cheekDropDeg: 28,
        napeDropDeg: 34,
        rimBevel: 0.005 * S
    });
    const linerMesh = markNamedPart(makeMesh('coif_padded_liner', linerGeo, matLiner));
    linerMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(linerMesh);

    const hoodGeo = makeHoodShell(L.headH, {
        style: 'nomad_drape',
        expand: L.mailExpand,
        crownExpand: L.mailExpand + 0.03,
        sideExpand: L.mailExpand + 0.02,
        backExpand: L.mailExpand + 0.04,
        wallThick: 0.018 * S,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 29,
        faceBotElevDeg: -33,
        aperturePower: 2.2,
        rimBevel: 0.006 * S,
        browPeak: 0.014 * S,
        browOverhang: 0.016 * S,
        tailLength: 0.035 * S,
        tailDroop: 0.025 * S,
        tailPinch: 0.55,
        neckDrapeDrop: 0.075 * S,
        shoulderFlare: 0.055 * S,
        foldAmp: 0.0055 * S,
        foldFreq: 8
    });
    const hoodMesh = markNamedPart(makeMesh('coif_mail_hood', hoodGeo, matMail));
    hoodMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(hoodMesh);

    // 2. Flared Shoulder Camail / Chainmail Mantle Skirt + Brass Border & Scalloped Fringe
    const rInTop = L.rMantleInnerTop;
    const rOutTop = rInTop + 0.024 * S;
    const rOutMid = rOutTop + L.rMantleFlare * 0.45;
    const rOutBot = rOutTop + L.rMantleFlare;
    const rInBot = rOutBot - 0.020 * S;
    const rInMid = rOutMid - 0.022 * S;
    const yTop = L.mantleTopY;
    const yMid = yTop - L.mantleH * 0.45;
    const yBot = yTop - L.mantleH;

    const mantleGeo = makeLatheProfile([
        [rInTop, yTop],
        [rOutTop, yTop],
        [rOutMid, yMid],
        [rOutBot, yBot],
        [rInBot, yBot],
        [rInMid, yMid],
        [rInTop, yTop]
    ], 28, [1.08, 1.0, 0.96], 28);
    const mantleMesh = markNamedPart(makeMesh('coif_mantle_skirt', mantleGeo, matMail));
    animGroup.add(mantleMesh);

    const hemPts = [];
    const hemSteps = 28;
    for (let i = 0; i < hemSteps; i++) {
        const a = (i / hemSteps) * Math.PI * 2;
        const scallopY = Math.sin(a * 14) * 0.004 * S;
        hemPts.push([
            Math.cos(a) * (rOutBot + 0.004 * S) * 1.08,
            yBot + 0.006 * S + scallopY,
            Math.sin(a) * (rOutBot + 0.004 * S) * 0.96
        ]);
    }
    const mantleHemMesh = markNamedPart(makeMesh('coif_mantle_brass_hem', makeTaperedTube(hemPts, 0.0085 * S, 36, 8, { closed: true, profile: 'd_trim' }), matBrass));
    animGroup.add(mantleHemMesh);

    // 3. Stitched Leather Face-Opening Binding + Crown Headband + Rear Tension Buckle
    const faceRimPts = [];
    const rimSamples = 24;
    for (let i = 0; i < rimSamples; i++) {
        const t = (i / rimSamples) * Math.PI * 2;
        const az = Math.cos(t) * 53;
        const el = -2 + Math.sin(t) * 32;
        const pt = evalVinylHeadPoint(L.headH, az, el, (L.mailExpand - 1.0) * L.headH * 0.48 + 0.020 * S);
        faceRimPts.push([pt[0], pt[1] + L.headCenterY, pt[2]]);
    }
    const faceTrimMesh = markNamedPart(makeMesh('coif_face_leather_trim', makeTaperedTube(faceRimPts, 0.0105 * S, 32, 8, { closed: true, profile: 'd_trim' }), matLeather));
    animGroup.add(faceTrimMesh);

    const bandPts = [];
    for (let i = 0; i < 24; i++) {
        const az = (i / 24) * 360;
        const el = 31 - Math.cos((az * Math.PI) / 180) * 5;
        const pt = evalVinylHeadPoint(L.headH, az, el, (L.mailExpand - 1.0) * L.headH * 0.48 + 0.024 * S);
        bandPts.push([pt[0], pt[1] + L.headCenterY, pt[2]]);
    }
    const crownBandMesh = markNamedPart(makeMesh('coif_crown_headband', makeTaperedTube(bandPts, 0.013 * S, 32, 8, { closed: true, profile: 'strap', aspect: 1.55, normalHint: [0, 1, 0] }), matLeather));
    animGroup.add(crownBandMesh);

    // Stud rivets around the leather headband (front, sides, back)
    const bandRivetAngles = [-145, -105, -60, 60, 105, 145];
    for (let i = 0; i < bandRivetAngles.length; i++) {
        const az = bandRivetAngles[i];
        const el = 31 - Math.cos((az * Math.PI) / 180) * 5;
        const pt = evalVinylHeadPoint(L.headH, az, el, (L.mailExpand - 1.0) * L.headH * 0.48 + 0.030 * S);
        const stud = makeMesh(`coif_band_stud_${i + 1}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matBrass);
        stud.position.set(pt[0], pt[1] + L.headCenterY, pt[2]);
        animGroup.add(stud);
    }

    // Rear brass tension buckle + skinned tension tie-cord on nape (back_34 hero detail)
    const rearBucklePt = evalVinylHeadPoint(L.headH, 180, 26, (L.mailExpand - 1.0) * L.headH * 0.48 + 0.028 * S);
    const rearBuckleY = rearBucklePt[1] + L.headCenterY;
    const rearBuckle = markNamedPart(makeMesh('coif_rear_tension_buckle', makeRoundedBox(0.052 * S, 0.038 * S, 0.020 * S, 0.006 * S, 2, 2.4), matBrass));
    rearBuckle.position.set(0, rearBuckleY, rearBucklePt[2] - 0.004 * S);
    animGroup.add(rearBuckle);

    const rearKeeper = makeMesh('coif_rear_strap_keeper', makeRoundedBox(0.024 * S, 0.044 * S, 0.024 * S, 0.005 * S, 2, 2.4), matLeather);
    rearKeeper.position.set(0, rearBuckleY, rearBucklePt[2] - 0.006 * S);
    animGroup.add(rearKeeper);

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, rearBuckleY - 0.014 * S, rearBucklePt[2] - 0.010 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 45], z: [-25, 25] }
    }));
    makeSkinnedTube('coif_rear_tie_cord', [
        [0, 0.008 * S, 0],
        [0.012 * S, -0.055 * S, -0.022 * S],
        [0.018 * S, -0.118 * S, -0.042 * S],
        [0.010 * S, -0.175 * S, -0.056 * S]
    ], [0.011 * S, 0.0095 * S, 0.0085 * S, 0.012 * S], matLeather, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, profile: 'strap', aspect: 0.55
    });

    // 4. Throat Cinch Strap + Asymmetric Left-Side Clasp Buckle + Front Heraldic Medallion
    const neckPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        neckPts.push([
            Math.cos(a) * (rOutTop + 0.006 * S) * 1.08,
            yTop - 0.008 * S,
            Math.sin(a) * (rOutTop + 0.006 * S) * 0.96
        ]);
    }
    const neckStrapMesh = markNamedPart(makeMesh('coif_neck_cinch_strap', makeTaperedTube(neckPts, 0.012 * S, 28, 8, { closed: true, profile: 'strap', aspect: 1.45, normalHint: [0, 1, 0] }), matLeather));
    animGroup.add(neckStrapMesh);

    // Asymmetric side cinch buckle + trailing tongue on anatomical left (+X)
    const sideBuckle = markNamedPart(makeMesh('coif_side_clasp_buckle', makeRoundedBox(0.020 * S, 0.036 * S, 0.042 * S, 0.006 * S, 2, 2.4), matBrass));
    sideBuckle.position.set((rOutTop + 0.014 * S) * 1.08, yTop - 0.008 * S, 0.032 * S);
    sideBuckle.rotation.y = 0.25;
    animGroup.add(sideBuckle);

    const sideTongue = makeMesh('coif_side_strap_tongue', makeTaperedTube([
        [(rOutTop + 0.014 * S) * 1.08, yTop - 0.014 * S, 0.026 * S],
        [(rOutTop + 0.034 * S) * 1.08, yTop - 0.058 * S, 0.042 * S],
        [(rOutTop + 0.056 * S) * 1.08, yTop - 0.102 * S, 0.054 * S]
    ], [0.012 * S, 0.010 * S, 0.007 * S], 10, 6, { profile: 'strap', aspect: 0.45 }), matLeather);
    animGroup.add(sideTongue);

    // Front circular brass heraldic throat medallion + canvas crest decal
    const medPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medallionGeo = makeBeveledExtrude(medPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const medallionMesh = markNamedPart(makeMesh('coif_throat_medallion', medallionGeo, matBrass));
    medallionMesh.position.set(0, yTop - 0.014 * S, (rOutTop + 0.010 * S) * 0.96);
    animGroup.add(medallionMesh);

    mountSurfaceDecal('coif_throat_crest_decal', medallionMesh, decalCrest, [L.rMedallion * 1.65, L.rMedallion * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    // 5. Optional Forged Steel Cervelliere Skullcap Plate + Sagittal Crest Ridge (Structure Knob)
    if (hasCrownPlate) {
        const skullcapGeo = makeHelmetShell(L.headH, {
            style: 'dome_helm',
            expand: L.plateExpand,
            crownExpand: L.plateExpand + 0.03,
            sideExpand: L.plateExpand,
            backExpand: L.plateExpand + 0.01,
            wallThick: 0.014 * S,
            bottomCutRatio: 0.16,
            frontCutRatio: 0.22,
            sideCutRatio: 0.14,
            backCutRatio: 0.10,
            crownRidge: 0.018 * S,
            rimBevel: 0.005 * S
        });
        const skullcapMesh = markNamedPart(makeMesh('coif_cervelliere_plate', skullcapGeo, matPlate));
        skullcapMesh.position.set(0, L.headCenterY, 0);
        animGroup.add(skullcapMesh);

        // Sagittal brass reinforcement ridge over top of crown (top_down & back_34 focal)
        const crestPts = [];
        for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            const el = 34 + Math.sin(u * Math.PI) * 56;
            const az = u <= 0.5 ? 0 : 180;
            const pt = evalVinylHeadPoint(L.headH, az, el, (L.plateExpand - 1.0) * L.headH * 0.48 + 0.026 * S);
            crestPts.push([pt[0], pt[1] + L.headCenterY, pt[2]]);
        }
        const crestMesh = markNamedPart(makeMesh('coif_crown_ridge', makeTaperedTube(crestPts, [0.010 * S, 0.016 * S, 0.010 * S], 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0] }), matBrass));
        animGroup.add(crestMesh);

        // Transverse reinforcement band across ear-to-ear crown
        const transPts = [];
        for (let i = 0; i <= 10; i++) {
            const u = i / 10;
            const el = 36 + Math.sin(u * Math.PI) * 54;
            const az = u <= 0.5 ? -90 : 90;
            const pt = evalVinylHeadPoint(L.headH, az, el, (L.plateExpand - 1.0) * L.headH * 0.48 + 0.022 * S);
            transPts.push([pt[0], pt[1] + L.headCenterY, pt[2]]);
        }
        const transBand = makeMesh('coif_transverse_band', makeTaperedTube(transPts, 0.010 * S, 14, 6, { profile: 'strap', aspect: 0.6 }), matBrass);
        animGroup.add(transBand);

        // Crown finial stud at apex
        const apexPt = evalVinylHeadPoint(L.headH, 0, 90, (L.plateExpand - 1.0) * L.headH * 0.48 + 0.036 * S);
        const apexFinial = makeMesh('coif_crown_finial', makeLatheProfile([
            [0, 0], [0.020 * S, 0], [0.016 * S, 0.012 * S], [0.008 * S, 0.028 * S], [0, 0.036 * S]
        ], 12), matBrass);
        apexFinial.position.set(0, apexPt[1] + L.headCenterY, apexPt[2]);
        animGroup.add(apexFinial);
    }

    // 6. Articulated Hinged Brow-Nasal Visor Assembly (visor_pivot, -X flips up)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', [-openAmount * (72 * Math.PI / 180), 0, 0]);

    // Twin temple trunnion bosses embedded into coif sides
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const boss = markNamedPart(makeMesh(`visor_trunnion_${side}`, makeLatheProfile([
            [0, -0.018 * S], [L.rPin * 1.15, -0.018 * S], [L.rPin * 1.15, 0.010 * S],
            [L.rPin * 0.85, 0.018 * S], [0, 0.018 * S]
        ], 12), matBrass));
        boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        boss.position.set(sgn * L.rTempleX, 0, 0);
        animGroup.add(boss);

        const hingeArm = makeMesh(`visor_hinge_arm_${side}`, makeRoundedBox(0.014 * S, 0.024 * S, 0.056 * S, 0.004 * S, 2, 2.4), matPlate);
        hingeArm.position.set(sgn * (L.rTempleX + 0.006 * S), 0.004 * S, 0.024 * S);
        visorOffset.add(hingeArm);
    }

    // Conformal armored brow visor plate using makeHelmetVisor
    const visorGeo = makeHelmetVisor(L.headH, {
        visorStyle: 'tactical_armored',
        helmetStyle: 'combat_helm',
        expand: L.mailExpand + 0.035,
        crownExpand: L.mailExpand + 0.04,
        sideExpand: L.mailExpand + 0.035,
        backExpand: L.mailExpand + 0.02,
        helmWallThick: 0.018 * S,
        visorThick: 0.013 * S,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 32,
        visorBotElevDeg: 9,
        aperturePower: 2.1,
        domeBulge: 0.014 * S,
        keelRidge: 0.009 * S,
        browStep: 0.006 * S,
        noseNotch: 0.010 * S,
        pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
    });
    const visorMesh = markNamedPart(makeMesh('coif_brow_visor', visorGeo, matPlate));
    visorOffset.add(visorMesh);

    // Sculpted central forged nasal guard descending from the brow visor
    const browFrontPt = evalVinylHeadPoint(L.headH, 0, 14, (L.mailExpand - 1.0) * L.headH * 0.48 + 0.046 * S);
    const nasalTopY = browFrontPt[1] + L.headCenterY - L.visorPivotY;
    const nasalTopZ = browFrontPt[2] - L.visorPivotZ;
    const nasalBar = markNamedPart(makeMesh('coif_nasal_guard', makeTaperedTube([
        [0, nasalTopY + 0.022 * S, nasalTopZ - 0.004 * S],
        [0, nasalTopY - 0.028 * S, nasalTopZ + 0.006 * S],
        [0, nasalTopY - 0.072 * S, nasalTopZ + 0.004 * S]
    ], [0.014 * S, 0.011 * S, 0.0085 * S], 10, 6, { profile: 'd_trim', aspect: 0.65 }), matPlate));
    visorOffset.add(nasalBar);

    const nasalTrim = makeMesh('coif_nasal_brass_rib', makeRoundedBox(0.010 * S, 0.076 * S, 0.009 * S, 0.003 * S, 2, 2.4), matBrass);
    nasalTrim.position.set(0, nasalTopY - 0.024 * S, nasalTopZ + 0.009 * S);
    visorOffset.add(nasalTrim);

    // Localized ward-rune gem boss on visor brow center (<= 10% night emissive focal)
    const gemBezel = makeMesh('coif_brow_gem_bezel', makeRoundedBox(0.032 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.4), matBrass);
    gemBezel.position.set(0, nasalTopY + 0.032 * S, nasalTopZ - 0.002 * S);
    gemBezel.rotation.z = Math.PI * 0.25;
    visorOffset.add(gemBezel);

    const browGem = markNamedPart(makeMesh('coif_brow_ward_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGem, false));
    browGem.position.set(0, nasalTopY + 0.032 * S, nasalTopZ + 0.006 * S);
    visorOffset.add(browGem);

    // 7. Standard Wearable Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_coif_crown',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, 0],
        radius: Math.max(0.24 * S, L.rTempleX * 1.05),
        layer: 'equipment'
    });
    addCollider({
        name: 'col_coif_mantle',
        type: 'box',
        parentNode: animGroup,
        center: [0, yMid, 0],
        halfExtents: [rOutBot * 1.08, L.mantleH * 0.55, rOutBot * 0.96],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}