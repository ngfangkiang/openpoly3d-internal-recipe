// Asset: proboscis_mouthpart | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Lepidoptera coiled siphoning proboscis mouthpart anatomical showcase with cutaway food canal & nectar specimen.

export const meta = {
    id: 'proboscis_mouthpart',
    name: 'Lepidoptera Proboscis Mouthpart',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'educational_specimen', 'orbital_icon'],
    sceneTags: ['science', 'biology', 'entomology', 'insect', 'proboscis', 'anatomy', 'specimen', 'lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'monarch_chitin', options: ['monarch_chitin', 'morpho_lab', 'amber_specimen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTurns: { type: 'number', group: 'proportion', default: 2.25, min: 1.5, max: 3.0, step: 0.25 },
        hasCutawayView: { type: 'boolean', group: 'structure', default: true },
        hasNectarDrop: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Monarch Lab Specimen',
            values: { colorway: 'monarch_chitin', accentColor: '', coilTurns: 2.25, hasCutawayView: true, hasNectarDrop: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Unfurled Study',
            values: { colorway: 'morpho_lab', accentColor: '', coilTurns: 1.5, hasCutawayView: false, hasNectarDrop: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Coiled Museum Model',
            values: { colorway: 'amber_specimen', accentColor: '', coilTurns: 3.0, hasCutawayView: true, hasNectarDrop: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Fluorescent Bio-Scan',
            values: { colorway: 'morpho_lab', accentColor: '#00E5FF', coilTurns: 2.5, hasCutawayView: true, hasNectarDrop: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dissection Cutaway Only',
            values: { colorway: 'monarch_chitin', accentColor: '#FF9E2C', coilTurns: 1.75, hasCutawayView: true, hasNectarDrop: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['compound_eye_ommatidia', 'butterfly_wing_scales', 'honeybee_pollen_basket', 'insect_tracheal_system'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['monarch_chitin', 'morpho_lab', 'amber_specimen'], 'monarch_chitin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTurns = clamp(options.coilTurns, 1.5, 3.0, 2.25);
    const hasCutawayView = options.hasCutawayView !== undefined ? Boolean(options.hasCutawayView) : true;
    const hasNectarDrop = options.hasNectarDrop !== undefined ? Boolean(options.hasNectarDrop) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTurns, hasCutawayView, hasNectarDrop, nightMode, scale: S });

    const PALETTES = {
        monarch_chitin: {
            chitin: '#4A3124', chitinDark: '#261A15', galea: '#9C582B',
            eye: '#243447', metal: '#B8C4D0', plinth: '#222730',
            plinthTrim: '#D4A24C', glow: '#FF9E2C', glass: '#8FD3F4'
        },
        morpho_lab: {
            chitin: '#2B5B8A', chitinDark: '#1A2D42', galea: '#3A7CA5',
            eye: '#182433', metal: '#C6D2DE', plinth: '#1E242E',
            plinthTrim: '#2F6FD6', glow: '#00E5FF', glass: '#9CE8FF'
        },
        amber_specimen: {
            chitin: '#7A4A22', chitinDark: '#3E2312', galea: '#B87634',
            eye: '#3B2818', metal: '#D4A24C', plinth: '#2A231E',
            plinthTrim: '#B8863B', glow: '#FFB84D', glass: '#FFE3B3'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.monarch_chitin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.14 * S,
        plinthD: 0.58 * S,
        stemZ: -0.14 * S,
        rStem: 0.044 * S,
        headY: 0.78 * S,
        headZ: -0.14 * S,
        headW: 0.34 * S,
        headH: 0.27 * S,
        headD: 0.24 * S,
        rEye: 0.092 * S,
        spiralCy: 0.44 * S,
        spiralCz: 0.14 * S,
        rSpiralStart: 0.25 * S,
        rSpiralEnd: 0.032 * S,
        rGaleaBase: 0.019 * S,
        rGaleaTip: 0.0055 * S,
        coilTurns,
        hasCutawayView,
        hasNectarDrop,
        labelY: 1.06 * S
    });

    const matChitin = makeMat('mat_proboscis_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.42, metalness: 0.08,
        microKind: 'scales', hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.28
    });
    const matChitinDark = makeMat('mat_proboscis_dark', 'organic_skin', {
        color: pal.chitinDark, roughness: 0.54, metalness: 0.06,
        microKind: 'hide_wrinkle'
    });
    const matGalea = makeMat('mat_proboscis_galea', 'wood_natural', {
        color: pal.galea, roughness: 0.46, metalness: 0.06,
        microKind: 'horn_bone', hdrClearcoat: 0.35
    });
    const matEye = makeMat('mat_proboscis_eye', 'secondary_trim', {
        color: pal.eye, roughness: 0.14, metalness: 0.32,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matMetal = makeMat('mat_proboscis_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_proboscis_trim', 'metal_hardware', {
        color: pal.plinthTrim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matPlinth = makeMat('mat_proboscis_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_proboscis_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_proboscis_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.monarch_chitin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_proboscis_chitin) matByName.mat_proboscis_chitin.color.set(p.chitin);
        if (matByName.mat_proboscis_dark) matByName.mat_proboscis_dark.color.set(p.chitinDark);
        if (matByName.mat_proboscis_galea) matByName.mat_proboscis_galea.color.set(p.galea);
        if (matByName.mat_proboscis_eye) matByName.mat_proboscis_eye.color.set(p.eye);
        if (matByName.mat_proboscis_metal) matByName.mat_proboscis_metal.color.set(p.metal);
        if (matByName.mat_proboscis_trim) matByName.mat_proboscis_trim.color.set(p.plinthTrim);
        if (matByName.mat_proboscis_plinth) matByName.mat_proboscis_plinth.color.set(p.plinth);
        if (matByName.mat_proboscis_glass) matByName.mat_proboscis_glass.color.set(p.glass);
        if (matByName.mat_proboscis_glow) {
            matByName.mat_proboscis_glow.color.set(g);
            setDayEmissive(matByName.mat_proboscis_glow, g, 0.32);
            setNightEmissive(matByName.mat_proboscis_glow, g, 1.45);
        }
    });

    // 1. Laboratory Specimen Plinth & Front/Rear Hardware
    const plinth = markNamedPart(makeMesh(
        'specimen_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopPlate = markNamedPart(makeMesh(
        'specimen_plinth_deck',
        makeRoundedBox(L.plinthW - 0.06 * S, 0.022 * S, L.plinthD - 0.06 * S, 0.014 * S, 2, roleProfile.smoothness),
        matTrim
    ));
    plinthTopPlate.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthTopPlate);

    const footGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.009 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'specimen_plaque_bezel',
        makeRoundedBox(0.38 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_proboscis_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let i = 0; i <= 40; i++) {
            const a = (i / 40) * Math.PI * 3.5;
            const r = 34 - (i / 40) * 28;
            const px = 64 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PROBOSCIS MOUTHPART', 124, h * 0.44, w - 148);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 19px monospace';
        ctx2d.fillText('LEPIDOPTERA · GALEA 25X', 124, h * 0.74, w - 148);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('specimen_plaque_face', plaqueHousing, matPlaqueDecal, [0.33 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPanel = makeMesh(
        'specimen_rear_service_bay',
        makeRecessedPanel(0.32 * S, 0.08 * S, 0.032 * S, 0.022 * S, 0.016 * S, 0.006 * S),
        matChitinDark
    );
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearPanel);

    const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const rearStud = makeMesh(`rear_bay_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matMetal);
        rearStud.position.set(sx * 0.19 * S, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(rearStud);
    }
    studGeo.dispose();

    // 2. Precision Specimen Mounting Column
    const stemLathe = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.032 * S],
        [0.068 * S, 0.060 * S],
        [L.rStem, 0.085 * S],
        [L.rStem * 0.88, 0.44 * S],
        [0.062 * S, 0.48 * S],
        [0.072 * S, 0.52 * S],
        [0, 0.52 * S]
    ], lodSeg(18, 12));
    const specimenStem = markNamedPart(makeMesh('specimen_mount_stem', stemLathe, matMetal));
    specimenStem.position.set(0, L.plinthH + 0.010 * S, L.stemZ);
    animGroup.add(specimenStem);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.074 * S, 0.014 * S], [0.074 * S, 0.030 * S], [0.068 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(16, 10));
    const stemCollarLow = makeMesh('stem_knurl_collar_low', collarGeo, matTrim);
    stemCollarLow.position.set(0, L.plinthH + 0.12 * S, L.stemZ);
    const stemCollarHigh = makeMesh('stem_knurl_collar_high', collarGeo, matTrim);
    stemCollarHigh.position.set(0, L.plinthH + 0.36 * S, L.stemZ);
    animGroup.add(stemCollarLow, stemCollarHigh);
    collarGeo.dispose();

    // 3. Insect Head Capsule Base, Compound Eyes, Antennae & Labial Palps
    const headCapsule = markNamedPart(makeMesh(
        'head_capsule_base',
        makeSmoothBlob(0.14 * S, { wSeg: lodSeg(18, 12), hSeg: lodSeg(14, 10), amp: 0.008 * S, freq: 3.2, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.86, seed: 17 }),
        matChitin
    ));
    headCapsule.position.set(0, L.headY, L.headZ);
    animGroup.add(headCapsule);

    const clypeusShield = markNamedPart(makeMesh(
        'head_clypeus_shield',
        makeCurvedPatch(0.18 * S, 0.17 * S, 0.028 * S, 0.045 * S, 0.030 * S, { segX: 10, segY: 10, oval: 0.85 }),
        matChitinDark
    ));
    clypeusShield.position.set(0, L.headY - 0.015 * S, L.headZ + 0.105 * S);
    animGroup.add(clypeusShield);

    const occipitalPlate = makeMesh(
        'head_occipital_plate',
        makeCurvedPatch(0.20 * S, 0.18 * S, 0.026 * S, 0.040 * S, 0.025 * S, { segX: 10, segY: 8, oval: 0.90 }),
        matChitinDark
    );
    occipitalPlate.rotation.y = Math.PI;
    occipitalPlate.position.set(0, L.headY + 0.01 * S, L.headZ - 0.105 * S);
    animGroup.add(occipitalPlate);

    const eyeGeo = makeSmoothBlob(L.rEye, { wSeg: lodSeg(16, 12), hSeg: lodSeg(12, 8), amp: 0.002 * S, freq: 5.0, scaleX: 0.82, scaleY: 1.08, scaleZ: 0.96, seed: 31 });
    const eyeRimGeo = new THREE.TorusGeometry(L.rEye * 0.86, 0.014 * S, 8, lodSeg(18, 12));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const eyeMesh = markNamedPart(makeMesh(`compound_eye_${tag}`, eyeGeo, matEye));
        eyeMesh.position.set(sx * 0.145 * S, L.headY + 0.022 * S, L.headZ + 0.025 * S);
        animGroup.add(eyeMesh);

        const eyeRim = makeMesh(`compound_eye_rim_${tag}`, eyeRimGeo, matChitinDark);
        eyeRim.position.set(sx * 0.125 * S, L.headY + 0.022 * S, L.headZ + 0.022 * S);
        eyeRim.rotation.y = sx * Math.PI * 0.5;
        animGroup.add(eyeRim);

        // Antenna scape & pedicel stubs on upper crown
        const antPts = [
            [sx * 0.055 * S, L.headY + 0.085 * S, L.headZ + 0.040 * S],
            [sx * 0.095 * S, L.headY + 0.155 * S, L.headZ + 0.075 * S],
            [sx * 0.145 * S, L.headY + 0.210 * S, L.headZ + 0.095 * S]
        ];
        const antMesh = makeMesh(`antenna_pedicel_${tag}`, makeTaperedTube(antPts, [0.020 * S, 0.013 * S, 0.007 * S], 10, 8), matChitinDark);
        animGroup.add(antMesh);

        // Paired segmented Labial Palps flanking the proboscis origin
        const palpPts = [
            [sx * 0.068 * S, L.headY - 0.075 * S, L.headZ + 0.055 * S],
            [sx * 0.082 * S, L.headY - 0.105 * S, L.headZ + 0.140 * S],
            [sx * 0.074 * S, L.headY - 0.055 * S, L.headZ + 0.215 * S],
            [sx * 0.062 * S, L.headY + 0.010 * S, L.headZ + 0.235 * S]
        ];
        const palpMesh = markNamedPart(makeMesh(
            `labial_palp_${tag}`,
            makeTaperedTube(palpPts, [0.028 * S, 0.032 * S, 0.024 * S, 0.012 * S], 14, 10),
            matChitin
        ));
        animGroup.add(palpMesh);

        for (let k = 0; k < 2; k++) {
            const pRef = palpPts[k + 1];
            const palpRing = makeMesh(`palp_segment_ring_${tag}_${k}`, new THREE.TorusGeometry(0.029 * S - k * 0.005 * S, 0.0055 * S, 6, 12), matChitinDark);
            palpRing.position.set(pRef[0], pRef[1], pRef[2]);
            palpRing.rotation.x = 0.55 - k * 0.4;
            animGroup.add(palpRing);
        }
    }
    eyeGeo.dispose();
    eyeRimGeo.dispose();

    // Cibarial Basal Collar where the two galeae emerge
    const cibariumCollar = markNamedPart(makeMesh(
        'cibarium_basal_collar',
        makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.058 * S, 0.022 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]
        ], lodSeg(16, 10)),
        matChitinDark
    ));
    cibariumCollar.position.set(0, L.headY - 0.11 * S, L.headZ + 0.095 * S);
    cibariumCollar.rotation.x = Math.PI * 0.62;
    animGroup.add(cibariumCollar);

    // 4. Coiled Siphoning Proboscis (Paired Maxillary Galeae + Annuli Ribs)
    const spiralSamples = lodSeg(56, 36);
    const thetaStart = 2.15;
    const thetaSpan = L.coilTurns * Math.PI * 2;
    const evalSpiral = (u) => {
        const theta = thetaStart - u * thetaSpan;
        const r = L.rSpiralStart + (L.rSpiralEnd - L.rSpiralStart) * Math.pow(u, 0.92);
        const y = L.spiralCy + Math.sin(theta) * r;
        const z = L.spiralCz + Math.cos(theta) * r;
        const rTube = L.rGaleaBase + (L.rGaleaTip - L.rGaleaBase) * Math.pow(u, 0.85);
        const dy = -Math.cos(theta) * r;
        const dz = Math.sin(theta) * r;
        const len = Math.hypot(dy, dz) || 1;
        return { y, z, rTube, ty: dy / len, tz: dz / len, theta };
    };

    const galeaPtsL = [];
    const galeaPtsR = [];
    const galeaRadii = [];
    const canalPts = [];
    const canalRadii = [];

    for (let i = 0; i <= spiralSamples; i++) {
        const u = i / spiralSamples;
        const st = evalSpiral(u);
        const sepX = st.rTube * 0.46;
        galeaPtsL.push([sepX, st.y, st.z]);
        galeaPtsR.push([-sepX, st.y, st.z]);
        galeaRadii.push(st.rTube * 0.78);
        if (u <= 0.42) {
            canalPts.push([0, st.y, st.z]);
            canalRadii.push(st.rTube * 0.44);
        }
    }

    const galeaL = markNamedPart(makeMesh(
        'proboscis_galea_l',
        makeTaperedTube(galeaPtsL, galeaRadii, spiralSamples, lodSeg(10, 8)),
        matGalea
    ));
    const galeaR = markNamedPart(makeMesh(
        'proboscis_galea_r',
        makeTaperedTube(galeaPtsR, galeaRadii, spiralSamples, lodSeg(10, 8)),
        matGalea
    ));
    animGroup.add(galeaL, galeaR);

    // Chitinous Annuli Rib Rings along the spiral
    const ringCount = 12;
    for (let i = 0; i < ringCount; i++) {
        const u = 0.04 + (i / (ringCount - 1)) * 0.84;
        const st = evalSpiral(u);
        const rAnnulus = st.rTube * 1.18;
        const ringGeo = new THREE.TorusGeometry(rAnnulus, Math.max(0.0025 * S, st.rTube * 0.20), 6, 12);
        const annulus = makeMesh(`proboscis_annulus_${i}`, ringGeo, matChitinDark);
        annulus.position.set(0, st.y, st.z);
        annulus.rotation.x = Math.atan2(st.ty, st.tz);
        animGroup.add(annulus);
        ringGeo.dispose();
    }

    // 5. Cutaway Food Canal, Sensilla Bristles & Anatomical Callout Pins (Structure Knob)
    if (L.hasCutawayView) {
        const canalLumen = markNamedPart(makeMesh(
            'food_canal_lumen',
            makeTaperedTube(canalPts, canalRadii, lodSeg(24, 16), 8),
            matGlow,
            false
        ));
        animGroup.add(canalLumen);

        const sleeveRadii = canalRadii.map((rv) => rv * 2.55);
        const cutawaySleeve = markNamedPart(makeMesh(
            'cutaway_glass_sleeve',
            makeTaperedTube(canalPts.slice(3, Math.max(8, canalPts.length - 2)), sleeveRadii.slice(3, Math.max(8, sleeveRadii.length - 2)), lodSeg(18, 12), 10, { openEnded: true }),
            matGlass,
            false
        ));
        animGroup.add(cutawaySleeve);

        // Chemo-sensory sensilla micro-bristles near the distal spiral tip
        for (let b = 0; b < 6; b++) {
            const u = 0.72 + b * 0.048;
            const st = evalSpiral(u);
            const side = b % 2 === 0 ? 1 : -1;
            const pA = [side * st.rTube * 0.4, st.y, st.z];
            const pB = [side * (st.rTube + 0.022 * S), st.y + st.tz * 0.018 * S, st.z - st.ty * 0.018 * S];
            makeStrutBetween(`sensilla_bristle_${b}`, pA, pB, [0.0028 * S, 0.0012 * S], matTrim, { embed: 0.004 * S, radialSeg: 6, parent: animGroup });
        }

        // 3 Brass Anatomical Callout Pins
        const pinSpecs = [
            { id: 'galea', a: [0.012 * S, evalSpiral(0.14).y, evalSpiral(0.14).z], b: [0.16 * S, evalSpiral(0.14).y + 0.06 * S, evalSpiral(0.14).z + 0.04 * S] },
            { id: 'palp', a: [-0.075 * S, L.headY - 0.055 * S, L.headZ + 0.21 * S], b: [-0.21 * S, L.headY - 0.02 * S, L.headZ + 0.26 * S] },
            { id: 'canal', a: [0.01 * S, evalSpiral(0.32).y, evalSpiral(0.32).z], b: [0.18 * S, evalSpiral(0.32).y - 0.04 * S, evalSpiral(0.32).z + 0.05 * S] }
        ];
        const pinCapGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
        for (const pin of pinSpecs) {
            makeStrutBetween(`callout_pin_${pin.id}`, pin.a, pin.b, [0.0038 * S, 0.0038 * S], matTrim, { embed: 0.006 * S, radialSeg: 6, parent: animGroup });
            const pinCap = makeMesh(`callout_node_${pin.id}`, pinCapGeo, matGlow, false);
            pinCap.position.set(pin.b[0], pin.b[1], pin.b[2]);
            animGroup.add(pinCap);
        }
        pinCapGeo.dispose();
    }

    // 6. Nectar Droplet & Botanical Calyx Cup (Structure Knob) + Core Energy Pivot
    const tipPt = evalSpiral(1.0);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, tipPt.y, tipPt.z], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.75 }
    }));

    if (L.hasNectarDrop) {
        const dropLathe = makeLatheProfile([
            [0, -0.026 * S],
            [0.020 * S, -0.018 * S],
            [0.024 * S, -0.004 * S],
            [0.016 * S, 0.014 * S],
            [0.005 * S, 0.028 * S],
            [0, 0.034 * S]
        ], lodSeg(14, 10));
        const nectarDrop = markNamedPart(makeMesh('nectar_droplet_core', dropLathe, matGlow, false));
        nectarDrop.userData.allowFloat = true;
        corePivot.add(nectarDrop);

        // Botanical Nectary Calyx Cup mounted via solid brass side-arm to the plinth
        const cupPos = [0.20 * S, L.plinthH + 0.14 * S, 0.14 * S];
        makeStrutBetween('nectary_arm_strut', [0.16 * S, L.plinthH + 0.01 * S, 0.08 * S], [cupPos[0], cupPos[1] - 0.02 * S, cupPos[2]], [0.010 * S, 0.008 * S], matTrim, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
        const cupLathe = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.042 * S, 0.024 * S], [0.068 * S, 0.064 * S],
            [0.060 * S, 0.068 * S], [0.036 * S, 0.032 * S], [0, 0.026 * S]
        ], lodSeg(16, 12));
        const nectaryCup = markNamedPart(makeMesh('botanical_nectary_cup', cupLathe, matChitin));
        nectaryCup.position.set(cupPos[0], cupPos[1] - 0.024 * S, cupPos[2]);
        animGroup.add(nectaryCup);

        const nectarPool = makeMesh('nectary_liquid_pool', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.040 * S, 0.008 * S], [0, 0.008 * S]], 12), matGlow, false);
        nectarPool.position.set(cupPos[0], cupPos[1] + 0.008 * S, cupPos[2]);
        animGroup.add(nectarPool);
    } else {
        const reticleMesh = makeMesh('spiral_axis_reticle', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
        reticleMesh.userData.allowFloat = true;
        corePivot.add(reticleMesh);
    }

    // 7. Orbiting Laboratory Scale Calibration Ring
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.plinthH + 0.045 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rOrbit = 0.42 * S;
    const orbitGeo = new THREE.TorusGeometry(rOrbit, 0.0085 * S, 8, lodSeg(32, 20));
    const orbitRing = makeMesh('lab_calibration_ring', orbitGeo, matMetal, false);
    orbitRing.rotation.x = Math.PI * 0.5;
    orbitRing.userData.allowFloat = true;
    ringPivot.add(orbitRing);
    orbitGeo.dispose();

    const tickGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.038 * S, 0.003 * S, 1, 2.2);
    for (let t = 0; t < 4; t++) {
        const ang = (t * Math.PI) * 0.5;
        const tick = makeMesh(`calibration_ring_tick_${t}`, tickGeo, matTrim, false);
        tick.position.set(Math.sin(ang) * rOrbit, 0, Math.cos(ang) * rOrbit);
        tick.rotation.y = ang;
        tick.userData.allowFloat = true;
        ringPivot.add(tick);
    }
    tickGeo.dispose();

    // 8. Standard Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_proboscis_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(plinth, { name: 'col_proboscis_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}