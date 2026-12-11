// Asset: toucan | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 2C aquatic_flyer (Avian) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: Teardrop keel torso, 3-stage Z-fold feathered wings, oversized curved toucan beak, zygodactyl tucked talons

export const meta = {
    id: 'toucan',
    name: 'Toco Toucan',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_bird', 'tropical_avian', 'wing_glide'],
    sceneTags: ['toucan', 'bird', 'tropical', 'avian', 'flyer', 'wildlife', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'toco_classic', options: ['toco_classic', 'keel_billed', 'emerald_toucanet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.32, min: 1.06, max: 1.58, step: 0.06 },
        beakLength: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasPlumeCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Toco Toucan', values: { colorway: 'toco_classic', accentColor: '', wingSpan: 1.32, beakLength: 0.36, hasPlumeCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Emerald Toucanet', values: { colorway: 'emerald_toucanet', accentColor: '', wingSpan: 1.06, beakLength: 0.28, hasPlumeCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Canopy Sovereign', values: { colorway: 'keel_billed', accentColor: '', wingSpan: 1.58, beakLength: 0.44, hasPlumeCrest: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Canopy', values: { colorway: 'toco_classic', accentColor: '#00E5FF', wingSpan: 1.36, beakLength: 0.36, hasPlumeCrest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Keel-Billed Glider', values: { colorway: 'keel_billed', accentColor: '#FF9E2C', wingSpan: 1.20, beakLength: 0.40, hasPlumeCrest: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scarlet_macaw', 'jungle_hornbill', 'tropical_canopy_branch', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, buildCreatureFacialFeatures, evalCreatureHeadPoint,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo, buildCreatureTail,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeLatheProfile,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['toco_classic', 'keel_billed', 'emerald_toucanet'], 'toco_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.06, 1.58, 1.32);
    const beakLength = clamp(options.beakLength, 0.28, 0.44, 0.36);
    const hasPlumeCrest = options.hasPlumeCrest !== undefined ? Boolean(options.hasPlumeCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, beakLength, hasPlumeCrest, nightMode, scale: S });

    const PALETTES = {
        toco_classic: {
            body: '#1F242D',
            covert: '#2A313D',
            wingTip: '#141820',
            bib: '#F8F2E4',
            collar: '#F48C25',
            beak: '#F57B20',
            beakRidge: '#F8C537',
            beakTip: '#1A1D24',
            eyeRing: '#3298DC',
            vent: '#D63848',
            rump: '#F5EFE2',
            foot: '#4B6884',
            glow: '#00E5FF'
        },
        keel_billed: {
            body: '#1D2129',
            covert: '#29303B',
            wingTip: '#13161C',
            bib: '#F6D038',
            collar: '#D93B3B',
            beak: '#7BC942',
            beakRidge: '#F59B23',
            beakTip: '#C9303E',
            eyeRing: '#3EB8E8',
            vent: '#D93B3B',
            rump: '#F5F0E4',
            foot: '#4E7AA3',
            glow: '#FF9E2C'
        },
        emerald_toucanet: {
            body: '#2E7D4A',
            covert: '#3B965B',
            wingTip: '#1E5231',
            bib: '#E8F5E4',
            collar: '#E8B838',
            beak: '#F2BE2C',
            beakRidge: '#FAF096',
            beakTip: '#9E3228',
            eyeRing: '#58C4D8',
            vent: '#C84238',
            rump: '#67B868',
            foot: '#5B6D78',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.toco_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const torsoLen = 0.56 * S;
    const halfL = torsoLen * 0.5;
    const chestRx = 0.145 * S;
    const chestRy = 0.165 * S;
    const scapulaHalfW = chestRx * 0.86;
    const wingSpanM = wingSpan * S;
    const halfWingM = Math.max(0.32 * S, wingSpanM * 0.5 - scapulaHalfW);

    const L = strictLayout({
        S,
        torsoLen,
        halfL,
        chestRx,
        chestRy,
        scapulaHalfW,
        wingSpan: wingSpanM,
        humerusLen: halfWingM * 0.34,
        radiusLen: halfWingM * 0.36,
        manusLen: halfWingM * 0.30,
        headLen: 0.21 * S,
        craniumW: 0.165 * S,
        craniumH: 0.160 * S,
        beakLen: beakLength * S,
        beakBaseH: 0.118 * S,
        beakBaseW: 0.082 * S,
        tailRootLen: 0.16 * S,
        tailFeatherLen: 0.34 * S,
        hasPlumeCrest
    });

    const matBody = makeMat('mat_toucan_body', 'primary_surface', { color: pal.body, roughness: 0.56, metalness: 0.04, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_toucan_covert', 'secondary_trim', { color: pal.covert, roughness: 0.62, metalness: 0.03, microKind: 'cloth_fold' });
    const matWingTip = makeMat('mat_toucan_wing_tip', 'primary_surface', { color: pal.wingTip, roughness: 0.52, metalness: 0.05 });
    const matBib = makeMat('mat_toucan_bib', 'cloth_accent', { color: pal.bib, roughness: 0.66, metalness: 0.02, microKind: 'cloth_fold' });
    const matCollar = makeMat('mat_toucan_collar', 'secondary_trim', { color: pal.collar, roughness: 0.58, metalness: 0.03 });
    const matBeak = makeMat('mat_toucan_beak', 'organic_skin', { color: pal.beak, roughness: 0.34, metalness: 0.06, microKind: 'horn_bone' });
    const matBeakRidge = makeMat('mat_toucan_beak_ridge', 'secondary_trim', { color: pal.beakRidge, roughness: 0.30, metalness: 0.06, microKind: 'horn_bone' });
    const matBeakTip = makeMat('mat_toucan_beak_tip', 'secondary_trim', { color: pal.beakTip, roughness: 0.28, metalness: 0.08 });
    const matEyeRing = makeMat('mat_toucan_eye_ring', 'organic_skin', { color: pal.eyeRing, roughness: 0.42, metalness: 0.04 });
    const matVent = makeMat('mat_toucan_vent', 'cloth_accent', { color: pal.vent, roughness: 0.64, metalness: 0.02 });
    const matRump = makeMat('mat_toucan_rump', 'cloth_accent', { color: pal.rump, roughness: 0.64, metalness: 0.02 });
    const matFoot = makeMat('mat_toucan_foot', 'organic_skin', { color: pal.foot, roughness: 0.68, metalness: 0.03, microKind: 'scales' });
    const matClaw = makeMat('mat_toucan_claw', 'metal_hardware', { color: '#262A32', roughness: 0.28, metalness: 0.14 });
    const matBrass = makeMat('mat_toucan_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_toucan_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.toco_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_toucan_body) matByName.mat_toucan_body.color.set(p.body);
        if (matByName.mat_toucan_covert) matByName.mat_toucan_covert.color.set(p.covert);
        if (matByName.mat_toucan_wing_tip) matByName.mat_toucan_wing_tip.color.set(p.wingTip);
        if (matByName.mat_toucan_bib) matByName.mat_toucan_bib.color.set(p.bib);
        if (matByName.mat_toucan_collar) matByName.mat_toucan_collar.color.set(p.collar);
        if (matByName.mat_toucan_beak) matByName.mat_toucan_beak.color.set(p.beak);
        if (matByName.mat_toucan_beak_ridge) matByName.mat_toucan_beak_ridge.color.set(p.beakRidge);
        if (matByName.mat_toucan_beak_tip) matByName.mat_toucan_beak_tip.color.set(p.beakTip);
        if (matByName.mat_toucan_eye_ring) matByName.mat_toucan_eye_ring.color.set(p.eyeRing);
        if (matByName.mat_toucan_vent) matByName.mat_toucan_vent.color.set(p.vent);
        if (matByName.mat_toucan_rump) matByName.mat_toucan_rump.color.set(p.rump);
        if (matByName.mat_toucan_foot) matByName.mat_toucan_foot.color.set(p.foot);
        if (matByName.mat_toucan_glow) {
            matByName.mat_toucan_glow.color.set(g);
            setDayEmissive(matByName.mat_toucan_glow, g, 0.18);
            setNightEmissive(matByName.mat_toucan_glow, g, 1.55);
        }
    });

    // 1. Root & Pitched Avian Body Offset (zeroed rest pose on body_pivot)
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.74, 0.52, 0.025 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.18
    });
    bodyOffset.add(markNamedPart(makeMesh('toucan_torso', torsoSpec.makeTorsoGeo(), matBody)));

    // Throat Bib & Golden Collar Trim on front chest
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const bibGeo = makeCurvedPatch(sFront.rx * 1.42, L.torsoLen * 0.42, 0.010 * S, 1 / (sFront.rx * 0.96), 0.35 / L.torsoLen, { oval: 0.90 });
    const bibMesh = makeMesh('toucan_throat_bib', bibGeo, matBib);
    bibMesh.rotation.x = Math.PI * 0.36;
    bibMesh.position.set(0, sFront.botY + 0.032 * S, L.halfL * 0.44);
    bodyOffset.add(bibMesh);
    bibGeo.dispose();

    const collarPts = [];
    for (let i = 0; i <= 8; i++) {
        const u = (i / 8) * 2 - 1;
        const ang = Math.PI + u * (Math.PI * 0.36);
        collarPts.push(torsoSpec.evalSurfaceAt(L.halfL * 0.18 + (1 - u * u) * 0.04 * S, ang, 0.008 * S));
    }
    const collarGeo = makeTaperedTube(collarPts, [0.008 * S, 0.013 * S, 0.015 * S, 0.013 * S, 0.008 * S], 12, 6, { profile: 'ribbon', aspect: 0.65 });
    bodyOffset.add(makeMesh('toucan_collar_trim', collarGeo, matCollar));
    collarGeo.dispose();

    // Upper Rump Covert & Lower Crimson Vent Coverts (Back-3/4 & Top-Down Polish)
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.68);
    const rumpGeo = makeCurvedPatch(sRear.rx * 1.48, L.torsoLen * 0.24, 0.010 * S, 1 / (sRear.rx * 1.05), 0, { oval: 0.88 });
    const rumpMesh = makeMesh('toucan_rump_covert', rumpGeo, matRump);
    rumpMesh.rotation.x = -Math.PI * 0.46;
    rumpMesh.position.set(0, sRear.topY + 0.004 * S, -L.halfL * 0.66);
    bodyOffset.add(rumpMesh);
    rumpGeo.dispose();

    const ventGeo = makeCurvedPatch(sRear.rx * 1.32, L.torsoLen * 0.26, 0.010 * S, 1 / (sRear.rx * 1.05), 0, { oval: 0.85 });
    const ventMesh = makeMesh('toucan_vent_covert', ventGeo, matVent);
    ventMesh.rotation.x = Math.PI * 0.56;
    ventMesh.position.set(0, sRear.botY - 0.002 * S, -L.halfL * 0.62);
    bodyOffset.add(ventMesh);
    ventGeo.dispose();

    // 2. Skinned Neck & Counter-Pitched Head
    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matBib, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.05 * S,
        embedHead: 0.04 * S,
        neckH: 0.13 * S,
        neckFwd: 0.07 * S,
        rBase: L.chestRy * 0.56,
        rMid: L.chestRy * 0.48,
        rTip: L.chestRy * 0.44,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'toucan_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-40, 40], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });

    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.craniumW * 0.46,
        snoutH: L.craniumH * 0.44,
        snoutDrop: 0.012 * S
    };
    const headMesh = markNamedPart(makeMesh('toucan_head', makeCreatureHeadLoft(headSpec), matBody));
    headOffset.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headOffset, {
        skin: matBody, primary: matBody, trim: matBeakTip
    }, {
        faceHost: headOffset,
        archetypeRole: 'avian_raptor',
        irisColor: glowHex,
        hasArticulatedJaw: true
    });

    // Cream Cheek Patches & Sky-Blue Orbital Eye Rings
    const rEyeRing = 0.032 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 102, 0.004 * S);
        const cheekGeo = makeCurvedPatch(0.085 * S, 0.072 * S, 0.008 * S, 4.5 / S, 2.2 / S, { oval: 0.92 });
        const cheek = makeMesh(`toucan_cheek_${side}`, cheekGeo, matBib);
        cheek.position.set(cheekPt[0], cheekPt[1] - 0.012 * S, cheekPt[2]);
        cheek.rotation.y = sgn * Math.PI * 0.48;
        headOffset.add(cheek);
        cheekGeo.dispose();

        const eyePt = evalCreatureHeadPoint(headSpec, 0.46, sgn * 74, 0.005 * S);
        const ringGeo = new THREE.TorusGeometry(rEyeRing, 0.0075 * S, 8, 16);
        const ring = makeMesh(`toucan_eye_ring_${side}`, ringGeo, matEyeRing);
        ring.position.set(eyePt[0], eyePt[1], eyePt[2]);
        ring.rotation.y = sgn * (Math.PI * 0.42);
        headOffset.add(ring);
        ringGeo.dispose();

        // Localized nocturnal orbital glint dot (<= 2% surface area)
        const glintGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        const glint = makeMesh(`toucan_eye_glint_${side}`, glintGeo, matGlow, false);
        glint.position.set(eyePt[0] + sgn * 0.004 * S, eyePt[1] + rEyeRing * 0.82, eyePt[2] + 0.008 * S);
        headOffset.add(glint);
        glintGeo.dispose();
    }

    // 3. Iconic Oversized Sculpted Toucan Beak (Upper Maxilla + Culmen Ridge + Black Tip + Articulated Lower Mandible)
    const beakStartZ = L.headLen * 0.38;
    const beakBaseY = 0.006 * S;
    const makeBeakSection = (halfW, topH, botH) => [
        [0, topH],
        [halfW * 0.58, topH * 0.78],
        [halfW, topH * 0.15],
        [halfW * 0.94, -botH],
        [0, -botH],
        [-halfW * 0.94, -botH],
        [-halfW, topH * 0.15],
        [-halfW * 0.58, topH * 0.78]
    ];

    const upperBeakPath = [
        [0, beakBaseY, beakStartZ - 0.025 * S],
        [0, beakBaseY + 0.012 * S, beakStartZ + L.beakLen * 0.30],
        [0, beakBaseY + 0.006 * S, beakStartZ + L.beakLen * 0.62],
        [0, beakBaseY - 0.018 * S, beakStartZ + L.beakLen * 0.84],
        [0, beakBaseY - 0.058 * S, beakStartZ + L.beakLen]
    ];
    const upperBeakStations = [
        { t: 0.0, profile: makeBeakSection(L.beakBaseW * 0.52, L.beakBaseH * 0.64, L.beakBaseH * 0.16) },
        { t: 0.30, profile: makeBeakSection(L.beakBaseW * 0.46, L.beakBaseH * 0.62, L.beakBaseH * 0.12) },
        { t: 0.62, profile: makeBeakSection(L.beakBaseW * 0.36, L.beakBaseH * 0.50, L.beakBaseH * 0.08) },
        { t: 0.84, profile: makeBeakSection(L.beakBaseW * 0.22, L.beakBaseH * 0.32, L.beakBaseH * 0.05) },
        { t: 1.0, profile: makeBeakSection(L.beakBaseW * 0.06, L.beakBaseH * 0.08, L.beakBaseH * 0.02) }
    ];
    const upperBeakGeo = makeLoftSurface(upperBeakPath, upperBeakStations, {
        tubularSeg: 14, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    headOffset.add(markNamedPart(makeMesh('toucan_beak_upper', upperBeakGeo, matBeak)));
    upperBeakGeo.dispose();

    // Signature Black Tip Patch on Upper Beak
    const tipPath = [
        [0, beakBaseY - 0.014 * S, beakStartZ + L.beakLen * 0.80],
        [0, beakBaseY - 0.036 * S, beakStartZ + L.beakLen * 0.92],
        [0, beakBaseY - 0.064 * S, beakStartZ + L.beakLen * 1.025]
    ];
    const tipStations = [
        { t: 0.0, profile: makeBeakSection(L.beakBaseW * 0.26, L.beakBaseH * 0.38, L.beakBaseH * 0.07) },
        { t: 0.55, profile: makeBeakSection(L.beakBaseW * 0.16, L.beakBaseH * 0.22, L.beakBaseH * 0.04) },
        { t: 1.0, profile: makeBeakSection(L.beakBaseW * 0.03, L.beakBaseH * 0.05, L.beakBaseH * 0.015) }
    ];
    const beakTipGeo = makeLoftSurface(tipPath, tipStations, {
        tubularSeg: 8, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    headOffset.add(makeMesh('toucan_beak_tip', beakTipGeo, matBeakTip));
    beakTipGeo.dispose();

    // Golden Dorsal Culmen Ridge along top of beak
    const culmenPts = [
        [0, beakBaseY + L.beakBaseH * 0.62, beakStartZ - 0.008 * S],
        [0, beakBaseY + L.beakBaseH * 0.66, beakStartZ + L.beakLen * 0.30],
        [0, beakBaseY + L.beakBaseH * 0.52, beakStartZ + L.beakLen * 0.62],
        [0, beakBaseY + L.beakBaseH * 0.16, beakStartZ + L.beakLen * 0.82]
    ];
    const culmenGeo = makeTaperedTube(culmenPts, [0.015 * S, 0.014 * S, 0.011 * S, 0.006 * S], 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    headOffset.add(makeMesh('toucan_beak_culmen', culmenGeo, matBeakRidge));
    culmenGeo.dispose();

    // Signature Black Basal Beak Band where beak meets head
    const basalPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        basalPts.push([
            Math.sin(a) * L.beakBaseW * 0.54,
            beakBaseY + Math.cos(a) * L.beakBaseH * 0.62 + 0.012 * S,
            beakStartZ - 0.008 * S
        ]);
    }
    const basalGeo = makeTaperedTube(basalPts, 0.0095 * S, 14, 6, { closed: true });
    headOffset.add(makeMesh('toucan_beak_collar', basalGeo, matBeakTip));
    basalGeo.dispose();

    // Articulated Lower Mandible on jawPivot
    const jawPivot = face?.jawPivot || markNamedPart(mountPivotAtLocal('jaw_pivot', headOffset, [0, -0.024 * S, beakStartZ - 0.015 * S], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 28] }
    }));
    const lowerLen = L.beakLen * 0.86;
    const jawLocalStartZ = 0.010 * S;
    const makeLowerSection = (halfW, topH, botH) => [
        [0, topH],
        [halfW * 0.90, topH],
        [halfW, -botH * 0.20],
        [halfW * 0.52, -botH],
        [0, -botH * 1.05],
        [-halfW * 0.52, -botH],
        [-halfW, -botH * 0.20],
        [-halfW * 0.90, topH]
    ];
    const lowerPath = [
        [0, 0, jawLocalStartZ],
        [0, -0.004 * S, jawLocalStartZ + lowerLen * 0.42],
        [0, -0.016 * S, jawLocalStartZ + lowerLen * 0.78],
        [0, -0.036 * S, jawLocalStartZ + lowerLen]
    ];
    const lowerStations = [
        { t: 0.0, profile: makeLowerSection(L.beakBaseW * 0.46, 0.014 * S, L.beakBaseH * 0.36) },
        { t: 0.42, profile: makeLowerSection(L.beakBaseW * 0.36, 0.010 * S, L.beakBaseH * 0.28) },
        { t: 0.78, profile: makeLowerSection(L.beakBaseW * 0.22, 0.006 * S, L.beakBaseH * 0.16) },
        { t: 1.0, profile: makeLowerSection(L.beakBaseW * 0.05, 0.003 * S, L.beakBaseH * 0.04) }
    ];
    const lowerBeakGeo = makeLoftSurface(lowerPath, lowerStations, {
        tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    jawPivot.add(markNamedPart(makeMesh('toucan_beak_lower', lowerBeakGeo, matBeak)));
    lowerBeakGeo.dispose();

    // Optional Structural Knob: Tropical Plume Crest & Asymmetric Rump Tuft
    if (L.hasPlumeCrest) {
        const crestDefs = [
            { x: -0.012 * S, y: L.craniumH * 0.46, z: 0.015 * S, len: 0.115 * S, w: 0.028 * S, rx: -0.45, ry: -0.14, mat: matBody },
            { x: 0.006 * S, y: L.craniumH * 0.49, z: -0.005 * S, len: 0.135 * S, w: 0.032 * S, rx: -0.34, ry: 0.08, mat: matCollar },
            { x: 0.018 * S, y: L.craniumH * 0.44, z: -0.022 * S, len: 0.105 * S, w: 0.025 * S, rx: -0.25, ry: 0.22, mat: matBody }
        ];
        for (const [idx, cf] of crestDefs.entries()) {
            const fGeo = makeFeatherGeo(cf.len, cf.w, 0.006 * S, { droop: 0.022 * S, curveX: (idx - 1) * 0.012 * S, style: 'plume_phoenix' });
            const plume = makeMesh(`toucan_crest_plume_${idx + 1}`, fGeo, cf.mat);
            plume.position.set(cf.x, cf.y, cf.z);
            plume.rotation.set(cf.rx, Math.PI + cf.ry, (rand() - 0.5) * 0.08);
            headOffset.add(plume);
            fGeo.dispose();
        }
        for (const [idx, sgn] of [-1, 1].entries()) {
            const rGeo = makeFeatherGeo(0.11 * S, 0.034 * S, 0.005 * S, { droop: 0.014 * S, side: sgn > 0 ? 'l' : 'r', style: 'avian_organic' });
            const tuft = makeMesh(`toucan_rump_tuft_${idx + 1}`, rGeo, matVent);
            tuft.position.set(sgn * 0.026 * S, sRear.topY + 0.002 * S, -L.halfL * 0.74);
            tuft.rotation.set(-0.18, Math.PI + sgn * 0.24, 0);
            bodyOffset.add(tuft);
            rGeo.dispose();
        }
    }

    // 4. 3-Stage Z-Fold Feathered Avian Wings (parented onto bodyOffset so wings pitch with torso)
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * L.scapulaHalfW, L.chestRy * 0.24, L.halfL * 0.18],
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
            primary: matBody,
            covert: matCovert,
            tip: matWingTip,
            frame: matBody
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 7,
            chordScale: 1.06
        });
    }

    // 5. Skinned Tail Root + Fanned Avian Rectrix Feathers
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S,
        style: 'terrestrial',
        name: 'toucan_tail_root',
        length: L.tailRootLen,
        rMid: 0.042 * S,
        rTip: 0.026 * S,
        boneCount: 2,
        bonePrefix: 'tail',
        pivotName: 'tail_pivot'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_pitch_yaw', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-22, 22] } });
    }

    const tailFanAngles = [-0.28, -0.14, 0, 0.14, 0.28];
    for (const [idx, yaw] of tailFanAngles.entries()) {
        const isOuter = idx === 0 || idx === 4;
        const fLen = L.tailFeatherLen * (isOuter ? 0.90 : 1.0);
        const fGeo = makeFeatherGeo(fLen, 0.056 * S, 0.006 * S, { droop: 0.015 * S, style: 'avian_organic' });
        const rectrix = makeMesh(`toucan_tail_feather_${idx + 1}`, fGeo, idx === 2 ? matWingTip : matBody);
        rectrix.position.set(Math.sin(yaw) * 0.014 * S, (isOuter ? -0.004 : 0.002) * S, 0.020 * S);
        rectrix.rotation.set(0.06, Math.PI + yaw, 0);
        tailRes.tipBone.add(rectrix);
        fGeo.dispose();
    }

    // 6. Tucked Flight Legs & Zygodactyl Talons (with asymmetric brass ornithology band on left leg)
    const rThigh = 0.036 * S;
    const rClaw = 0.006 * S;
    const thighProfile = [[0, 0], [rThigh * 0.92, -0.012 * S], [rThigh, -0.045 * S], [rThigh * 0.56, -0.088 * S], [0, -0.092 * S]];
    const clawProfile = [[0, 0], [rClaw, 0.004 * S], [rClaw * 0.65, 0.016 * S], [0, 0.026 * S]];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, [sgn * L.chestRx * 0.44, -L.chestRy * 0.62, -L.halfL * 0.14], {
            role: 'tucked_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-15, 15] }
        }));
        const legOffset = makeBoneOffset(legPivot, `leg_${side}_offset`, [0.62, 0, sgn * 0.08], [0, 0, 0], { isPreview: false });

        const thighGeo = makeLatheProfile(thighProfile, 10);
        legOffset.add(makeMesh(`toucan_thigh_${side}`, thighGeo, matBody));
        thighGeo.dispose();

        const tarsusPts = [[0, -0.072 * S, 0], [0, -0.118 * S, 0.016 * S], [0, -0.148 * S, 0.030 * S]];
        const tarsusGeo = makeTaperedTube(tarsusPts, [0.013 * S, 0.011 * S, 0.010 * S], 8, 6);
        legOffset.add(makeMesh(`toucan_tarsus_${side}`, tarsusGeo, matFoot));
        tarsusGeo.dispose();

        // Asymmetric Hero Accent: Brass ornithologist research band on left leg
        if (side === 'l') {
            const bandGeo = new THREE.CylinderGeometry(0.0155 * S, 0.0155 * S, 0.018 * S, 10);
            const band = makeMesh('toucan_leg_band_l', bandGeo, matBrass);
            band.position.set(0, -0.116 * S, 0.016 * S);
            band.rotation.x = -0.32;
            legOffset.add(band);
            bandGeo.dispose();
        }

        // Zygodactyl toes (2 forward, 2 back) + curved claws
        const toeDefs = [
            { tag: 'f1', dx: -0.014 * S, dz: 0.044 * S },
            { tag: 'f2', dx: 0.014 * S, dz: 0.048 * S },
            { tag: 'b1', dx: -0.013 * S, dz: -0.036 * S },
            { tag: 'b2', dx: 0.013 * S, dz: -0.034 * S }
        ];
        for (const td of toeDefs) {
            const toePts = [
                [0, -0.144 * S, 0.028 * S],
                [td.dx * 0.55, -0.152 * S, 0.028 * S + td.dz * 0.55],
                [td.dx, -0.164 * S, 0.028 * S + td.dz]
            ];
            const toeGeo = makeTaperedTube(toePts, [0.0075 * S, 0.0062 * S, 0.0048 * S], 6, 5);
            legOffset.add(makeMesh(`toucan_toe_${side}_${td.tag}`, toeGeo, matFoot));
            toeGeo.dispose();

            const cGeo = makeLatheProfile(clawProfile, 6);
            const claw = makeMesh(`toucan_claw_${side}_${td.tag}`, cGeo, matClaw);
            claw.position.set(td.dx, -0.164 * S, 0.028 * S + td.dz);
            claw.rotation.x = td.dz > 0 ? Math.PI * 0.72 : -Math.PI * 0.72;
            legOffset.add(claw);
            cGeo.dispose();
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('head_top', headOffset, [0, L.craniumH * 0.52, L.headLen * 0.10], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.010 * S, L.beakLen * 0.88], [0, 0, 0], { accepts: ['vfx_breath', 'pickup'] });

    addAutoCollider(bodyPivot, { name: 'col_toucan_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_toucan_wing_${side}`,
            type: 'box',
            parentNode: wingChains[side].elbowPivot,
            center: [sgn * (L.radiusLen * 0.55), 0, -0.04 * S],
            halfExtents: [L.radiusLen * 0.65, 0.035 * S, 0.16 * S],
            rot: [0, sgn * -0.16, 0],
            layer: 'creature'
        });
    }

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
            foldedWidth: Number((L.chestRx * 2.4).toFixed(4))
        }
    });
}