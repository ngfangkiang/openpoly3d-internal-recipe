// Asset: giant_honeybee | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: Segmented chitin thorax & striped abdomen, 4 translucent veined wings, 6 articulated legs, compound-eye head, asymmetric nectar satchel.

export const meta = {
    id: 'giant_honeybee',
    name: 'Giant Honeybee',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'pollinator_mount'],
    sceneTags: ['insect', 'honeybee', 'bee', 'flyer', 'arthropod', 'insects_micro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_meadow', options: ['golden_meadow', 'royal_amber', 'midnight_bumble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.20, min: 1.00, max: 1.45, step: 0.05 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.85, step: 0.10 },
        crestStyle: { type: 'select', group: 'structure', default: 'pollen_baskets', options: ['worker_sleek', 'pollen_baskets', 'royal_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Forager', values: { colorway: 'golden_meadow', accentColor: '', bodyLength: 1.20, wingSpan: 1.45, crestStyle: 'pollen_baskets', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Worker', values: { colorway: 'golden_meadow', accentColor: '', bodyLength: 1.00, wingSpan: 1.15, crestStyle: 'worker_sleek', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Queen', values: { colorway: 'royal_amber', accentColor: '', bodyLength: 1.45, wingSpan: 1.85, crestStyle: 'royal_crown', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Nectarist', values: { colorway: 'midnight_bumble', accentColor: '#FF9E2C', bodyLength: 1.25, wingSpan: 1.55, crestStyle: 'pollen_baskets', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Guard', values: { colorway: 'royal_amber', accentColor: '#00E5FF', bodyLength: 1.35, wingSpan: 1.75, crestStyle: 'royal_crown', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['giant_honeycomb_hive', 'pollen_beetle_crawler', 'orchid_mantis_stalker', 'royal_nectar_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob,
        makeRoundedBox, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_meadow', 'royal_amber', 'midnight_bumble'], 'golden_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.00, 1.45, 1.20);
    const wingSpan = clamp(options.wingSpan, 1.15, 1.85, 1.45);
    const crestStyle = pick(options.crestStyle, ['worker_sleek', 'pollen_baskets', 'royal_crown'], 'pollen_baskets');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        golden_meadow: { fuzz: '#E8A828', chitin: '#2A211B', band: '#F5BE32', pollen: '#FFD34E', wing: '#DCEEF8', leather: '#5A3A22', brass: '#D4A24C', glow: '#FF9E2C' },
        royal_amber: { fuzz: '#D98A1E', chitin: '#231A18', band: '#F2A922', pollen: '#FFE066', wing: '#E8F2FA', leather: '#4B2E1E', brass: '#E2B455', glow: '#FFB833' },
        midnight_bumble: { fuzz: '#C48B2B', chitin: '#1B1D26', band: '#DFA02E', pollen: '#F5C94C', wing: '#BDD8F2', leather: '#3B2D26', brass: '#B89B5E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasPollen = crestStyle === 'pollen_baskets' || crestStyle === 'royal_crown';
    const hasCrown = crestStyle === 'royal_crown';

    const L = strictLayout({
        S,
        totalLen: bodyLength * S,
        thoraxLen: bodyLength * 0.44 * S,
        thoraxHalfL: bodyLength * 0.22 * S,
        thoraxRx: 0.23 * S,
        thoraxRy: 0.22 * S,
        headLen: 0.28 * S,
        headW: 0.27 * S,
        headH: 0.26 * S,
        headY: -0.02 * S,
        headZ: bodyLength * 0.21 * S,
        abdLen: bodyLength * 0.54 * S,
        abdRx: 0.25 * S,
        abdRy: 0.24 * S,
        abdY: -0.04 * S,
        abdZ: -bodyLength * 0.21 * S,
        wingSpan: wingSpan * S,
        foreWingLen: wingSpan * 0.47 * S,
        foreWingChord: 0.25 * S,
        hindWingLen: wingSpan * 0.33 * S,
        hindWingChord: 0.17 * S,
        wingRootX: 0.15 * S,
        wingRootY: 0.14 * S,
        wingRootZ: 0.05 * S,
        hindWingRootX: 0.14 * S,
        hindWingRootY: 0.12 * S,
        hindWingRootZ: -0.06 * S,
        legTotalLen: 0.38 * S,
        hipHeight: 0.34 * S
    });

    const matFuzz = makeMat('mat_bee_fuzz', 'organic_skin', { color: pal.fuzz, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matChitin = makeMat('mat_bee_chitin', 'primary_surface', { color: pal.chitin, roughness: 0.34, metalness: 0.08, microKind: 'scales' });
    const matBand = makeMat('mat_bee_band', 'secondary_trim', { color: pal.band, roughness: 0.38, metalness: 0.05 });
    const matPollen = makeMat('mat_bee_pollen', 'organic_skin', { color: pal.pollen, roughness: 0.86, metalness: 0.02 });
    const matLeather = makeMat('mat_bee_leather', 'cloth_accent', { color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather' });
    const matBrass = makeMat('mat_bee_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matWing = makeMat('mat_bee_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bee_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_bee_honeycomb', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2A211B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2B455';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        const drawHex = (hx, hy, hr) => {
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const a = (Math.PI / 3) * i - Math.PI / 6;
                const px = hx + Math.cos(a) * hr;
                const py = hy + Math.sin(a) * hr;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fillStyle = '#F5BE32';
            ctx.fill();
            ctx.strokeStyle = '#2A211B';
            ctx.lineWidth = w * 0.025;
            ctx.stroke();
        };
        const rHex = w * 0.11;
        drawHex(cx, cy, rHex);
        for (let i = 0; i < 6; i++) {
            const a = (Math.PI / 3) * i;
            drawHex(cx + Math.cos(a) * rHex * 1.85, cy + Math.sin(a) * rHex * 1.85, rHex * 0.92);
        }
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.20 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bee_fuzz) matByName.mat_bee_fuzz.color.set(p.fuzz);
        if (matByName.mat_bee_chitin) matByName.mat_bee_chitin.color.set(p.chitin);
        if (matByName.mat_bee_band) matByName.mat_bee_band.color.set(p.band);
        if (matByName.mat_bee_pollen) matByName.mat_bee_pollen.color.set(p.pollen);
        if (matByName.mat_bee_leather) matByName.mat_bee_leather.color.set(p.leather);
        if (matByName.mat_bee_brass) matByName.mat_bee_brass.color.set(p.brass);
        if (matByName.mat_bee_wing) matByName.mat_bee_wing.color.set(p.wing);
        if (matByName.mat_bee_glow) {
            matByName.mat_bee_glow.color.set(g);
            setDayEmissive(matByName.mat_bee_glow, g, 0.35);
            setNightEmissive(matByName.mat_bee_glow, g, 1.55);
        }
    });

    // 1. Primary Trunk: Plump Fuzzy Thorax
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.thoraxLen, L.thoraxRx, L.thoraxRy, 0.92, 0.84, 0.02 * S, { dorsalRidge: 0.06, sternalKeel: 0.08 });
    const thoraxMesh = markNamedPart(makeMesh('bee_thorax', torsoSpec.makeTorsoGeo({ tubularSeg: 14, radialSeg: 14 }), matFuzz));
    bodyPivot.add(thoraxMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sternumGeo = makeCurvedPatch(sMid.rx * 1.24, L.thoraxLen * 0.66, 0.012 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.86 });
    const sternumMesh = makeMesh('bee_sternum_plate', sternumGeo, matChitin);
    sternumMesh.rotation.x = Math.PI * 0.5;
    sternumMesh.position.set(0, sMid.botY + 0.004 * S, 0);
    bodyPivot.add(sternumMesh);
    sternumGeo.dispose();

    const pronotumGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.01 * S], [0.21 * S, 0.04 * S], [0.18 * S, 0.08 * S], [0, 0.09 * S]
    ], 14, [1.06, 1.0, 0.88]);
    const pronotum = makeMesh('bee_pronotum_collar', pronotumGeo, matChitin);
    pronotum.rotation.x = Math.PI * 0.42;
    pronotum.position.set(0, 0.05 * S, L.thoraxHalfL * 0.52);
    bodyPivot.add(pronotum);
    pronotumGeo.dispose();

    const scutellumGeo = makeRoundedBox(0.18 * S, 0.05 * S, 0.16 * S, 0.022 * S, { segments: 3, smoothness: 2.35, taper: 0.84 });
    const scutellum = makeMesh('bee_scutellum_shield', scutellumGeo, matChitin);
    scutellum.position.set(0, sMid.topY - 0.014 * S, -0.02 * S);
    bodyPivot.add(scutellum);
    scutellumGeo.dispose();

    mountSurfaceDecal('bee_scutellum_emblem', scutellum, matCrestDecal, [0.11 * S, 0.11 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
    });

    const fuzzPositions = [
        [0, sMid.topY - 0.02 * S, L.thoraxHalfL * 0.34, 0.10 * S],
        [0.11 * S, sMid.topY - 0.05 * S, L.thoraxHalfL * 0.18, 0.085 * S],
        [-0.11 * S, sMid.topY - 0.05 * S, L.thoraxHalfL * 0.18, 0.085 * S]
    ];
    for (let i = 0; i < fuzzPositions.length; i++) {
        const fp = fuzzPositions[i];
        const tuftGeo = makeSmoothBlob(fp[3], { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.05, seed: 31 + i * 7 });
        const tuft = makeMesh(`bee_thorax_fuzz_${i + 1}`, tuftGeo, matFuzz);
        tuft.position.set(fp[0], fp[1], fp[2]);
        tuft.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.08);
        bodyPivot.add(tuft);
        tuftGeo.dispose();
    }

    // Hero Asymmetry: Oblique Nectar Satchel & Glowing Honey Vial on Left Flank (+X)
    const strapPts = [
        [-0.08 * S, sMid.topY - 0.01 * S, 0.09 * S],
        [0.14 * S, 0.12 * S, 0.06 * S],
        [0.23 * S, -0.02 * S, -0.01 * S],
        [0.14 * S, -0.17 * S, -0.08 * S],
        [-0.08 * S, sMid.botY + 0.01 * S, -0.09 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [1, 0, 0] });
    bodyPivot.add(makeMesh('bee_satchel_strap', strapGeo, matLeather));
    strapGeo.dispose();

    const satchelX = sMid.rx + 0.012 * S;
    const satchelY = -0.04 * S;
    const satchelZ = -0.02 * S;
    const pouchGeo = makeRoundedBox(0.085 * S, 0.11 * S, 0.12 * S, 0.024 * S, { segments: 3, smoothness: 2.35, taper: 0.90 });
    const pouch = makeMesh('bee_nectar_satchel', pouchGeo, matLeather);
    pouch.position.set(satchelX, satchelY, satchelZ);
    pouch.rotation.set(0.06, -0.12, -0.18);
    bodyPivot.add(pouch);
    pouchGeo.dispose();

    const buckleGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.042 * S, 0.006 * S, { segments: 2, smoothness: 2.2 });
    const buckle = makeMesh('bee_satchel_buckle', buckleGeo, matBrass);
    buckle.position.set(satchelX + 0.036 * S, satchelY + 0.02 * S, satchelZ + 0.01 * S);
    buckle.rotation.set(0.06, -0.12, -0.18);
    bodyPivot.add(buckle);
    buckleGeo.dispose();

    const vialGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0.006 * S], [0.030 * S, 0.038 * S], [0.018 * S, 0.062 * S], [0.022 * S, 0.078 * S], [0, 0.082 * S]
    ], 10);
    const vial = makeMesh('bee_nectar_vial', vialGeo, matGlow, false);
    vial.position.set(satchelX + 0.012 * S, satchelY - 0.01 * S, satchelZ - 0.055 * S);
    vial.rotation.set(-0.22, 0, -0.24);
    bodyPivot.add(vial);
    vialGeo.dispose();

    // 2. Articulated Chitinous Head, Compound Eyes, Mandibles & Antennae
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, L.headY, L.headZ], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.56,
        snoutH: L.headH * 0.52,
        snoutDrop: 0.045 * S
    };
    const headMesh = markNamedPart(makeMesh('bee_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, primary: matChitin, trim: matBand, horn: matBrass
    }, { archetypeRole: 'arthropod_insect', irisColor: glowHex });

    const fronsTuftGeo = makeSmoothBlob(0.065 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.85, seed: 88 });
    const fronsTuft = makeMesh('bee_head_fuzz', fronsTuftGeo, matFuzz);
    fronsTuft.position.set(0, L.headH * 0.40, L.headLen * 0.24);
    headPivot.add(fronsTuft);
    fronsTuftGeo.dispose();

    const ocelliOffsets = [[0, L.headH * 0.48, L.headLen * 0.34], [0.036 * S, L.headH * 0.45, L.headLen * 0.29], [-0.036 * S, L.headH * 0.45, L.headLen * 0.29]];
    for (let i = 0; i < ocelliOffsets.length; i++) {
        const oc = ocelliOffsets[i];
        const ocGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.04, seed: 40 + i });
        const ocMesh = makeMesh(`bee_ocellus_${i + 1}`, ocGeo, matGlow, false);
        ocMesh.position.set(oc[0], oc[1], oc[2]);
        headPivot.add(ocMesh);
        ocGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.042 * S, L.headH * 0.24, L.headLen * 0.56], {
            role: 'antenna_twitch', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-20, 20] }
        }));
        const antOff = makeOffsetGroup(antPivot, `antenna_${side}_offset`, { rot: [-0.08 + (rand() - 0.5) * 0.06, sgn * 0.16, 0] });
        const antPts = [
            [0, 0, -0.02 * S],
            [sgn * 0.055 * S, 0.075 * S, 0.085 * S],
            [sgn * 0.11 * S, 0.045 * S, 0.18 * S],
            [sgn * 0.13 * S, -0.015 * S, 0.25 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.014 * S], 10, 6);
        antOff.add(makeMesh(`bee_antenna_${side}`, antGeo, matChitin));
        antGeo.dispose();
        const tipGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.3, seed: sgn > 0 ? 11 : 12 });
        const tipMesh = makeMesh(`bee_antenna_tip_${side}`, tipGeo, matBrass);
        tipMesh.position.set(antPts[3][0], antPts[3][1], antPts[3][2]);
        antOff.add(tipMesh);
        tipGeo.dispose();
    }

    // Optional Royal Crown & Collar Ruff (crestStyle === 'royal_crown')
    if (hasCrown) {
        const crownBandGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0.004 * S], [0.082 * S, 0.036 * S], [0.072 * S, 0.044 * S], [0.056 * S, 0.016 * S], [0, 0.014 * S]
        ], 12);
        const crownBand = makeMesh('bee_royal_crown_band', crownBandGeo, matBrass);
        crownBand.position.set(0.012 * S, L.headH * 0.44, L.headLen * 0.16);
        crownBand.rotation.set(-0.18, 0, -0.14);
        headPivot.add(crownBand);
        crownBandGeo.dispose();

        for (let i = 0; i < 3; i++) {
            const ang = (i - 1) * 0.65;
            const spireGeo = makeFaceted(new THREE.ConeGeometry(0.022 * S, 0.068 * S, 6));
            const spire = makeMesh(`bee_royal_crown_spire_${i + 1}`, spireGeo, matBrass);
            spire.position.set(0.012 * S + Math.sin(ang) * 0.062 * S, L.headH * 0.56, L.headLen * 0.18 + Math.cos(ang) * 0.052 * S);
            spire.rotation.set(-0.18, 0, -0.14 - Math.sin(ang) * 0.18);
            headPivot.add(spire);
            spireGeo.dispose();
        }
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
        const gem = makeMesh('bee_royal_crown_gem', gemGeo, matGlow, false);
        gem.position.set(0.018 * S, L.headH * 0.54, L.headLen * 0.25);
        headPivot.add(gem);
        gemGeo.dispose();

        const ruffGeo = makeLatheProfile([
            [0, 0], [0.18 * S, 0.01 * S], [0.24 * S, 0.045 * S], [0.20 * S, 0.09 * S], [0, 0.10 * S]
        ], 14, [1.08, 1.0, 0.92]);
        const ruff = makeMesh('bee_royal_collar_ruff', ruffGeo, matPollen);
        ruff.rotation.x = Math.PI * 0.44;
        ruff.position.set(0, 0.06 * S, L.thoraxHalfL * 0.44);
        bodyPivot.add(ruff);
        ruffGeo.dispose();
    }

    // 3. Articulated Striped Abdomen & Stinger
    const petioleGeo = makeLatheProfile([[0, -0.05 * S], [0.075 * S, -0.02 * S], [0.065 * S, 0.02 * S], [0.08 * S, 0.05 * S], [0, 0.055 * S]], 10);
    const petiole = makeMesh('bee_petiole_waist', petioleGeo, matChitin);
    petiole.rotation.x = Math.PI * 0.5;
    petiole.position.set(0, L.abdY + 0.02 * S, L.abdZ + 0.02 * S);
    bodyPivot.add(petiole);
    petioleGeo.dispose();

    const abdomenPivot = markNamedPart(makeBonePivot('abdomen_pivot', bodyPivot, [0, L.abdY, L.abdZ], {
        role: 'abdomen_bob', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y'],
        limitsDeg: { x: [-28, 22], y: [-20, 20] }
    }));
    const abdOff = makeOffsetGroup(abdomenPivot, 'abdomen_offset', { rot: [0.24, 0, 0] });

    const abdProfile = [
        [0, 0.03 * S],
        [L.abdRx * 0.48, 0.01 * S],
        [L.abdRx * 0.88, -L.abdLen * 0.16],
        [L.abdRx * 1.00, -L.abdLen * 0.40],
        [L.abdRx * 0.92, -L.abdLen * 0.66],
        [L.abdRx * 0.62, -L.abdLen * 0.86],
        [L.abdRx * 0.24, -L.abdLen * 0.97],
        [0, -L.abdLen]
    ];
    const abdCoreGeo = makeLatheProfile(abdProfile, 16, [1.0, 1.0, L.abdRy / L.abdRx]);
    const abdCore = markNamedPart(makeMesh('bee_abdomen_core', abdCoreGeo, matBand));
    abdCore.rotation.x = Math.PI * 0.5;
    abdOff.add(abdCore);
    abdCoreGeo.dispose();

    const stripeSpecs = [
        { z0: -L.abdLen * 0.14, z1: -L.abdLen * 0.28, r0: L.abdRx * 0.86, r1: L.abdRx * 0.99 },
        { z0: -L.abdLen * 0.40, z1: -L.abdLen * 0.55, r0: L.abdRx * 1.01, r1: L.abdRx * 0.97 },
        { z0: -L.abdLen * 0.66, z1: -L.abdLen * 0.79, r0: L.abdRx * 0.91, r1: L.abdRx * 0.73 },
        { z0: -L.abdLen * 0.86, z1: -L.abdLen * 0.98, r0: L.abdRx * 0.63, r1: L.abdRx * 0.24 }
    ];
    for (let i = 0; i < stripeSpecs.length; i++) {
        const st = stripeSpecs[i];
        const stepOut = 0.009 * S;
        const rMid = (st.r0 + st.r1) * 0.5 + stepOut;
        const zMid = (st.z0 + st.z1) * 0.5;
        const ringGeo = makeLatheProfile([
            [0, st.z0 + 0.004 * S],
            [st.r0 + stepOut * 0.6, st.z0],
            [rMid, zMid],
            [st.r1 + stepOut * 0.6, st.z1],
            [0, st.z1 - 0.004 * S]
        ], 16, [1.0, 1.0, L.abdRy / L.abdRx]);
        const ring = makeMesh(`bee_abdomen_stripe_${i + 1}`, ringGeo, matChitin);
        ring.rotation.x = Math.PI * 0.5;
        abdOff.add(ring);
        ringGeo.dispose();
    }

    const glowRingGeo = makeLatheProfile([
        [0, -L.abdLen * 0.31],
        [L.abdRx * 1.015, -L.abdLen * 0.32],
        [L.abdRx * 1.022, -L.abdLen * 0.35],
        [L.abdRx * 1.015, -L.abdLen * 0.38],
        [0, -L.abdLen * 0.39]
    ], 16, [1.0, 1.0, L.abdRy / L.abdRx]);
    const glowRing = makeMesh('bee_abdomen_honey_ring', glowRingGeo, matGlow, false);
    glowRing.rotation.x = Math.PI * 0.5;
    abdOff.add(glowRing);
    glowRingGeo.dispose();

    const stingerCollarGeo = makeLatheProfile([
        [0, 0.02 * S], [0.052 * S, 0.01 * S], [0.044 * S, -0.028 * S], [0, -0.032 * S]
    ], 10);
    const stingerCollar = makeMesh('bee_stinger_collar', stingerCollarGeo, matBrass);
    stingerCollar.rotation.x = Math.PI * 0.5;
    stingerCollar.position.set(0, 0, -L.abdLen + 0.01 * S);
    abdOff.add(stingerCollar);
    stingerCollarGeo.dispose();

    const stingerGeo = makeLatheProfile([
        [0, 0.02 * S], [0.026 * S, 0], [0.014 * S, -0.075 * S], [0.003 * S, -0.145 * S], [0, -0.155 * S]
    ], 10);
    const stinger = makeMesh('bee_stinger', stingerGeo, matChitin);
    stinger.rotation.x = Math.PI * 0.5;
    stinger.position.set(0, 0, -L.abdLen - 0.015 * S);
    abdOff.add(stinger);
    stingerGeo.dispose();

    // 4. Two Pairs of Articulated Translucent Veined Wings (+X = Left, -X = Right)
    const buildInsectWing = (pivot, prefix, sgn, spanLen, chordW, isFore) => {
        const wingOff = makeOffsetGroup(pivot, `${prefix}_offset`, {
            rot: [isFore ? -0.10 : -0.06, sgn * (isFore ? -0.26 : -0.48), sgn * (isFore ? 0.24 : 0.14)]
        });

        const basePts = [
            [0.0, 0.02 * chordW],
            [0.18 * spanLen, 0.42 * chordW],
            [0.58 * spanLen, 0.50 * chordW],
            [0.92 * spanLen, 0.34 * chordW],
            [1.00 * spanLen, 0.04 * chordW],
            [0.86 * spanLen, -0.34 * chordW],
            [0.48 * spanLen, -0.46 * chordW],
            [0.14 * spanLen, -0.30 * chordW]
        ];
        const pts2D = sgn > 0 ? basePts : basePts.map(([u, v]) => [-u, v]).reverse();
        const bladeGeo = makeBeveledExtrude(pts2D, 0.007 * S, 0.003 * S, {
            axis: 'y', cornerRadius: 0.028 * S, cornerSegments: 3, smoothBevel: true
        });
        const bladeMesh = makeMesh(`${prefix}_membrane`, bladeGeo, matWing, false);
        bladeMesh.receiveShadow = false;
        wingOff.add(bladeMesh);
        bladeGeo.dispose();

        const costalPts = [
            [-sgn * 0.02 * S, 0.004 * S, 0.02 * chordW],
            [sgn * 0.22 * spanLen, 0.005 * S, 0.40 * chordW],
            [sgn * 0.62 * spanLen, 0.004 * S, 0.46 * chordW],
            [sgn * 0.94 * spanLen, 0.003 * S, 0.26 * chordW]
        ];
        const costalGeo = makeTaperedTube(costalPts, [0.012 * S, 0.009 * S, 0.007 * S, 0.004 * S], 10, 6);
        wingOff.add(makeMesh(`${prefix}_costal_vein`, costalGeo, matChitin));
        costalGeo.dispose();

        const veinSpecs = [
            [[0.02 * spanLen, 0.004 * S, 0.0], [0.46 * spanLen, 0.004 * S, 0.06 * chordW], [0.88 * spanLen, 0.003 * S, -0.08 * chordW]],
            [[0.04 * spanLen, 0.004 * S, -0.06 * chordW], [0.40 * spanLen, 0.004 * S, -0.24 * chordW], [0.74 * spanLen, 0.003 * S, -0.30 * chordW]]
        ];
        for (let v = 0; v < veinSpecs.length; v++) {
            const vp = veinSpecs[v].map(([x, y, z]) => [sgn * x, y, z]);
            const vGeo = makeTaperedTube(vp, [0.007 * S, 0.005 * S, 0.003 * S], 8, 5);
            wingOff.add(makeMesh(`${prefix}_vein_${v + 1}`, vGeo, matBrass));
            vGeo.dispose();
        }

        const tegulaGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.4, seed: isFore ? 51 : 61 });
        const tegula = makeMesh(`${prefix}_tegula`, tegulaGeo, matChitin);
        tegula.position.set(-sgn * 0.01 * S, 0.008 * S, 0.01 * S);
        wingOff.add(tegula);
        tegulaGeo.dispose();
    };

    const wingLPivot = markNamedPart(mountPivotAtLocal('wing_l_pivot', bodyPivot, [L.wingRootX, L.wingRootY, L.wingRootZ], {
        role: 'wing_flap', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-35, 20], z: [-45, 55] }
    }));
    const wingRPivot = markNamedPart(mountPivotAtLocal('wing_r_pivot', bodyPivot, [-L.wingRootX, L.wingRootY, L.wingRootZ], {
        role: 'wing_flap', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-25, 25], y: [-20, 35], z: [-55, 45] }
    }));
    buildInsectWing(wingLPivot, 'bee_forewing_l', 1, L.foreWingLen, L.foreWingChord, true);
    buildInsectWing(wingRPivot, 'bee_forewing_r', -1, L.foreWingLen, L.foreWingChord, true);

    const hindLPivot = markNamedPart(mountPivotAtLocal('wing_hind_l_pivot', bodyPivot, [L.hindWingRootX, L.hindWingRootY, L.hindWingRootZ], {
        role: 'wing_flap', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 20], y: [-30, 15], z: [-40, 48] }
    }));
    const hindRPivot = markNamedPart(mountPivotAtLocal('wing_hind_r_pivot', bodyPivot, [-L.hindWingRootX, L.hindWingRootY, L.hindWingRootZ], {
        role: 'wing_flap', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-20, 20], y: [-15, 30], z: [-48, 40] }
    }));
    buildInsectWing(hindLPivot, 'bee_hindwing_l', 1, L.hindWingLen, L.hindWingChord, false);
    buildInsectWing(hindRPivot, 'bee_hindwing_r', -1, L.hindWingLen, L.hindWingChord, false);

    // 5. Six Articulated Arthropod Legs (leg_l1..3_pivot / leg_r1..3_pivot) + Optional Pollen Baskets
    const legConfigs = [
        { idx: 1, z: L.thoraxHalfL * 0.48, x: 0.13 * S, y: -0.13 * S, yaw: 0.42, pitch: -0.18, lenMul: 0.88 },
        { idx: 2, z: 0.0, x: 0.15 * S, y: -0.14 * S, yaw: -0.05, pitch: 0.06, lenMul: 0.96 },
        { idx: 3, z: -L.thoraxHalfL * 0.48, x: 0.14 * S, y: -0.13 * S, yaw: -0.46, pitch: 0.22, lenMul: 1.12 }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (const cfg of legConfigs) {
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${cfg.idx}_pivot`, bodyPivot, [sgn * cfg.x, cfg.y, cfg.z], {
                role: 'arthropod_leg', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-35, 35], y: [-25, 25], z: [-30, 30] }
            }));
            const legOff = makeOffsetGroup(legPivot, `leg_${side}${cfg.idx}_offset`, { rot: [cfg.pitch, sgn * cfg.yaw, 0] });
            const lm = cfg.lenMul;

            const femurPts = [
                [-sgn * 0.02 * S, 0.02 * S, 0],
                [sgn * 0.075 * S * lm, -0.045 * S * lm, 0.015 * S],
                [sgn * 0.13 * S * lm, -0.12 * S * lm, 0.02 * S]
            ];
            const femurGeo = makeTaperedTube(femurPts, [0.024 * S, 0.022 * S, 0.018 * S], 8, 6);
            legOff.add(makeMesh(`bee_leg_${side}${cfg.idx}_femur`, femurGeo, matChitin));
            femurGeo.dispose();

            const tibiaPts = [
                femurPts[2],
                [sgn * 0.105 * S * lm, -0.22 * S * lm, -0.015 * S],
                [sgn * 0.075 * S * lm, -0.31 * S * lm, -0.045 * S]
            ];
            const tibiaGeo = makeTaperedTube(tibiaPts, [0.019 * S, cfg.idx === 3 ? 0.024 * S : 0.015 * S, 0.012 * S], 8, 6);
            legOff.add(makeMesh(`bee_leg_${side}${cfg.idx}_tibia`, tibiaGeo, matChitin));
            tibiaGeo.dispose();

            const tarsusPts = [
                tibiaPts[2],
                [sgn * 0.088 * S * lm, -0.34 * S * lm, -0.01 * S],
                [sgn * 0.095 * S * lm, -0.355 * S * lm, 0.025 * S]
            ];
            const tarsusGeo = makeTaperedTube(tarsusPts, [0.011 * S, 0.009 * S, 0.005 * S], 6, 5);
            legOff.add(makeMesh(`bee_leg_${side}${cfg.idx}_tarsus`, tarsusGeo, matBrass));
            tarsusGeo.dispose();

            if (hasPollen && cfg.idx === 3) {
                const pBase = tibiaPts[1];
                const pollenOffsets = [
                    [sgn * 0.014 * S, 0.006 * S, 0.004 * S, 0.046 * S],
                    [sgn * 0.004 * S, -0.026 * S, -0.012 * S, 0.036 * S],
                    [sgn * 0.022 * S, 0.028 * S, -0.008 * S, 0.032 * S]
                ];
                for (let p = 0; p < pollenOffsets.length; p++) {
                    const po = pollenOffsets[p];
                    const pGeo = makeSmoothBlob(po[3], { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.6, scaleX: 1.1, scaleY: 1.25, scaleZ: 1.0, seed: 70 + p * 5 + (sgn > 0 ? 1 : 2) });
                    const pMesh = makeMesh(`bee_pollen_basket_${side}_${p + 1}`, pGeo, matPollen);
                    pMesh.position.set(pBase[0] + po[0], pBase[1] + po[1], pBase[2] + po[2]);
                    legOff.add(pMesh);
                    pGeo.dispose();
                }
            }
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.headH * 0.50, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.06 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [satchelX + 0.04 * S, satchelY, satchelZ], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([thoraxMesh, headMesh], { name: 'col_bee_thorax', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(abdCore, { name: 'col_bee_abdomen', type: 'capsule', axis: 'z', parentNode: abdomenPivot, layer: 'creature' });
    addAutoCollider(wingLPivot, { name: 'col_bee_wing_l', type: 'box', parentNode: wingLPivot, layer: 'creature' });
    addAutoCollider(wingRPivot, { name: 'col_bee_wing_r', type: 'box', parentNode: wingRPivot, layer: 'creature' });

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
            legLength: Number(L.legTotalLen.toFixed(4)),
            hipHeight: Number(L.hipHeight.toFixed(4)),
            stridePhaseCount: 3
        }
    });
}