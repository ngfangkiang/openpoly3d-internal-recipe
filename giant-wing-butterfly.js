// Asset: giant_wing_butterfly | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02c_aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: Giant 2-pair articulated iridescent wings, swallowtail/ribbon/rounded styles, coiled proboscis, tucked hexapod legs & bioluminescent ocelli

export const meta = {
    id: 'giant_wing_butterfly',
    name: 'Giant Wing Butterfly',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'wing_flap', 'bioluminescent_ocelli'],
    sceneTags: ['insect', 'butterfly', 'flyer', 'giant_wings', 'fantasy_nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'morpho_azure', options: ['morpho_azure', 'monarch_amber', 'luna_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.85, step: 0.10 },
        wingDihedral: { type: 'number', group: 'proportion', default: 18, min: 8, max: 32, step: 4 },
        wingTailStyle: { type: 'select', group: 'structure', default: 'swallowtail', options: ['swallowtail', 'rounded', 'ribbon_long'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Morpho Swallowtail', values: { colorway: 'morpho_azure', accentColor: '', wingSpan: 1.50, wingDihedral: 18, wingTailStyle: 'swallowtail', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Monarch Meadow', values: { colorway: 'monarch_amber', accentColor: '', wingSpan: 1.20, wingDihedral: 24, wingTailStyle: 'rounded', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Luna Empress', values: { colorway: 'luna_emerald', accentColor: '', wingSpan: 1.85, wingDihedral: 14, wingTailStyle: 'ribbon_long', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Flutter', values: { colorway: 'morpho_azure', accentColor: '#00E5FF', wingSpan: 1.55, wingDihedral: 20, wingTailStyle: 'swallowtail', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Ribbontail', values: { colorway: 'monarch_amber', accentColor: '#FF9E2C', wingSpan: 1.65, wingDihedral: 12, wingTailStyle: 'ribbon_long', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_flower_beetle', 'glowing_nectar_blossom', 'forest_dragonfly_scout', 'amber_dewdrop_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureTail, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeRoundedBox, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['morpho_azure', 'monarch_amber', 'luna_emerald'], 'morpho_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.20, 1.85, 1.50);
    const wingDihedral = clamp(options.wingDihedral, 8, 32, 18);
    const wingTailStyle = pick(options.wingTailStyle, ['swallowtail', 'rounded', 'ribbon_long'], 'swallowtail');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingDihedral, wingTailStyle, nightMode, scale: S });

    const PALETTES = {
        morpho_azure: {
            thorax: '#232738', abdomen: '#31374F', rim: '#1B1F2E',
            wingMain: '#2889E8', wingSub: '#56C8FF', gold: '#D4A24C',
            spot: '#FFF6E5', glow: '#00E5FF'
        },
        monarch_amber: {
            thorax: '#2B2220', abdomen: '#3D2F2B', rim: '#1F1918',
            wingMain: '#E87324', wingSub: '#FFB43B', gold: '#E0B25A',
            spot: '#FFF6E5', glow: '#FF9E2C'
        },
        luna_emerald: {
            thorax: '#2A332D', abdomen: '#3E4C42', rim: '#202B24',
            wingMain: '#47B878', wingSub: '#9EE896', gold: '#D8B458',
            spot: '#FFF9E8', glow: '#6BFFB8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.morpho_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = wingSpan * 0.5 * S;
    const dihedralRad = wingDihedral * Math.PI / 180;

    const L = strictLayout({
        S,
        wingSpan: wingSpan * S,
        halfSpan,
        dihedralRad,
        thoraxLen: 0.34 * S,
        thoraxHalfL: 0.17 * S,
        thoraxRx: 0.088 * S,
        thoraxRy: 0.095 * S,
        abdomenLen: 0.44 * S,
        headLen: 0.17 * S,
        foreWingLen: halfSpan,
        foreWingChord: 0.46 * S,
        hindWingLen: halfSpan * 0.72,
        hindWingChord: 0.42 * S,
        wingThick: 0.016 * S,
        rEye: 0.044 * S
    });

    const matThorax = makeMat('mat_bf_thorax', 'organic_skin', {
        color: pal.thorax, roughness: 0.76, metalness: 0.04, microKind: 'cloth'
    });
    const matAbdomen = makeMat('mat_bf_abdomen', 'organic_skin', {
        color: pal.abdomen, roughness: 0.66, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matWingRim = makeMat('mat_bf_wing_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.78, metalness: 0.04, microKind: 'cloth'
    });
    const matWingMain = makeMat('mat_bf_wing_main', 'primary_surface', {
        color: pal.wingMain, roughness: 0.34, metalness: 0.26, hdrMetalness: 0.55,
        clearcoat: 0.32, clearcoatRoughness: 0.22, microKind: 'scales'
    });
    const matGold = makeMat('mat_bf_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_bf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matForeDecal = makeCanvasDecal('mat_bf_fore_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(w * 0.42, h * 0.52, w * 0.06, w * 0.5, h * 0.5, w * 0.48);
        grad.addColorStop(0, pal.wingSub);
        grad.addColorStop(0.68, pal.wingMain);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(w * 0.48, h * 0.52, w * 0.40, h * 0.34, -0.18, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.rim;
        ctx.lineWidth = 8;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(w * 0.12, h * 0.55);
            ctx.quadraticCurveTo(w * 0.48, h * (0.28 + i * 0.16), w * 0.86, h * (0.18 + i * 0.20));
            ctx.stroke();
        }

        ctx.fillStyle = pal.rim;
        ctx.beginPath();
        ctx.arc(w * 0.70, h * 0.34, w * 0.10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.arc(w * 0.70, h * 0.34, w * 0.068, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.spot;
        ctx.beginPath();
        ctx.arc(w * 0.68, h * 0.32, w * 0.025, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.spot;
        for (let i = 0; i < 5; i++) {
            const dy = 0.22 + i * 0.14;
            ctx.beginPath();
            ctx.ellipse(w * 0.87, h * dy, w * 0.032, h * 0.022, 0.2, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 512, roughness: 0.36, metalness: 0.18, transparent: true, alphaTest: 0.12 });

    const matHindDecal = makeCanvasDecal('mat_bf_hind_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(w * 0.46, h * 0.45, w * 0.05, w * 0.5, h * 0.5, w * 0.44);
        grad.addColorStop(0, pal.wingSub);
        grad.addColorStop(0.7, pal.wingMain);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(w * 0.48, h * 0.48, w * 0.38, h * 0.36, 0.12, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.rim;
        ctx.beginPath();
        ctx.arc(w * 0.58, h * 0.62, w * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.gold;
        ctx.beginPath();
        ctx.arc(w * 0.58, h * 0.62, w * 0.082, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.spot;
        ctx.beginPath();
        ctx.arc(w * 0.56, h * 0.60, w * 0.03, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.spot;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.arc(w * (0.28 + i * 0.16), h * 0.82, w * 0.026, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 512, roughness: 0.38, metalness: 0.18, transparent: true, alphaTest: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.morpho_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bf_thorax) matByName.mat_bf_thorax.color.set(p.thorax);
        if (matByName.mat_bf_abdomen) matByName.mat_bf_abdomen.color.set(p.abdomen);
        if (matByName.mat_bf_wing_rim) matByName.mat_bf_wing_rim.color.set(p.rim);
        if (matByName.mat_bf_wing_main) matByName.mat_bf_wing_main.color.set(p.wingMain);
        if (matByName.mat_bf_gold) matByName.mat_bf_gold.color.set(p.gold);
        if (matByName.mat_bf_glow) {
            matByName.mat_bf_glow.color.set(g);
            setDayEmissive(matByName.mat_bf_glow, g, 0.42);
            setNightEmissive(matByName.mat_bf_glow, g, 1.65);
        }
    });

    // 1. Root Body Pivot & Sculpted Velvet Thorax
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.88, 0.76, 0.018 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.10
    });
    const thoraxMesh = markNamedPart(makeMesh('butterfly_thorax', torsoSpec.makeTorsoGeo(), matThorax));
    bodyPivot.add(thoraxMesh);

    const collarGeo = makeLatheProfile([
        [0, -0.022 * S], [L.thoraxRx * 0.94, -0.020 * S],
        [L.thoraxRx * 1.12, 0], [L.thoraxRx * 0.88, 0.024 * S], [0, 0.026 * S]
    ], 14);
    const collarMesh = makeMesh('butterfly_pronotum_collar', collarGeo, matGold);
    collarMesh.rotation.x = Math.PI * 0.5;
    collarMesh.position.set(0, 0.014 * S, L.thoraxHalfL * 0.66);
    bodyPivot.add(collarMesh);
    collarGeo.dispose();

    const crestGeo = makeRoundedBox(0.056 * S, 0.028 * S, 0.14 * S, 0.012 * S, 2, 2.3);
    const crestMesh = makeMesh('butterfly_dorsal_scutellum', crestGeo, matGold);
    crestMesh.position.set(0, L.thoraxRy * 0.92, -0.02 * S);
    bodyPivot.add(crestMesh);
    crestGeo.dispose();

    const dorsalGem = makeMesh('butterfly_dorsal_gem', makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), matGlow, false);
    dorsalGem.scale.set(0.9, 0.65, 1.35);
    dorsalGem.position.set(0, L.thoraxRy * 1.08, -0.01 * S);
    bodyPivot.add(dorsalGem);

    // Hero Asymmetry: Left-flank golden pollen charm pouch tucked beside thorax
    const charmStrapGeo = makeTaperedTube([
        [0.02 * S, L.thoraxRy * 0.76, -0.06 * S],
        [L.thoraxRx * 0.96, 0.02 * S, -0.07 * S],
        [L.thoraxRx * 0.72, -L.thoraxRy * 0.56, -0.05 * S]
    ], [0.008 * S, 0.010 * S, 0.008 * S], 10, 6, { profile: 'strap' });
    bodyPivot.add(makeMesh('butterfly_pollen_strap', charmStrapGeo, matGold));
    charmStrapGeo.dispose();

    const pouchGeo = makeLatheProfile([
        [0, -0.032 * S], [0.026 * S, -0.026 * S], [0.034 * S, 0],
        [0.024 * S, 0.026 * S], [0.014 * S, 0.036 * S], [0, 0.038 * S]
    ], 12);
    const pouchMesh = makeMesh('butterfly_pollen_satchel', pouchGeo, matGold);
    pouchMesh.position.set(L.thoraxRx * 1.02, -0.02 * S, -0.07 * S);
    pouchMesh.rotation.z = -0.25;
    bodyPivot.add(pouchMesh);
    pouchGeo.dispose();

    // 2. Segmented Skinned Abdomen (tail_pivot -> tail_1..3_bone)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matAbdomen, {
        scale: S, style: 'terrestrial', name: 'butterfly_abdomen',
        zAttach: -L.thoraxHalfL * 0.74, length: L.abdomenLen, droopY: -0.055 * S,
        rBase: L.thoraxRx * 0.68, rMid: L.thoraxRx * 0.76, rTip: L.thoraxRx * 0.22,
        boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'abdomen_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-18, 18], y: [-20, 20] } });
        const bandR = L.thoraxRx * (0.76 - i * 0.14);
        const bandGeo = makeLatheProfile([
            [0, -0.012 * S], [bandR, -0.010 * S], [bandR * 1.08, 0], [bandR, 0.010 * S], [0, 0.012 * S]
        ], 12);
        const bandMesh = makeMesh(`butterfly_abdomen_band_${i + 1}`, bandGeo, matGold);
        bandMesh.rotation.x = Math.PI * 0.5;
        bandMesh.position.set(0, 0, -0.04 * S);
        b.add(bandMesh);
        bandGeo.dispose();
    }

    // 3. Arthropod Head, Compound Eyes, Coiled Proboscis & Articulated Antennae
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.025 * S, L.thoraxHalfL - 0.025 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'arthropod_insect', headLen: L.headLen,
        craniumW: 0.165 * S, craniumH: 0.145 * S,
        snoutW: 0.105 * S, snoutH: 0.088 * S, snoutDrop: 0.018 * S
    };
    const headMesh = markNamedPart(makeMesh('butterfly_head', makeCreatureHeadLoft(headSpec), matThorax));
    headPivot.add(headMesh);
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matThorax, trim: matGold
    }, { archetypeRole: 'arthropod_insect', irisColor: glowHex, eyeRadius: L.rEye, hasArticulatedJaw: false });

    const proboscisPts = [];
    for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const ang = t * Math.PI * 2.55;
        const rad = (0.046 * (1 - t * 0.68)) * S;
        proboscisPts.push([
            0,
            -0.048 * S - (1 - Math.cos(ang)) * rad * 0.85,
            L.headLen * 0.56 + Math.sin(ang) * rad + t * 0.018 * S
        ]);
    }
    const proboscisGeo = makeTaperedTube(proboscisPts, [0.011 * S, 0.008 * S, 0.005 * S], 18, 6);
    headPivot.add(makeMesh('butterfly_proboscis', proboscisGeo, matGold));
    proboscisGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.032 * S, 0.052 * S, L.headLen * 0.36], {
            role: 'antenna_sway', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-20, 20], y: [-20, 20], z: [-25, 25] }
        }));
        const antPts = [
            [0, -0.014 * S, -0.01 * S],
            [sgn * 0.055 * S, 0.095 * S, 0.095 * S],
            [sgn * 0.125 * S, 0.165 * S, 0.185 * S],
            [sgn * 0.175 * S, 0.195 * S, 0.255 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.008 * S, 0.006 * S, 0.005 * S, 0.007 * S], 14, 6);
        antPivot.add(makeMesh(`butterfly_antenna_shaft_${side}`, antGeo, matThorax));
        antGeo.dispose();

        const clubGeo = makeLatheProfile([
            [0, -0.024 * S], [0.012 * S, -0.012 * S], [0.018 * S, 0.006 * S], [0.010 * S, 0.024 * S], [0, 0.030 * S]
        ], 10);
        const clubMesh = makeMesh(`butterfly_antenna_club_${side}`, clubGeo, matGold);
        clubMesh.position.set(sgn * 0.182 * S, 0.200 * S, 0.264 * S);
        clubMesh.rotation.set(0.92, sgn * 0.45, -sgn * 0.28);
        antPivot.add(clubMesh);
        clubGeo.dispose();
    }

    // 4. Articulated Tucked Hexapod Legs (leg_l1..3_pivot / leg_r1..3_pivot)
    const legZOffsets = [0.075 * S, 0.005 * S, -0.068 * S];
    for (let idx = 0; idx < 3; idx++) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const zLeg = legZOffsets[idx];
            const legPivot = mountPivotAtLocal(`leg_${side}${idx + 1}_pivot`, bodyPivot, [sgn * L.thoraxRx * 0.54, -L.thoraxRy * 0.72, zLeg], {
                role: 'tucked_leg', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-25, 25] }
            });
            const legOff = makeOffsetGroup(legPivot, `leg_${side}${idx + 1}_offset`, { rot: [0.18 + idx * 0.14, 0, sgn * 0.16] });
            const legPts = [
                [-sgn * 0.012 * S, 0.018 * S, 0],
                [sgn * 0.042 * S, -0.048 * S, 0.022 * S - idx * 0.015 * S],
                [sgn * 0.024 * S, -0.105 * S, -0.025 * S - idx * 0.018 * S],
                [sgn * 0.008 * S, -0.135 * S, -0.055 * S - idx * 0.022 * S]
            ];
            const legGeo = makeTaperedTube(legPts, [0.011 * S, 0.008 * S, 0.006 * S, 0.004 * S], 10, 6);
            legOff.add(makeMesh(`butterfly_leg_${side}${idx + 1}`, legGeo, matThorax));
            legGeo.dispose();
        }
    }

    // 5. Giant Layered Butterfly Forewings & Hindwings (+X = Left, -X = Right)
    const foreOuterPts = (sgn) => [
        [0, 0.045 * S],
        [sgn * L.foreWingLen * 0.24, L.foreWingChord * 0.42],
        [sgn * L.foreWingLen * 0.58, L.foreWingChord * 0.62],
        [sgn * L.foreWingLen * 0.92, L.foreWingChord * 0.58],
        [sgn * L.foreWingLen * 1.00, L.foreWingChord * 0.34],
        [sgn * L.foreWingLen * 0.90, L.foreWingChord * 0.06],
        [sgn * L.foreWingLen * 0.76, -L.foreWingChord * 0.18],
        [sgn * L.foreWingLen * 0.54, -L.foreWingChord * 0.34],
        [sgn * L.foreWingLen * 0.26, -L.foreWingChord * 0.32],
        [0, -0.055 * S]
    ];

    const foreInnerPts = (sgn) => [
        [sgn * 0.03 * S, 0.025 * S],
        [sgn * L.foreWingLen * 0.25, L.foreWingChord * 0.30],
        [sgn * L.foreWingLen * 0.55, L.foreWingChord * 0.47],
        [sgn * L.foreWingLen * 0.80, L.foreWingChord * 0.42],
        [sgn * L.foreWingLen * 0.84, L.foreWingChord * 0.22],
        [sgn * L.foreWingLen * 0.72, -L.foreWingChord * 0.02],
        [sgn * L.foreWingLen * 0.50, -L.foreWingChord * 0.20],
        [sgn * L.foreWingLen * 0.24, -L.foreWingChord * 0.20],
        [sgn * 0.03 * S, -0.035 * S]
    ];

    const hindOuterPts = (sgn) => [
        [0, 0.035 * S],
        [sgn * L.hindWingLen * 0.42, 0.055 * S],
        [sgn * L.hindWingLen * 0.86, -0.025 * S],
        [sgn * L.hindWingLen * 1.00, -L.hindWingChord * 0.34],
        [sgn * L.hindWingLen * 0.86, -L.hindWingChord * 0.72],
        [sgn * L.hindWingLen * 0.56, -L.hindWingChord * 0.96],
        [sgn * L.hindWingLen * 0.24, -L.hindWingChord * 0.92],
        [sgn * L.hindWingLen * 0.06, -L.hindWingChord * 0.58],
        [0, -0.06 * S]
    ];

    const hindInnerPts = (sgn) => [
        [sgn * 0.025 * S, 0.015 * S],
        [sgn * L.hindWingLen * 0.38, 0.012 * S],
        [sgn * L.hindWingLen * 0.74, -0.075 * S],
        [sgn * L.hindWingLen * 0.82, -L.hindWingChord * 0.36],
        [sgn * L.hindWingLen * 0.68, -L.hindWingChord * 0.66],
        [sgn * L.hindWingLen * 0.44, -L.hindWingChord * 0.78],
        [sgn * L.hindWingLen * 0.18, -L.hindWingChord * 0.72],
        [sgn * 0.025 * S, -0.05 * S]
    ];

    const wingOffsets = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // Forewing Pivot (+X = Left, -X = Right)
        const forePivot = markNamedPart(makeBonePivot(`wing_${side}_pivot`, bodyPivot, [sgn * L.thoraxRx * 0.76, L.thoraxRy * 0.48, 0.035 * S], {
            role: 'wing_fore_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: sgn > 0 ? [-45, 58] : [-58, 45] }
        }));
        const foreOff = makeOffsetGroup(forePivot, `wing_${side}_offset`, { rot: [0.06, -sgn * 0.06, sgn * L.dihedralRad] });
        wingOffsets[side] = foreOff;

        const rootKnuckleGeo = makeRoundedBox(0.058 * S, 0.036 * S, 0.095 * S, 0.014 * S, 2, 2.3);
        const rootKnuckle = makeMesh(`wing_fore_knuckle_${side}`, rootKnuckleGeo, matGold);
        rootKnuckle.position.set(-sgn * 0.010 * S, 0, 0);
        foreOff.add(rootKnuckle);
        rootKnuckleGeo.dispose();

        const forePts = foreOuterPts(sgn);
        if (sgn < 0) forePts.reverse();
        const foreBorderGeo = makeBeveledExtrude(forePts, L.wingThick, 0.005 * S, {
            axis: 'z', cornerRadius: 0.032 * S, cornerSegments: 3, bevelSegments: 2
        });
        const foreBorderMesh = markNamedPart(makeMesh(`wing_fore_border_${side}`, foreBorderGeo, matWingRim));
        foreBorderMesh.rotation.x = Math.PI * 0.5;
        foreOff.add(foreBorderMesh);
        foreBorderGeo.dispose();

        const foreInPts = foreInnerPts(sgn);
        if (sgn < 0) foreInPts.reverse();
        const foreInnerGeo = makeBeveledExtrude(foreInPts, L.wingThick + 0.009 * S, 0.004 * S, {
            axis: 'z', cornerRadius: 0.026 * S, cornerSegments: 3, bevelSegments: 2
        });
        const foreInnerMesh = markNamedPart(makeMesh(`wing_fore_panel_${side}`, foreInnerGeo, matWingMain));
        foreInnerMesh.rotation.x = Math.PI * 0.5;
        foreOff.add(foreInnerMesh);
        foreInnerGeo.dispose();

        // Mount iridescent scale pattern decals on top (-z local before +90° X rot) & underside (+z local)
        mountSurfaceDecal(`wing_fore_decal_top_${side}`, foreInnerMesh, matForeDecal, [L.foreWingLen * 0.72, L.foreWingChord * 0.68], {
            face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: false, parent: foreInnerMesh
        });
        mountSurfaceDecal(`wing_fore_decal_bot_${side}`, foreInnerMesh, matForeDecal, [L.foreWingLen * 0.72, L.foreWingChord * 0.68], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: false, parent: foreInnerMesh
        });

        // Sculpted golden forewing veins (leading costa + 2 radial ribs)
        const foreVeins = [
            [[0, 0.008 * S, 0.032 * S], [sgn * L.foreWingLen * 0.45, 0.015 * S, L.foreWingChord * 0.44], [sgn * L.foreWingLen * 0.90, 0.010 * S, L.foreWingChord * 0.50]],
            [[0, 0.008 * S, 0.010 * S], [sgn * L.foreWingLen * 0.42, 0.014 * S, L.foreWingChord * 0.14], [sgn * L.foreWingLen * 0.84, 0.010 * S, L.foreWingChord * 0.16]],
            [[0, 0.008 * S, -0.018 * S], [sgn * L.foreWingLen * 0.36, 0.013 * S, -L.foreWingChord * 0.12], [sgn * L.foreWingLen * 0.68, 0.009 * S, -L.foreWingChord * 0.18]]
        ];
        for (let v = 0; v < foreVeins.length; v++) {
            const vGeo = makeTaperedTube(foreVeins[v], [0.012 * S, 0.008 * S, 0.004 * S], 10, 6);
            foreOff.add(makeMesh(`wing_fore_vein_${side}_${v + 1}`, vGeo, matGold));
            vGeo.dispose();
        }

        // Glowing apical ocelli gem
        const foreGem = makeMesh(`wing_fore_ocellus_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), matGlow, false);
        foreGem.scale.set(1.15, 0.42, 1.15);
        foreGem.position.set(sgn * L.foreWingLen * 0.64, 0.010 * S, L.foreWingChord * 0.24);
        foreOff.add(foreGem);

        // Hindwing Pivot (stepped lower in Y & aft in Z to prevent forewing overlap Z-fighting)
        const hindPivot = markNamedPart(makeBonePivot(`wing_hind_${side}_pivot`, bodyPivot, [sgn * L.thoraxRx * 0.68, L.thoraxRy * 0.24, -0.055 * S], {
            role: 'wing_hind_flap', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-20, 20], z: sgn > 0 ? [-40, 50] : [-50, 40] }
        }));
        const hindOff = makeOffsetGroup(hindPivot, `wing_hind_${side}_offset`, { rot: [-0.05, sgn * 0.05, sgn * (L.dihedralRad * 0.72)] });

        const hPts = hindOuterPts(sgn);
        if (sgn < 0) hPts.reverse();
        const hindBorderGeo = makeBeveledExtrude(hPts, L.wingThick * 0.92, 0.0045 * S, {
            axis: 'z', cornerRadius: 0.030 * S, cornerSegments: 3, bevelSegments: 2
        });
        const hindBorderMesh = markNamedPart(makeMesh(`wing_hind_border_${side}`, hindBorderGeo, matWingRim));
        hindBorderMesh.rotation.x = Math.PI * 0.5;
        hindOff.add(hindBorderMesh);
        hindBorderGeo.dispose();

        const hInPts = hindInnerPts(sgn);
        if (sgn < 0) hInPts.reverse();
        const hindInnerGeo = makeBeveledExtrude(hInPts, L.wingThick * 0.92 + 0.008 * S, 0.0035 * S, {
            axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 3, bevelSegments: 2
        });
        const hindInnerMesh = markNamedPart(makeMesh(`wing_hind_panel_${side}`, hindInnerGeo, matWingMain));
        hindInnerMesh.rotation.x = Math.PI * 0.5;
        hindOff.add(hindInnerMesh);
        hindInnerGeo.dispose();

        mountSurfaceDecal(`wing_hind_decal_top_${side}`, hindInnerMesh, matHindDecal, [L.hindWingLen * 0.68, L.hindWingChord * 0.68], {
            face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: false, parent: hindInnerMesh
        });
        mountSurfaceDecal(`wing_hind_decal_bot_${side}`, hindInnerMesh, matHindDecal, [L.hindWingLen * 0.68, L.hindWingChord * 0.68], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: false, parent: hindInnerMesh
        });

        const hindVeins = [
            [[0, 0.007 * S, -0.005 * S], [sgn * L.hindWingLen * 0.44, 0.012 * S, -L.hindWingChord * 0.24], [sgn * L.hindWingLen * 0.84, 0.008 * S, -L.hindWingChord * 0.42]],
            [[0, 0.007 * S, -0.025 * S], [sgn * L.hindWingLen * 0.28, 0.011 * S, -L.hindWingChord * 0.48], [sgn * L.hindWingLen * 0.46, 0.008 * S, -L.hindWingChord * 0.84]]
        ];
        for (let v = 0; v < hindVeins.length; v++) {
            const vGeo = makeTaperedTube(hindVeins[v], [0.010 * S, 0.007 * S, 0.004 * S], 10, 6);
            hindOff.add(makeMesh(`wing_hind_vein_${side}_${v + 1}`, vGeo, matGold));
            vGeo.dispose();
        }

        const hindGem = makeMesh(`wing_hind_ocellus_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)), matGlow, false);
        hindGem.scale.set(1.1, 0.40, 1.1);
        hindGem.position.set(sgn * L.hindWingLen * 0.50, 0.009 * S, -L.hindWingChord * 0.48);
        hindOff.add(hindGem);

        // Structure Knob: wingTailStyle ('swallowtail' | 'ribbon_long' | 'rounded')
        if (wingTailStyle === 'swallowtail') {
            const spurPts = [
                [sgn * L.hindWingLen * 0.48, 0, -L.hindWingChord * 0.82],
                [sgn * L.hindWingLen * 0.56, -0.012 * S, -L.hindWingChord * 1.18],
                [sgn * L.hindWingLen * 0.64, -0.022 * S, -L.hindWingChord * 1.48]
            ];
            const spurGeo = makeTaperedTube(spurPts, [0.024 * S, 0.014 * S, 0.020 * S], 12, 8, { profile: 'ribbon', aspect: 0.42 });
            hindOff.add(makeMesh(`wing_swallowtail_${side}`, spurGeo, matWingRim));
            spurGeo.dispose();

            const tipPearl = makeMesh(`wing_swallowtail_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matGlow, false);
            tipPearl.scale.set(1.0, 0.55, 1.3);
            tipPearl.position.set(sgn * L.hindWingLen * 0.64, -0.022 * S, -L.hindWingChord * 1.48);
            hindOff.add(tipPearl);
        } else if (wingTailStyle === 'ribbon_long') {
            const ribbonPts = [
                [sgn * L.hindWingLen * 0.46, 0, -L.hindWingChord * 0.82],
                [sgn * L.hindWingLen * 0.58, -0.018 * S, -L.hindWingChord * 1.28],
                [sgn * L.hindWingLen * 0.48, -0.036 * S, -L.hindWingChord * 1.72],
                [sgn * L.hindWingLen * 0.62, -0.048 * S, -L.hindWingChord * 2.10]
            ];
            const ribGeo = makeTaperedTube(ribbonPts, [0.026 * S, 0.018 * S, 0.014 * S, 0.024 * S], 16, 8, { profile: 'ribbon', aspect: 0.36 });
            hindOff.add(makeMesh(`wing_ribbon_tail_${side}`, ribGeo, matWingMain));
            ribGeo.dispose();

            const ribTip = makeMesh(`wing_ribbon_gem_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), matGlow, false);
            ribTip.scale.set(1.0, 0.5, 1.45);
            ribTip.position.set(sgn * L.hindWingLen * 0.62, -0.048 * S, -L.hindWingChord * 2.10);
            hindOff.add(ribTip);
        } else {
            // 'rounded': sculpted golden marginal pearl studs along compact trailing arc
            const studCoords = [
                [sgn * L.hindWingLen * 0.34, -L.hindWingChord * 0.84],
                [sgn * L.hindWingLen * 0.62, -L.hindWingChord * 0.74]
            ];
            for (let k = 0; k < studCoords.length; k++) {
                const stud = makeMesh(`wing_round_stud_${side}_${k + 1}`, makeRoundedBox(0.028 * S, 0.016 * S, 0.028 * S, 0.006 * S, 2), matGold);
                stud.position.set(studCoords[k][0], 0.006 * S, studCoords[k][1]);
                hindOff.add(stud);
            }
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, 0.105 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.045 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyPivot, [0, L.thoraxRy * 1.10, -0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addCollider({
        name: 'col_butterfly_body', type: 'capsule', axis: 'z', parentNode: bodyPivot,
        center: [0, 0, -0.04 * S], radius: L.thoraxRy * 1.15, height: (L.thoraxLen + L.abdomenLen) * 0.92,
        layer: 'creature'
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_butterfly_wing_${side}`, type: 'box', parentNode: wingOffsets[side],
            center: [sgn * L.foreWingLen * 0.50, 0, 0.04 * S],
            halfExtents: [L.foreWingLen * 0.48, 0.035 * S, L.foreWingChord * 0.48],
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
            abdomenLength: Number(L.abdomenLen.toFixed(4))
        }
    });
}